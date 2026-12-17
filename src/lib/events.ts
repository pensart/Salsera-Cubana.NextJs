import type { PortableTextBlock } from "@portabletext/react";
import { cacheLife, cacheTag } from "next/cache";
import { SANITY_CACHE_TAG, sanityClient } from "@/lib/sanity";

export type EventDate = {
  start: string;
  end: string | null;
};

export type SiteEvent = {
  _id: string;
  title: string;
  /** The event's web address, set in the Studio. Older events may still lack one. */
  slug: string | null;
  eventType: string | null;
  summary: string | null;
  /** Only the dates still to come, soonest first. Always holds at least one. */
  dates: EventDate[];
  location: { name: string | null; address: string | null } | null;
  /** Entry fee in euro, 0 when free. Null when none is mentioned. */
  priceAmount: number | null;
  cashOnly: boolean | null;
  /** Old free-text price, until it is moved over to `priceAmount` in the Studio. */
  price: string | null;
  cover: { url: string; width: number; height: number; alt: string } | null;
  description: PortableTextBlock[] | null;
  registrationUrl: string | null;
  facebookUrl: string | null;
};

const EVENT_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  eventType,
  summary,
  dates[]{ start, end },
  location{ name, address },
  priceAmount,
  cashOnly,
  price,
  "cover": select(defined(cover.asset) => cover{
    alt,
    "url": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  }, null),
  description,
  registrationUrl,
  facebookUrl
}`;

const UPCOMING_EVENTS_QUERY = `*[_type == "event" && count(dates[dateTime(coalesce(end, start)) >= dateTime($now)]) > 0]${EVENT_FIELDS}`;

const EVENT_BY_SLUG_QUERY = `*[_type == "event" && (slug.current == $slug || _id == $slug)][0]${EVENT_FIELDS}`;

/** "€5" for whole amounts, "€7,50" otherwise. */
const euro = (amount: number) =>
  Number.isInteger(amount) ? `€${amount}` : `€${amount.toFixed(2).replace(".", ",")}`;

/** "Gratis", "€5", "€7,50 · enkel contant", or the old free text. Null when nothing is mentioned. */
export function formatPrice({ priceAmount, cashOnly, price }: SiteEvent): string | null {
  if (priceAmount == null) return price;
  if (priceAmount === 0) return "Gratis";

  const amount = euro(priceAmount);
  return cashOnly ? `${amount} · enkel contant` : amount;
}

/** The part of the event's own URL: its slug, or its id while it has none. */
export const eventSlug = (event: Pick<SiteEvent, "_id" | "slug">) => event.slug ?? event._id;

/** The event's own page. */
export const eventPath = (event: Pick<SiteEvent, "_id" | "slug">) =>
  `/evenementen/${eventSlug(event)}/`;

/** An upcoming event by its slug (or id). Past events are gone, like on the list. */
export async function getUpcomingEvent(slug: string) {
  const events = await getUpcomingEvents();
  return events.find((event) => eventSlug(event) === slug) ?? null;
}

/**
 * Any event by its slug (or id), also one that is over, so a shared link keeps working.
 * Upcoming: only its dates still to come. Past: all its dates, so the page can still show them.
 */
export async function getEvent(slug: string): Promise<{ event: SiteEvent; isPast: boolean } | null> {
  const upcoming = await getUpcomingEvent(slug);
  if (upcoming) return { event: upcoming, isPast: false };

  const event = await getEventBySlug(slug);
  if (!event?.dates?.length) return null;

  return {
    event: {
      ...event,
      title: event.title.replace(/\s+/g, " ").trim(),
      dates: [...event.dates].sort((a, b) => timeOf(a.start) - timeOf(b.start)),
    },
    isPast: true,
  };
}

async function getEventBySlug(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  return sanityClient.fetch<SiteEvent | null>(EVENT_BY_SLUG_QUERY, { slug });
}

/** Id of an event's card on /evenementen/, so other pages can link straight to it. */
export const eventAnchor = (id: string) => `event-${id}`;

const timeOf = (value: string) => new Date(value).getTime();

/** Events that still have a date to come, with the next one first. */
export async function getUpcomingEvents(): Promise<SiteEvent[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  const now = new Date();
  const events = await sanityClient.fetch<SiteEvent[]>(UPCOMING_EVENTS_QUERY, {
    now: now.toISOString(),
  });

  return events
    .map((event) => ({
      ...event,
      // Titles in the Studio sometimes keep a space around an emoji.
      title: event.title.replace(/\s+/g, " ").trim(),
      dates: event.dates
        .filter((date) => timeOf(date.end ?? date.start) >= now.getTime())
        .sort((a, b) => timeOf(a.start) - timeOf(b.start)),
    }))
    .sort((a, b) => timeOf(a.dates[0].start) - timeOf(b.dates[0].start));
}
