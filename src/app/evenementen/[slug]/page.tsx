import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import EventCard from "@/components/EventCard";
import JsonLd from "@/components/Foundations/Seo/JsonLd";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import { eventsJsonLd } from "@/lib/eventJsonLd";
import { eventPath, eventSlug, getEvent, getUpcomingEvents } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  const events = await getUpcomingEvents();
  return events.map((event) => ({ slug: eventSlug(event) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/evenementen/[slug]">): Promise<Metadata> {
  const found = await getEvent((await params).slug);
  if (!found) return {};
  const { event, isPast } = found;

  const metadata = pageMetadata({
    title: event.title,
    path: eventPath(event),
    description: event.summary ?? undefined,
    // Shared on WhatsApp or Facebook, the link shows the poster.
    image: event.cover?.url,
  });
  // A past event stays reachable for shared links, but no longer belongs in search results.
  return isPast ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export default async function EventPage({ params }: PageProps<"/evenementen/[slug]">) {
  const found = await getEvent((await params).slug);
  if (!found) notFound();
  const { event, isPast } = found;

  return (
    <>
      {!isPast && <JsonLd data={eventsJsonLd([event])} />}
      <div className="bg-black pt-20 md:pt-26 pb-4" />
      <main>
        <LayoutOuterGrid className="my-section--small">
          <div className="col-start-2">
            <Link
              href="/evenementen/"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-primary-text transition-colors mb-6"
            >
              <FaArrowLeftLong className="group-hover:-translate-x-1 transition-transform" />
              Alle evenementen
            </Link>
            {isPast && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-l-2 border-primary bg-black px-5 py-4 mb-4">
                <p className="text-white">Dit evenement is voorbij.</p>
                <Link
                  href="/evenementen/"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary-text hover:text-white transition-colors"
                >
                  Bekijk de komende evenementen
                  <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
            <EventCard event={event} isFirst standalone isPast={isPast} />
          </div>
        </LayoutOuterGrid>
      </main>
    </>
  );
}
