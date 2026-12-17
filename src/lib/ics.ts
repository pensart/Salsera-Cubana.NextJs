/** Calendar files (iCalendar, RFC 5545) for "Zet in mijn agenda". */
import { SITE_URL } from "@/lib/metadata";

/** 2026-12-18T20:00:00Z → 20261218T200000Z */
export const icsUtcDate = (value: string | number) =>
  new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** "2027-01-18" and "19:00" → 20270118T190000, Belgian time. Use with `;TZID=Europe/Brussels`. */
export const icsLocalDate = (date: string, time: string) =>
  `${date.replace(/-/g, "")}T${time.replace(":", "")}00`;

export const escapeText = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** Lines longer than 75 bytes continue on the next line after a space. */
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

/** Belgian time, summer time included, so the lessons stay at 19:00 all year. */
const BRUSSELS_TIMEZONE = [
  "BEGIN:VTIMEZONE",
  "TZID:Europe/Brussels",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:+0100",
  "TZOFFSETTO:+0200",
  "TZNAME:CEST",
  "DTSTART:19700329T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:+0200",
  "TZOFFSETTO:+0100",
  "TZNAME:CET",
  "DTSTART:19701025T030000",
  "RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

type CalendarOptions = {
  /** Name of the calendar when someone subscribes to it. */
  name: string;
  /** Each entry: the lines of one VEVENT, without BEGIN/END. */
  entries: string[][];
  /** Adds the Belgian time zone, for entries using `;TZID=Europe/Brussels`. */
  localTime?: boolean;
};

/** A whole calendar file. Subscribed calendars check it again twice a day. */
export function buildCalendar({ name, entries, localTime = false }: CalendarOptions) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Salsera Cubana//Website//NL",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(name)}`,
    "X-WR-TIMEZONE:Europe/Brussels",
    "REFRESH-INTERVAL;VALUE=DURATION:PT12H",
    "X-PUBLISHED-TTL:PT12H",
    ...(localTime ? BRUSSELS_TIMEZONE : []),
    ...entries.flatMap((lines) => ["BEGIN:VEVENT", ...lines, "END:VEVENT"]),
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n")
    .concat("\r\n");
}

/** The calendar as a response. Opened in a browser, it downloads as `filename`. */
export const calendarResponse = (calendar: string, filename: string) =>
  new Response(calendar, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });

/** webcal://…: opens "Abonneren" in Apple Calendar and Outlook. */
export const webcalUrl = (path: string) => new URL(path, SITE_URL).href.replace(/^https?:/, "webcal:");

/** Adds the calendar to Google Calendar as a subscription. */
export const googleCalendarUrl = (path: string) =>
  `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl(path))}`;
