import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import PageHeader from "@/components/PageHeader";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import { eventsJsonLd, jsonLdString } from "@/lib/eventJsonLd";
import { getUpcomingEvents, type SiteEvent } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Evenementen",
  path: "/evenementen/",
  description:
    "Op zoek naar een Salsa party in Limburg? Ontdek de evenementenkalender van Salsera Cubana. Van maandelijkse dansavonden tot speciale workshops in Genk en Zonhoven. De ideale plek om Cubaanse Salsa in de praktijk te brengen!",
});

const monthFormat = new Intl.DateTimeFormat("nl-BE", {
  month: "long",
  year: "numeric",
  timeZone: "Europe/Brussels",
});

/** Groups events by the month of their next date, keeping their order. */
function groupByMonth(events: SiteEvent[]) {
  const months = new Map<string, SiteEvent[]>();
  for (const event of events) {
    const label = monthFormat.format(new Date(event.dates[0].start));
    const title = label.charAt(0).toUpperCase() + label.slice(1);
    months.set(title, [...(months.get(title) ?? []), event]);
  }
  return [...months];
}

export default async function EvenementenPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      {events.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(eventsJsonLd(events)) }}
        />
      )}
      <PageHeader title="Evenementen" />
      <main>
        <LayoutOuterGrid className="my-section--small">
          <div className="col-start-2">
            {events.length > 0 ? (
              <div className="space-y-14 md:space-y-20">
                {groupByMonth(events).map(([month, monthEvents]) => (
                  <section key={month}>
                    <h2 className="font-title font-medium text-2xl md:text-3xl text-primary-text mb-6 flex items-center gap-4 after:content-[''] after:grow after:h-px after:bg-foreground/25">
                      {month}
                    </h2>
                    <div className="space-y-8 md:space-y-10">
                      {monthEvents.map((event) => (
                        <EventCard
                          key={event._id}
                          event={event}
                          isFirst={event._id === events[0]._id}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <p className="text-center text-lg py-12">
                Er zijn momenteel geen evenementen gepland.
              </p>
            )}
          </div>
        </LayoutOuterGrid>
      </main>
    </>
  );
}
