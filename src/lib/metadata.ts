import type { Metadata } from "next";

export const SITE_URL = "https://www.salsera-cubana.be";

const DEFAULT_DESCRIPTION =
  "Dansles Cubaanse Salsa voor beginners en gevorderden. Flexibel lesrooster met herhaaldagen en maandelijkse Salsa party's. Start jouw dansavontuur bij de leukste dansschool in Genk en Zonhoven, Limburg België.";

export const OG_IMAGE = "/images/opengraph.jpg";

type PageMetadataOptions = {
  title: string;
  path: string;
  description?: string;
  /** Share image; the site's own when left out. */
  image?: string;
};

/**
 * Next.js replaces (rather than merges) `openGraph` and `twitter` from parent
 * layouts, so every page builds its complete set of tags here.
 */
export function pageMetadata({
  title,
  path,
  description = DEFAULT_DESCRIPTION,
  image = OG_IMAGE,
}: PageMetadataOptions): Metadata {
  return {
    title: `${title} | Salsera Cubana`,
    description,
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
    },
    other: {
      "twitter:url": new URL(path, SITE_URL).href,
    },
  };
}
