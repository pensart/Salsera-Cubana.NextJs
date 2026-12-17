import clsx from 'clsx';

const SIZE_MAP = {
    sm: {label: 'text-xs', day: 'text-3xl py-1'},
    md: {label: 'text-xs', day: 'text-4xl md:text-5xl py-1'},
    lg: {label: 'text-sm', day: 'text-5xl'},
} as const;

export type DateBadgeProps = {
    /** Shown as given, upper-cased: "vrijdag", "vr". */
    weekday: string;
    /** Day of the month, padded to two digits. */
    day: number | string;
    /** Line under the day, upper-cased: "dec", "dec 2026". */
    month: string;
    /** The date as "YYYY-MM-DD" (or a full ISO date), for a machine-readable <time>. */
    dateTime?: string;
    size?: keyof typeof SIZE_MAP;
    /** Frame of the badge: width, border, background, padding, alignment. */
    className?: string;
};

/**
 * The date block used across the site's agendas: weekday, a large day number and the month,
 * in mono labels around a body-font number.
 */
export const DateBadge = ({weekday, day, month, dateTime, size = 'md', className}: DateBadgeProps) => {
    const {label, day: dayClass} = SIZE_MAP[size];

    return (
        <time
            dateTime={dateTime}
            className={clsx('shrink-0 flex flex-col justify-center leading-none text-foreground/60', className)}
        >
            <span className={clsx('font-mono uppercase', label)}>{weekday}</span>
            <span className={clsx('text-white tabular-nums', dayClass)}>{String(day).padStart(2, '0')}</span>
            <span className={clsx('font-mono uppercase', label)}>{month}</span>
        </time>
    );
};

export default DateBadge;
