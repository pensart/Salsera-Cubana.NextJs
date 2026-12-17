import type { ReactNode } from "react";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import { eventAnchor } from "@/components/EventCard";
import { getUpcomingEvents } from "@/lib/events";
import { getLessonSchedule, lessonDayOf } from "@/lib/lessons";

/** How many lesson days and events each column shows at most. */
const ITEM_COUNT = 3;

const brusselsFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("nl-BE", { ...options, timeZone: "Europe/Brussels" });

const eventWeekday = brusselsFormat({ weekday: "short" });
const eventDay = brusselsFormat({ day: "2-digit" });
const eventMonth = brusselsFormat({ month: "short" });

// Lesson dates are plain "YYYY-MM-DD" days, read in local time.
const lessonWeekday = new Intl.DateTimeFormat("nl-BE", { weekday: "short" });
const lessonMonth = new Intl.DateTimeFormat("nl-BE", { month: "short" });

const shortLabel = (value: string) => value.replace(".", "").slice(0, 3);

type DateBadgeProps = { weekday: string; day: string; month: string };

function DateBadge({ weekday, day, month }: DateBadgeProps) {
  return (
    <div className="shrink-0 w-20 md:w-24 flex flex-col items-center justify-center border-r border-foreground/15 pr-4 leading-none text-foreground/60">
      <span className="font-mono text-xs uppercase">{shortLabel(weekday)}</span>
      <span className="text-white text-3xl py-1">{day}</span>
      <span className="font-mono text-xs uppercase">{shortLabel(month)}</span>
    </div>
  );
}

type AgendaRowProps = {
  href: string;
  date: DateBadgeProps;
  kicker?: string | null;
  title: string;
  children?: ReactNode;
};

function AgendaRow({ href, date, kicker, title, children }: AgendaRowProps) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-center gap-4 bg-black p-4 border-l-2 border-transparent hover:border-primary transition-colors"
      >
        <DateBadge {...date} />
        <div className="min-w-0 grow">
          {kicker && (
            <p className="font-mono text-xs uppercase tracking-widest text-primary-text mb-1">
              {kicker}
            </p>
          )}
          <p className="font-title text-lg md:text-xl text-white leading-snug group-hover:text-primary-text transition-colors">
            {title}
          </p>
          {children && <div className="text-sm text-foreground mt-1">{children}</div>}
        </div>
        <FaArrowRightLong className="shrink-0 text-foreground/40 group-hover:text-primary-text group-hover:translate-x-1 transition-all" />
      </Link>
    </li>
  );
}

type AgendaColumnProps = {
  title: string;
  linkLabel: string;
  href: string;
  empty: string;
  children: ReactNode[];
};

function AgendaColumn({ title, linkLabel, href, empty, children }: AgendaColumnProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-foreground/20 pb-3 mb-4">
        <h3 className="font-title font-medium text-xl sm:text-2xl text-primary-text">{title}</h3>
        <Link
          href={href}
          className="group shrink-0 whitespace-nowrap flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-primary-text transition-colors"
        >
          {linkLabel}
          <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      {children.length > 0 ? (
        <ul className="space-y-2">{children}</ul>
      ) : (
        <p className="py-6 text-foreground">{empty}</p>
      )}
    </div>
  );
}

/** The next lesson days and events, each as a short list linking to its own page. */
export default async function HomeAgenda() {
  const [{ upcomingDates }, events] = await Promise.all([
    getLessonSchedule(),
    getUpcomingEvents(),
  ]);

  const lessonRows = upcomingDates.slice(0, ITEM_COUNT).map((dateStr) => {
    const [year, month, day] = dateStr.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const info = lessonDayOf(dateStr);
    const styles = [...new Set(info?.lessons.map((lesson) => lesson.style))];

    return (
      <AgendaRow
        key={dateStr}
        href="/danslessen/"
        date={{
          weekday: lessonWeekday.format(date),
          day: String(day).padStart(2, "0"),
          month: lessonMonth.format(date),
        }}
        kicker={info ? info.address.split(", ").at(-1) : null}
        title={info?.title ?? "Dansles"}
      >
        {styles.join(" · ")}
      </AgendaRow>
    );
  });

  const eventRows = events.slice(0, ITEM_COUNT).map((event) => {
    const start = new Date(event.dates[0].start);

    return (
      <AgendaRow
        key={event._id}
        href={`/evenementen/#${eventAnchor(event._id)}`}
        date={{
          weekday: eventWeekday.format(start),
          day: eventDay.format(start),
          month: eventMonth.format(start),
        }}
        kicker={event.eventType}
        title={event.title}
      >
        {event.location?.name}
      </AgendaRow>
    );
  });

  if (lessonRows.length === 0 && eventRows.length === 0) return null;

  return (
    <section className="py-section">
      <LayoutOuterGrid>
        <div className="col-start-2">
          <div className="grid lg:grid-cols-2 gap-grid items-end mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl leading-tight text-primary-text font-title font-medium">
              Binnenkort <br />
              <span className="text-white italic font-normal">op de dansvloer</span>
            </h2>
            <p className="leading-relaxed lg:pb-2">
              Kom meedansen tijdens de les of zet je beste beentje voor op één
              van onze feestjes. Hieronder vind je wat er de komende weken op
              het programma staat.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <AgendaColumn
              title="Eerstvolgende lessen"
              linkLabel="Alle lesdagen"
              href="/danslessen/"
              empty="De nieuwe lesdagen worden binnenkort bekendgemaakt."
            >
              {lessonRows}
            </AgendaColumn>
            <AgendaColumn
              title="Komende evenementen"
              linkLabel="Alle evenementen"
              href="/evenementen/"
              empty="Er zijn momenteel geen evenementen gepland."
            >
              {eventRows}
            </AgendaColumn>
          </div>
        </div>
      </LayoutOuterGrid>
    </section>
  );
}
