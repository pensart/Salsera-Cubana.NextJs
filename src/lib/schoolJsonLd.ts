import { LOCATIONS } from "@/lib/lessons";
import { SITE_URL } from "@/lib/metadata";

export const SCHOOL_ID = `${SITE_URL}/#dansschool`;

/** The dance school itself, with the places where it teaches, for Google and other search engines. */
export function schoolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DanceSchool",
    "@id": SCHOOL_ID,
    name: "Salsera Cubana",
    description:
      "Dansschool voor Salsa Cubana, Salsa Suelta en Bachata in Genk en Zonhoven, met lessen voor beginners en halfgevorderden.",
    url: SITE_URL,
    logo: new URL("/images/logos/salsera-cubana-logo-zwart.png", SITE_URL).href,
    image: new URL("/images/opengraph.jpg", SITE_URL).href,
    telephone: "+32477722284",
    email: "tamaracolombat@icloud.com",
    founder: { "@type": "Person", name: "Tamara Colombat" },
    areaServed: "Limburg, België",
    location: LOCATIONS.map((location) => ({
      "@type": "Place",
      name: location.name,
      url: new URL(`/danslessen/${location.slug}/`, SITE_URL).href,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.street,
        postalCode: location.postalCode,
        addressLocality: location.town,
        addressCountry: "BE",
      },
    })),
  };
}
