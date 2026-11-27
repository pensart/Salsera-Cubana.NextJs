import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import { getUpcomingEvents } from "@/lib/events";

/** How many event covers the home page shows at most. */
const POSTER_COUNT = 2;

/** Shows the covers of the next events. The section disappears when none is planned. */
export default async function HomeCoursesPoster() {
  const posters = (await getUpcomingEvents())
    .filter((event) => event.cover)
    .slice(0, POSTER_COUNT);

  if (posters.length === 0) return null;

  return (
    <div className="px-page">
      <div className="max-w-7xl py-section mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-grid">
          {posters.map(
            ({ _id, cover }) =>
              cover && (
                <Image
                  key={_id}
                  src={cover.url}
                  width={cover.width}
                  height={cover.height}
                  sizes="(min-width: 768px) 576px, 100vw"
                  className="w-full max-w-xl md:flex-1 md:min-w-0"
                  alt={cover.alt}
                />
              ),
          )}
        </div>
        <ButtonLink href="/evenementen" className="mt-10 mx-auto">
          Evenementen meer info...
        </ButtonLink>
      </div>
    </div>
  );
}
