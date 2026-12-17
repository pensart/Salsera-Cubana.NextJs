import { calendarResponse } from "@/lib/ics";
import { lessonCalendar } from "@/lib/lessonCalendar";
import { LOCATIONS, locationBySlug } from "@/lib/lessons";

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ locatie: location.slug }));
}

/** The lesson days of one location as a calendar to subscribe to. */
export async function GET(_request: Request, { params }: RouteContext<"/danslessen/[locatie]/agenda.ics">) {
  const location = locationBySlug((await params).locatie);
  if (!location) return new Response("Deze leslocatie bestaat niet.", { status: 404 });

  return calendarResponse(await lessonCalendar(location), `salsera-cubana-lessen-${location.slug}.ics`);
}
