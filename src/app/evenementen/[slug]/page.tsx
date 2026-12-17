import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeftLong } from "react-icons/fa6";
import EventCard from "@/components/EventCard";
import JsonLd from "@/components/Foundations/Seo/JsonLd";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import { eventsJsonLd } from "@/lib/eventJsonLd";
import { eventPath, eventSlug, getUpcomingEvent, getUpcomingEvents } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  const events = await getUpcomingEvents();
  return events.map((event) => ({ slug: eventSlug(event) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/evenementen/[slug]">): Promise<Metadata> {
  const event = await getUpcomingEvent((await params).slug);
  if (!event) return {};

  return pageMetadata({
    title: event.title,
    path: eventPath(event),
    description: event.summary ?? undefined,
    // Shared on WhatsApp or Facebook, the link shows the poster.
    image: event.cover?.url,
  });
}

export default async function EventPage({ params }: PageProps<"/evenementen/[slug]">) {
  const event = await getUpcomingEvent((await params).slug);
  if (!event) notFound();

  return (
    <>
      <JsonLd data={eventsJsonLd([event])} />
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
            <EventCard event={event} isFirst standalone />
          </div>
        </LayoutOuterGrid>
      </main>
    </>
  );
}
