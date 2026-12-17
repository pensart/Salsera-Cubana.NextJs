import clsx from "clsx";
import { FaRegCalendarPlus } from "react-icons/fa6";
import { Button } from "@/components/Elements/Button/Button";
import { googleCalendarUrl, webcalUrl } from "@/lib/ics";
import { lessonCalendarPath } from "@/lib/lessonCalendar";
import type { LessonLocation } from "@/lib/lessons";

type LessonCalendarProps = {
  /** Only this location's lesson days; all of them when left out. */
  location?: LessonLocation;
  className?: string;
};

/**
 * Subscribe to the lesson days in your own calendar. Apple Calendar and Outlook open the
 * webcal link; Google Calendar (also on Android) gets its own button. New dates follow on their own.
 */
export function LessonCalendar({ location, className }: LessonCalendarProps) {
  const path = lessonCalendarPath(location);

  return (
    <div className={clsx("not-prose border-t border-foreground/15 pt-6", className)}>
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary-text mb-2">
        <FaRegCalendarPlus aria-hidden="true" />
        Lesdagen in je agenda
      </p>
      <p className="text-sm mb-5">
        Abonneer je op de lesdagen{location ? ` in ${location.town}` : ""}: nieuwe data
        verschijnen vanzelf in je agenda.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button url={webcalUrl(path)} variant="white" className="text-center">
          iPhone, Mac &amp; Outlook
        </Button>
        <Button url={googleCalendarUrl(path)} target="_blank" variant="monochrome" className="text-center">
          Google Agenda
        </Button>
      </div>
    </div>
  );
}
