import { cacheLife, cacheTag } from "next/cache";
import { SANITY_CACHE_TAG, sanityClient } from "@/lib/sanity";

function getWeekNumber(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

const LESSON_DATES_QUERY = `*[_id == "lessonSchedule"][0].dates`;

/** Upcoming lessons from Sanity, grouped by week. Past dates drop off on their own. */
export async function getLessonSchedule() {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  const lessonDates =
    await sanityClient.fetch<string[] | null>(LESSON_DATES_QUERY);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingDates: string[] = [];
  const datesByWeek: Record<string, string[]> = {};
  for (const dateStr of [...new Set(lessonDates)].sort()) {
    const date = new Date(dateStr);
    if (date < today) continue;
    upcomingDates.push(dateStr);

    const weekKey = `${date.getFullYear()}-W${getWeekNumber(date)}`;
    (datesByWeek[weekKey] ??= []).push(dateStr);
  }

  return { year: today.getFullYear(), datesByWeek, upcomingDates };
}

export type Lesson = { time: string; style: string; level?: string };

const MIMOSA_ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Molenweg+163+Zonhoven+Belgium";

const GENK_ROUTE_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Noordlaan+111+Genk+Belgium";

const MONDAY: Lesson[] = [
  { time: "19:00", style: "Salsa Cubana", level: "Halfgevorderden" },
  { time: "20:00", style: "Bachata", level: "Beginners Plus" },
  { time: "21:00", style: "Salsa Cubana", level: "Beginners" },
];

const THURSDAY: Lesson[] = [
  { time: "19:00", style: "Bachata", level: "Beginners" },
  { time: "20:00", style: "Salsa Cubana", level: "Halfgevorderden" },
  { time: "21:00", style: "Salsa Cubana", level: "Beginners" },
];

const FRIDAY: Lesson[] = [
  { time: "19:00", style: "Salsa Cubana", level: "Halfgevorderden" },
  { time: "20:00", style: "Salsa Cubana", level: "Beginners" },
  { time: "21:00", style: "Salsa Suelta", level: "Beginners" },
];

/** Location and lessons per weekday (0 = Sunday … 6 = Saturday). */
const LESSONS_BY_WEEKDAY: Record<
  number,
  { title: string; address: string; lessons: Lesson[]; routeUrl: string }
> = {
  1: {
    title: "Casa Papá Giovanni",
    address: "Noordlaan 111, Genk",
    lessons: MONDAY,
    routeUrl: GENK_ROUTE_URL,
  },
  4: {
    title: "Café Mimosa",
    address: "Molenweg 163, Zonhoven",
    lessons: THURSDAY,
    routeUrl: MIMOSA_ROUTE_URL,
  },
  5: {
    title: "Café Mimosa",
    address: "Molenweg 163, Zonhoven",
    lessons: FRIDAY,
    routeUrl: MIMOSA_ROUTE_URL,
  },
};

export type LessonDay = (typeof LESSONS_BY_WEEKDAY)[number];

/** Location and lessons of a "YYYY-MM-DD" lesson date, read in local time. */
export function lessonDayOf(dateStr: string): LessonDay | undefined {
  const [year, month, day] = dateStr.split("-").map(Number);
  return LESSONS_BY_WEEKDAY[new Date(year, month - 1, day).getDay()];
}
