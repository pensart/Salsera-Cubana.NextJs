import { toPlainText } from "@portabletext/react";
import { eventAnchor, type SiteEvent } from "@/lib/events";
import { OG_IMAGE, SITE_URL } from "@/lib/metadata";

const EVENTS_PATH = "/evenementen/";

const ORGANIZER = {
  "@type": "DanceSchool",
  name: "Salsera Cubana",
  url: SITE_URL,
} as const;

/** "Molenweg 163, 3520 Zonhoven" → street, postcode and town (the Studio checks this form). */
function postalAddress(address: string) {
  const parts = address.split(",").map((part) => part.trim());
  const town = parts.length > 1 ? parts.pop() : undefined;
  const [, postalCode, locality] = town?.match(/^(?:(\d{4})\s+)?(.+)$/) ?? [];

  return {
    "@type": "PostalAddress",
    streetAddress: parts.join(", "),
    ...(postalCode && { postalCode }),
    ...(locality && { addressLocality: locality }),
    addressCountry: "BE",
  };
}

/**
 * The entry fee from the Studio's amount field. Until an event moves over, its old free text is
 * read instead: an amount like "€5 enkel contant", or exactly "Gratis" as 0. "Gratis voor
 * leerlingen" is not free for everyone, so like any other text it gives no offer.
 */
function offer({ priceAmount, price }: SiteEvent, url: string) {
  const amount =
    priceAmount != null
      ? String(priceAmount)
      : /^\s*gratis[\s.!]*$/i.test(price ?? "")
        ? "0"
        : price?.match(/€\s*(\d+(?:[.,]\d{1,2})?)/)?.[1];
  if (!amount) return undefined;

  return {
    "@type": "Offer",
    price: amount.replace(",", "."),
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url,
  };
}

/**
 * schema.org Events for Google, one per upcoming date, as Google expects for
 * recurring events. Events without an address are left out: Google needs one.
 */
export function eventsJsonLd(events: SiteEvent[]) {
  return events.flatMap((event) => {
    const address = event.location?.address;
    if (!address) return [];

    const url = new URL(`${EVENTS_PATH}#${eventAnchor(event._id)}`, SITE_URL).href;
    const description =
      [event.summary, event.description && toPlainText(event.description)]
        .filter(Boolean)
        .join("\n\n") || undefined;
    const eventOffer = offer(event, event.registrationUrl ?? url);

    return event.dates.map((date) => ({
      "@context": "https://schema.org",
      "@type": "DanceEvent",
      name: event.title,
      startDate: date.start,
      ...(date.end && { endDate: date.end }),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: event.location?.name ?? address,
        address: postalAddress(address),
      },
      // Google strongly recommends an image: without a poster, the site's share image.
      image: [event.cover?.url ?? new URL(OG_IMAGE, SITE_URL).href],
      ...(description && { description }),
      ...(eventOffer && { offers: eventOffer }),
      organizer: ORGANIZER,
      url,
    }));
  });
}

/** JSON for a <script type="application/ld+json">, safe against a closing </script> in the text. */
export const jsonLdString = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
