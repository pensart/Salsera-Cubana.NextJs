import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRightLong, FaLocationDot } from "react-icons/fa6";
import PageHeader from "@/components/PageHeader";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import { DanceClassDates } from "@/components/Sections/DanceClassDates";
import TrialLesson from "@/components/Sections/TrialLesson";
import { CONTACT_HREF } from "@/components/LayoutContact";
import { LessonCalendar } from "@/components/Elements/LessonCalendar/LessonCalendar";
import {
  LOCATIONS,
  getLessonSchedule,
  lessonDayOf,
  locationBySlug,
  type LessonLocation,
} from "@/lib/lessons";
import { pageMetadata } from "@/lib/metadata";
import { groupDatesByMonth } from "../lessonMonths";

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ locatie: location.slug }));
}

/** "maandag", "donderdag en vrijdag" */
const dayList = (location: LessonLocation) =>
  location.days
    .map((day) => day.name.toLowerCase())
    .join(", ")
    .replace(/, ([^,]+)$/, " en $1");

const stylesAt = (location: LessonLocation) => [
  ...new Set(location.days.flatMap((day) => day.lessons.map((lesson) => lesson.style))),
];

export async function generateMetadata({
  params,
}: PageProps<"/danslessen/[locatie]">): Promise<Metadata> {
  const location = locationBySlug((await params).locatie);
  if (!location) return {};

  return pageMetadata({
    title: `Salsa in ${location.town}`,
    path: `/danslessen/${location.slug}/`,
    description: `Danslessen ${stylesAt(location).join(", ")} in ${location.town}: op ${dayList(location)} in ${location.name}, ${location.street}. Voor beginners en halfgevorderden, met Salsera Cubana.`,
  });
}

function LocationCard({ location }: { location: LessonLocation }) {
  const other = LOCATIONS.find((item) => item.slug !== location.slug);

  return (
    <div className="bg-black p-6 md:p-8 space-y-8">
      <div className="flex gap-3">
        <FaLocationDot className="text-primary-text mt-1 shrink-0" />
        <div>
          <p className="font-title text-xl text-white">{location.name}</p>
          <p>{location.street}</p>
          <p>
            {location.postalCode} {location.town}
          </p>
          <a
            href={location.routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/70 underline hover:text-primary-text transition-colors"
          >
            Google route
          </a>
        </div>
      </div>

      {location.days.map((day) => (
        <div key={day.weekday}>
          <p className="font-mono text-xs uppercase tracking-widest text-primary-text border-b border-foreground/15 pb-2 mb-3">
            Elke {day.name.toLowerCase()}
          </p>
          <ul className="space-y-2">
            {day.lessons.map((lesson) => (
              <li key={lesson.time} className="flex">
                <strong className="shrink-0 w-14 text-white tabular-nums">{lesson.time}</strong>
                <span>
                  <span className="font-title text-primary-text">{lesson.style}</span>
                  {lesson.level && <span className="text-sm text-foreground/60"> · {lesson.level}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {location.notes.length > 0 && (
        <ul className="list-disc pl-4 space-y-2 text-sm">
          {location.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-3 pt-2 border-t border-foreground/15">
        <Link
          href={CONTACT_HREF}
          className="group inline-flex items-center gap-2 pt-4 font-mono text-xs uppercase tracking-wider text-white hover:text-primary-text transition-colors"
        >
          Interesse? Neem contact op
          <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
        </Link>
        {other && (
          <Link
            href={`/danslessen/${other.slug}/`}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground hover:text-primary-text transition-colors"
          >
            Ook op {dayList(other)} in {other.town}
            <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default async function LocationPage({ params }: PageProps<"/danslessen/[locatie]">) {
  const location = locationBySlug((await params).locatie);
  if (!location) notFound();

  const { upcomingDates } = await getLessonSchedule();
  const dates = upcomingDates.filter((date) => lessonDayOf(date)?.location.slug === location.slug);
  const styles = stylesAt(location);

  return (
    <>
      <PageHeader title={`Salsa in ${location.town}`} />
      <main>
        <LayoutOuterGrid className="mt-section">
          <TrialLesson className="col-start-2" />
        </LayoutOuterGrid>
        <DanceClassDates
          intro={{
            title: `Dansen in ${location.town}`,
            highlight: `elke ${dayList(location)}`,
            copy: (
              <>
                <p>
                  In {location.name} geeft Salsera Cubana les in{" "}
                  {styles.join(", ").replace(/, ([^,]+)$/, " en $1")}, voor beginners en
                  halfgevorderden. Hieronder vind je alle komende lesdagen in {location.town}. Kijk
                  ook naar{" "}
                  <Link
                    href="/danslessen/"
                    className="underline hover:text-primary-text transition-colors"
                  >
                    alle lesdagen
                  </Link>
                  : je les herhalen op een andere dag kost niets extra.
                </p>
                <LessonCalendar location={location} className="mt-8" />
              </>
            ),
          }}
          months={groupDatesByMonth(dates, { linkLocations: false })}
          aside={<LocationCard location={location} />}
        />
      </main>
    </>
  );
}
