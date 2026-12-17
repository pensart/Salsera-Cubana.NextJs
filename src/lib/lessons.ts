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

/** Every lesson date in Sanity ("YYYY-MM-DD"), past ones too, sorted and without doubles. */
export async function getAllLessonDates() {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  const lessonDates = await sanityClient.fetch<string[] | null>(LESSON_DATES_QUERY);
  return [...new Set(lessonDates)].sort();
}

/** Upcoming lessons from Sanity, grouped by week. Past dates drop off on their own. */
export async function getLessonSchedule() {
  "use cache";
  cacheLife("hours");
  cacheTag(SANITY_CACHE_TAG);

  const lessonDates = await getAllLessonDates();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingDates: string[] = [];
  const datesByWeek: Record<string, string[]> = {};
  for (const dateStr of lessonDates) {
    const date = new Date(dateStr);
    if (date < today) continue;
    upcomingDates.push(dateStr);

    const weekKey = `${date.getFullYear()}-W${getWeekNumber(date)}`;
    (datesByWeek[weekKey] ??= []).push(dateStr);
  }

  return { year: today.getFullYear(), datesByWeek, upcomingDates };
}

export type Lesson = { time: string; style: string; level?: string };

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

export type LessonLocation = {
  /** Part of the URL: /danslessen/genk/. */
  slug: "genk" | "zonhoven";
  name: string;
  street: string;
  postalCode: string;
  town: string;
  routeUrl: string;
  /** Lesson days here, by weekday (0 = Sunday … 6 = Saturday). */
  days: { weekday: number; name: string; lessons: Lesson[] }[];
  /** Practical notes, shown on the location page. */
  notes: string[];
};

const routeUrl = (street: string, town: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${street} ${town} Belgium`)}`;

export const LOCATIONS: LessonLocation[] = [
  {
    slug: "genk",
    name: "Casa Papá Giovanni",
    street: "Noordlaan 111",
    postalCode: "3600",
    town: "Genk",
    routeUrl: routeUrl("Noordlaan 111", "Genk"),
    days: [{ weekday: 1, name: "Maandag", lessons: MONDAY }],
    notes: [
      "Op maandag starten we de nieuwe lescyclus: hier leer je het nieuwe figuur van de week.",
    ],
  },
  {
    slug: "zonhoven",
    name: "Café Mimosa",
    street: "Molenweg 163",
    postalCode: "3520",
    town: "Zonhoven",
    routeUrl: routeUrl("Molenweg 163", "Zonhoven"),
    days: [
      { weekday: 4, name: "Donderdag", lessons: THURSDAY },
      { weekday: 5, name: "Vrijdag", lessons: FRIDAY },
    ],
    notes: [
      "Op donderdag en vrijdag herhalen we de salsales van maandag, zonder extra kosten.",
      "Elke laatste vrijdag van de maand volgt na de lessen een Latino social.",
      "Ruime gratis parking.",
    ],
  },
];

export const locationBySlug = (slug: string) =>
  LOCATIONS.find((location) => location.slug === slug);

/** Location and lessons per weekday (0 = Sunday … 6 = Saturday). */
const LESSONS_BY_WEEKDAY: Record<
  number,
  {
    title: string;
    address: string;
    lessons: Lesson[];
    routeUrl: string;
    location: LessonLocation;
  }
> = Object.fromEntries(
  LOCATIONS.flatMap((location) =>
    location.days.map((day) => [
      day.weekday,
      {
        title: location.name,
        address: `${location.street}, ${location.town}`,
        lessons: day.lessons,
        routeUrl: location.routeUrl,
        location,
      },
    ]),
  ),
);

export type LessonDay = (typeof LESSONS_BY_WEEKDAY)[number];

/** Location and lessons of a "YYYY-MM-DD" lesson date, read in local time. */
export function lessonDayOf(dateStr: string): LessonDay | undefined {
  const [year, month, day] = dateStr.split("-").map(Number);
  return LESSONS_BY_WEEKDAY[new Date(year, month - 1, day).getDay()];
}
