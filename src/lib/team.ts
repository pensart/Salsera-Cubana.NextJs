import { cacheLife, cacheTag } from "next/cache";
import { SANITY_CACHE_TAG, sanityClient } from "@/lib/sanity";

export type TeamMember = {
  name: string;
  role: string | null;
  /** Already cut to the 10:16 portrait the site shows, around the hotspot set in the Studio. */
  image: { url: string; alt: string | null };
};

export type TeamSection = {
  title: string;
  subtitle: string | null;
  description: string | null;
  members: TeamMember[];
};

type SanityPhoto = {
  url: string;
  alt: string | null;
  width: number;
  height: number;
  crop: { top: number; bottom: number; left: number; right: number } | null;
  hotspot: { x: number; y: number } | null;
};

type SanityTeamSection = Omit<TeamSection, "members"> & {
  members: { name: string; role: string | null; photo: SanityPhoto | null }[] | null;
};

/** The Studio pins this document to the id "teamSection" (see structure.ts in the Studio). */
const TEAM_SECTION_QUERY = `*[_id == "teamSection"][0]{
  title,
  subtitle,
  description,
  members[]{
    name,
    role,
    "photo": select(defined(photo.asset) => photo{
      alt,
      crop,
      hotspot,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }, null)
  }
}`;

/** Ratio of the portraits on the site; the Studio previews the same ratio. */
const PORTRAIT_RATIO = 10 / 16;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * URL of the largest 10:16 cut that fits inside the editor's crop, centred on the hotspot
 * as far as the crop allows. Sanity's `rect` cuts the image on the CDN, so next/image
 * receives a portrait and `object-cover` never has to guess where the face is.
 */
function portraitUrl(photo: SanityPhoto): string {
  const { width: imgW, height: imgH } = photo;
  const crop = photo.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };

  const cropLeft = crop.left * imgW;
  const cropTop = crop.top * imgH;
  const cropW = imgW * (1 - crop.left - crop.right);
  const cropH = imgH * (1 - crop.top - crop.bottom);

  let w = cropW;
  let h = w / PORTRAIT_RATIO;
  if (h > cropH) {
    h = cropH;
    w = h * PORTRAIT_RATIO;
  }
  w = Math.floor(w);
  h = Math.floor(h);

  const centerX = (photo.hotspot?.x ?? 0.5) * imgW;
  const centerY = (photo.hotspot?.y ?? 0.5) * imgH;
  const left = Math.round(clamp(centerX - w / 2, cropLeft, cropLeft + cropW - w));
  const top = Math.round(clamp(centerY - h / 2, cropTop, cropTop + cropH - h));

  return `${photo.url}?rect=${left},${top},${w},${h}`;
}

/** The team section, or null while the document has not been published yet. */
export async function getTeamSection(): Promise<TeamSection | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  const section = await sanityClient.fetch<SanityTeamSection | null>(TEAM_SECTION_QUERY);
  if (!section) return null;

  return {
    ...section,
    members: (section.members ?? []).flatMap((member) =>
      // A member without a photo would leave an empty black card: skip it until it has one.
      member.photo
        ? [{
            name: member.name,
            role: member.role,
            image: { url: portraitUrl(member.photo), alt: member.photo.alt },
          }]
        : [],
    ),
  };
}
