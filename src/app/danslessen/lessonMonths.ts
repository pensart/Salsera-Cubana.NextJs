import type { DanceClassDatesMonthProps } from "@/components/Sections/DanceClassDates";
import { lessonDayOf } from "@/lib/lessons";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const weekdayFormatter = new Intl.DateTimeFormat("nl-BE", { weekday: "long" });
const monthTitleFormatter = new Intl.DateTimeFormat("nl-BE", {
  month: "long",
  year: "numeric",
});
const shortMonthFormatter = new Intl.DateTimeFormat("nl-BE", { month: "short" });

/**
 * Groups "YYYY-MM-DD" dates per month into DanceClassDates props.
 * With `linkLocations`, each date's location name links to its page (Genk, Zonhoven).
 */
export function groupDatesByMonth(
  dates: string[],
  { linkLocations = true }: { linkLocations?: boolean } = {},
): DanceClassDatesMonthProps[] {
  const months = new Map<string, DanceClassDatesMonthProps>();

  for (const dateStr of dates) {
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const info = lessonDayOf(dateStr);
    const monthKey = dateStr.slice(0, 7);

    let group = months.get(monthKey);
    if (!group) {
      group = { title: capitalize(monthTitleFormatter.format(date)), items: [] };
      months.set(monthKey, group);
    }

    group.items.push({
      id: dateStr,
      title: info?.title ?? "Dansles",
      url: linkLocations && info ? `/danslessen/${info.location.slug}/` : undefined,
      lessons: info?.lessons ?? [],
      date: {
        day,
        weekday: weekdayFormatter.format(date),
        month: capitalize(
          shortMonthFormatter.format(date).replace(".", "").slice(0, 3),
        ),
        year,
      },
      address: info?.address,
      routeUrl: info?.routeUrl,
    });
  }

  return [...months.values()];
}

