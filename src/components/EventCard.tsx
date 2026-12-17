import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { FaCalendarDays, FaLocationDot, FaTicket } from "react-icons/fa6";
import { Button } from "@/components/Elements/Button/Button";
import type { EventDate, SiteEvent } from "@/lib/events";

const dateTimeFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("nl-BE", { ...options, timeZone: "Europe/Brussels" });

const weekdayFormat = dateTimeFormat({ weekday: "long" });
const dayFormat = dateTimeFormat({ day: "numeric" });
const shortMonthFormat = dateTimeFormat({ month: "short" });
const yearFormat = dateTimeFormat({ year: "numeric" });
const dateFormat = dateTimeFormat({
  weekday: "short",
  day: "numeric",
  month: "long",
});
const timeFormat = dateTimeFormat({ hour: "2-digit", minute: "2-digit" });

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

function formatEventDate({ start, end }: EventDate) {
  const date = capitalize(dateFormat.format(new Date(start)));
  const time = timeFormat.format(new Date(start));

  return {
    date,
    time: end ? `${time} – ${timeFormat.format(new Date(end))}` : time,
  };
}

const descriptionComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="not-last:mb-4">{children}</p>,
    h3: ({ children }) => (
      <h3 className="font-title text-xl text-white leading-snug mb-3">
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="flex flex-wrap gap-2 not-last:mb-4">{children}</ul>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="text-sm border border-foreground/25 px-3 py-1">
        {children}
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-white">{children}</strong>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-primary-text transition-colors"
      >
        {children}
      </a>
    ),
  },
};

type EventDetailProps = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
};

function EventDetail({ icon: Icon, label, children }: EventDetailProps) {
  return (
    <div className="flex gap-3 py-4 md:px-5 md:first:pl-0 md:last:pr-0">
      <Icon className="text-primary-text mt-1 shrink-0" />
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-wider text-foreground/60 mb-1">
          {label}
        </p>
        <div className="text-white">{children}</div>
      </div>
    </div>
  );
}

/** Id of an event's card on /evenementen/, so other pages can link straight to it. */
export const eventAnchor = (id: string) => `event-${id}`;

type EventCardProps = {
  event: SiteEvent;
  /** The first card is above the fold, so its cover shouldn't load lazily. */
  isFirst: boolean;
};

export default function EventCard({ event, isFirst }: EventCardProps) {
  const nextDate = new Date(event.dates[0].start);
  const { location } = event;

  return (
    <article
      id={eventAnchor(event._id)}
      className="grid grid-cols-1 lg:grid-cols-12 bg-black scroll-mt-28"
    >
      {event.cover && (
        <div className="lg:col-span-5 bg-neutral-950 p-6 md:p-10">
          <div className="lg:sticky lg:top-28">
            <Image
              src={event.cover.url}
              width={event.cover.width}
              height={event.cover.height}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 640px) 448px, 100vw"
              loading={isFirst ? "eager" : "lazy"}
              className="w-full max-w-md mx-auto shadow-2xl shadow-black"
              alt={event.cover.alt}
            />
          </div>
        </div>
      )}

      <div
        className={
          event.cover ? "lg:col-span-7 p-6 md:p-10" : "lg:col-span-12 p-6 md:p-10"
        }
      >
        <header className="flex gap-5 md:gap-6 items-start mb-6">
          <div className="shrink-0 w-20 md:w-24 flex flex-col items-center border border-primary/50 text-foreground/60 leading-none py-2">
            <span className="font-mono text-xs uppercase">
              {weekdayFormat.format(nextDate)}
            </span>
            <span className="text-white text-4xl md:text-5xl py-1">
              {dayFormat.format(nextDate).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs uppercase">
              {shortMonthFormat.format(nextDate).replace(".", "")}{" "}
              {yearFormat.format(nextDate)}
            </span>
          </div>
          <div className="min-w-0">
            {event.eventType && (
              <p className="font-mono text-xs uppercase tracking-widest text-primary-text mb-2">
                {event.eventType}
              </p>
            )}
            <h2 className="font-title font-medium text-2xl md:text-4xl text-white leading-tight">
              {event.title}
            </h2>
            {event.summary && (
              <p className="text-lg text-foreground mt-2 leading-snug">
                {event.summary}
              </p>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-foreground/15 border-y border-foreground/15 mb-8">
          <EventDetail
            icon={FaCalendarDays}
            label={event.dates.length > 1 ? "Data" : "Wanneer"}
          >
            <ul className="space-y-2">
              {event.dates.map((date) => {
                const { date: label, time } = formatEventDate(date);
                return (
                  <li key={date.start}>
                    <span className="block">{label}</span>
                    <span className="block text-sm text-foreground tabular-nums">
                      {time}
                    </span>
                  </li>
                );
              })}
            </ul>
          </EventDetail>
          {location?.name && (
            <EventDetail icon={FaLocationDot} label="Waar">
              <p>{location.name}</p>
              {location.address && (
                <>
                  <p className="text-sm text-foreground">{location.address}</p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground/70 underline hover:text-primary-text transition-colors"
                  >
                    Google route
                  </a>
                </>
              )}
            </EventDetail>
          )}
          {event.price && (
            <EventDetail icon={FaTicket} label="Prijs">
              {event.price}
            </EventDetail>
          )}
        </div>

        {event.description && (
          <div className="max-w-prose leading-relaxed text-foreground">
            <PortableText
              value={event.description}
              components={descriptionComponents}
            />
          </div>
        )}

        {(event.registrationUrl || event.facebookUrl) && (
          <div className="flex flex-wrap gap-4 mt-8">
            {event.registrationUrl && (
              <Button
                url={event.registrationUrl}
                target="_blank"
                variant="primary"
                className="text-center"
              >
                Inschrijven
              </Button>
            )}
            {event.facebookUrl && (
              <Button
                url={event.facebookUrl}
                target="_blank"
                variant="monochrome"
                className="text-center"
              >
                Facebook event
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
