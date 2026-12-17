import { eventPath, getUpcomingEvent } from "@/lib/events";
import { SITE_URL } from "@/lib/metadata";

/** Without an end time, an event is put in the calendar for this long. */
const DEFAULT_DURATION_MS = 4 * 60 * 60 * 1000;

/** 2026-12-18T20:00:00Z → 20261218T200000Z */
const icsDate = (value: string | number) =>
  new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** Lines longer than 75 bytes continue on the next line after a space (RFC 5545). */
function fold(line: string) {
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (Buffer.byteLength(current + char) > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = "";
    }
    current += char;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

/** The event as a calendar file, one entry per date, for "Zet in mijn agenda". */
export async function GET(_request: Request, { params }: RouteContext<"/evenementen/[slug]/agenda.ics">) {
  const event = await getUpcomingEvent((await params).slug);
  if (!event) return new Response("Dit evenement bestaat niet (meer).", { status: 404 });

  const url = new URL(eventPath(event), SITE_URL).href;
  const location = [event.location?.name, event.location?.address].filter(Boolean).join(", ");
  const description = [event.summary, url].filter(Boolean).join("\n\n");
  const stamp = icsDate(Date.now());

  const entries = event.dates.flatMap((date, index) => [
    "BEGIN:VEVENT",
    `UID:${event._id}-${index}@salsera-cubana.be`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${icsDate(date.start)}`,
    `DTEND:${icsDate(date.end ?? new Date(date.start).getTime() + DEFAULT_DURATION_MS)}`,
    `SUMMARY:${escapeText(event.title)}`,
    ...(location ? [`LOCATION:${escapeText(location)}`] : []),
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    "END:VEVENT",
  ]);

  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Salsera Cubana//Evenementen//NL",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...entries,
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n");

  return new Response(`${calendar}\r\n`, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${eventPath(event).split("/").at(-2)}.ics"`,
    },
  });
}
