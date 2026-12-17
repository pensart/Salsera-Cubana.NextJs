import type { MetadataRoute } from "next";
import { eventPath, getUpcomingEvents } from "@/lib/events";
import { LOCATIONS } from "@/lib/lessons";
import { SITE_URL } from "@/lib/metadata";

const PATHS = ["/", "/danslessen/", "/evenementen/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getUpcomingEvents();

  return [
    ...PATHS,
    ...LOCATIONS.map((location) => `/danslessen/${location.slug}/`),
    ...events.map(eventPath),
  ].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
