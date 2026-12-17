import { buildCalendar, escapeText, icsLocalDate, icsUtcDate } from "@/lib/ics";
import { getAllLessonDates, lessonDayOf, type LessonLocation } from "@/lib/lessons";
import { SITE_URL } from "@/lib/metadata";

/** Lessons already given stay in the calendar this long, then drop off. */
const KEEP_PAST_DAYS = 60;

/** "21:00" → "22:00": a lesson lasts an hour. */
const hourLater = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return `${String(hours + 1).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

/** Calendar path of all lesson days, or of one location's. */
export const lessonCalendarPath = (location?: Pick<LessonLocation, "slug">) =>
  location ? `/danslessen/${location.slug}/agenda.ics` : "/danslessen/agenda.ics";

/**
 * The lesson days as a calendar to subscribe to: one entry per evening, from the first
 * lesson to the end of the last, with the lessons in the description. New dates in
 * Sanity show up in the calendar on their own.
 */
export async function lessonCalendar(location?: LessonLocation) {
  const dates = await getAllLessonDates();
  const stamp = icsUtcDate(Date.now());
  const keepFrom = new Date(Date.now() - KEEP_PAST_DAYS * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  const entries = dates.flatMap((date) => {
    const day = lessonDayOf(date);
    if (!day || date < keepFrom) return [];
    if (location && day.location.slug !== location.slug) return [];

    const { lessons } = day;
    const place = day.location;
    const pageUrl = new URL(`/danslessen/${place.slug}/`, SITE_URL).href;
    const lessonLines = lessons.map(
      (lesson) => `${lesson.time} ${lesson.style}${lesson.level ? ` · ${lesson.level}` : ""}`,
    );

    return [
      [
        // One id per evening, the same in every feed, so a date never shows twice.
        `UID:les-${date}@salsera-cubana.be`,
        `DTSTAMP:${stamp}`,
        `DTSTART;TZID=Europe/Brussels:${icsLocalDate(date, lessons[0].time)}`,
        `DTEND;TZID=Europe/Brussels:${icsLocalDate(date, hourLater(lessons.at(-1)!.time))}`,
        `SUMMARY:${escapeText(`Danslessen Salsera Cubana · ${place.town}`)}`,
        `LOCATION:${escapeText(`${place.name}, ${place.street}, ${place.postalCode} ${place.town}`)}`,
        `DESCRIPTION:${escapeText([...lessonLines, "", pageUrl].join("\n"))}`,
        `URL:${pageUrl}`,
      ],
    ];
  });

  return buildCalendar({
    name: location ? `Salsera Cubana · lessen ${location.town}` : "Salsera Cubana · lessen",
    entries,
    localTime: true,
  });
}
