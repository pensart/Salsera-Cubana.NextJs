import type {ReactNode} from "react";
import Link from "next/link";
import {FaArrowRightLong} from "react-icons/fa6";
import LayoutGrid from "@/components/Foundations/Layout/LayoutGrid";
import LayoutSticky from "@/components/Foundations/Layout/LayoutSticky";
import LayoutOuterGrid from "@/components/Foundations/Layout/LayoutOuterGrid";
import {DateBadge} from "@/components/Elements/DateBadge/DateBadge";
import {SectionIntro, type SectionIntroProps} from "@/components/Elements/SectionIntro/SectionIntro";

export type DanceClassDatesProps = {
    /** Intro above all lesson dates. */
    intro?: SectionIntroProps;
    months: DanceClassDatesMonthProps[];
    /** Column beside the dates from `xl`, below them on smaller screens. */
    aside?: ReactNode;
}

export type DanceClassDatesMonthProps = {
    /** Full month name shown as heading above the dates, e.g. "December 2026". */
    title: string;
    items: DanceClassDateProps[];
}

export type DanceClassDateProps = {
    id: string;
    title: string;
    /** Page of the location: the title links to it. */
    url?: string;
    lessons: DanceClassDatesLessonProps[];
    date: DanceClassDatesDateProps;
    address?: string;
    routeUrl?: string;
}

export type DanceClassDatesLessonProps = {
    time: string;
    style: string;
    level?: string;
}

export type DanceClassDatesDateProps = {
    day: number;
    weekday: string;
    /** Short month, max 3 letters, e.g. "Dec". */
    month: string;
    year: number;
}

const DanceClassDate = ({title, url, lessons, date, address, routeUrl}: DanceClassDateProps) => {
    return <div className="flex flex-col md:flex-row gap-2">
        <DateBadge weekday={date.weekday}
                   day={date.day}
                   month={`${date.month} ${date.year}`}
                   size="lg"
                   className="md:w-36 px-4 md:px-0 py-2 md:items-center bg-black"/>
        <div
            className="grow flex flex-col md:flex-row md:items-center gap-x-10 gap-y-3 bg-black text-foreground p-4">
            <div className="md:shrink-0 md:text-right">
                <h3 className="font-title text-base text-primary-text">
                    {url ? (
                        <Link href={url}
                              className="group inline-flex items-center gap-2 hover:text-white transition-colors">
                            {title}
                            <FaArrowRightLong aria-hidden="true"
                                              className="text-xs group-hover:translate-x-1 transition-transform"/>
                        </Link>
                    ) : title}
                </h3>
                {address && <p className="text-sm">{address}</p>}
                {routeUrl && (
                    <p>
                        <a
                            href={routeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-neutral-400 underline hover:text-primary-text transition-colors"
                        >
                            Google route
                        </a>
                    </p>
                )}
            </div>
            {lessons.length > 0 && (
                <ul className="md:order-first md:flex-1 min-w-0 space-y-2 text-foreground/50">
                    {lessons.map(({time, style, level}) => (
                        <li key={time} className="flex">
                            <strong className="shrink-0 w-14 text-foreground tabular-nums">{time}</strong>
                            <span>
                                <h3 className="font-title text-base text-primary-text inline">{style}</h3>
                                {level && <span className="text-sm text-foreground/40"> · {level}</span>}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>
}

export const DanceClassDates = ({intro, months, aside}: DanceClassDatesProps) => {
    if (months.length === 0 && !aside) return null;

    return <section className="my-section">
        {/* Same intro as the homepage (Team): split layout over the full content width. */}
        {intro && (
            <LayoutOuterGrid className="rte mb-10 lg:mb-14">
                <div className="col-start-2">
                    <SectionIntro layout="split" {...intro} />
                </div>
            </LayoutOuterGrid>
        )}
        <LayoutOuterGrid>
            <LayoutGrid cols="grid-cols-1 xl:grid-cols-12" gaps="gap-10  xl:gap-16" className="col-start-2 items-start">
                <div className={aside ? 'space-y-12 xl:col-span-7' : 'space-y-12 xl:col-span-12'}>
                    {months.map((month) => (
                        <section key={month.title}>
                            <h2 className="font-title font-medium text-2xl md:text-3xl text-primary-text mb-6 flex items-center gap-4 after:content-[''] after:grow after:h-px after:bg-foreground/25">{month.title}</h2>
                            <div className="space-y-10 md:space-y-2">
                                {month.items.map(({id, ...item}) => (
                                    <DanceClassDate key={id} id={id} {...item} />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
                {aside && (
                    // Sticky from `xl` only when it fits below the fixed navigation (81px) on screen.
                    <LayoutSticky offset={112} minWidth={1280} className="xl:col-span-5">
                        {aside}
                    </LayoutSticky>
                )}
            </LayoutGrid>
        </LayoutOuterGrid>
    </section>
}
