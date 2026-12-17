import { eventPath, getUpcomingEvent } from "@/lib/events";
import { buildCalendar, calendarResponse, escapeText, icsUtcDate } from "@/lib/ics";
import { SITE_URL } from "@/lib/metadata";

/** Without an end time, an event is put in the calendar for this long. */
const DEFAULT_DURATION_MS = 4 * 60 * 60 * 1000;

/** The event as a calendar file, one entry per date, for "Zet in mijn agenda". */
export async function GET(_request: Request, { params }: RouteContext<"/evenementen/[slug]/agenda.ics">) {
  const event = await getUpcomingEvent((await params).slug);
  if (!event) return new Response("Dit evenement bestaat niet (meer).", { status: 404 });

  const url = new URL(eventPath(event), SITE_URL).href;
  const location = [event.location?.name, event.location?.address].filter(Boolean).join(", ");
  const description = [event.summary, url].filter(Boolean).join("\n\n");
  const stamp = icsUtcDate(Date.now());

  const calendar = buildCalendar({
    name: event.title,
    entries: event.dates.map((date, index) => [
      `UID:${event._id}-${index}@salsera-cubana.be`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${icsUtcDate(date.start)}`,
      `DTEND:${icsUtcDate(date.end ?? new Date(date.start).getTime() + DEFAULT_DURATION_MS)}`,
      `SUMMARY:${escapeText(event.title)}`,
      ...(location ? [`LOCATION:${escapeText(location)}`] : []),
      `DESCRIPTION:${escapeText(description)}`,
      `URL:${url}`,
    ]),
  });

  return calendarResponse(calendar, `${eventPath(event).split("/").at(-2)}.ics`);
}
