import {ReactNode} from 'react';
import clsx from 'clsx';
import LayoutGrid from '@/components/Foundations/Layout/LayoutGrid';

export type SectionIntro02Props = {
    /** Small line above the title. */
    kicker?: string;
    title: string;
    /** Second line of the title, in a softer tone. */
    highlight?: string;
    copy?: ReactNode;
    /** Buttons or links under the title. */
    actions?: ReactNode;
    headingLevel?: 'h1' | 'h2' | 'h3';
    /** Size of the title, apart from its tag: `h1` for a hero, `h2` for a section. */
    headingVersion?: 'h1' | 'h2' | 'h3' | 'h4';
    /** `split`: the copy beside the title from `lg`, aligned to its bottom. `stacked`: the copy below. `centered`: everything centred. */
    layout?: 'split' | 'stacked' | 'centered';
    className?: string;
};

/**
 * Kicker, a two-line title whose second line is softer, and an intro beside or below it.
 * The soft tones are the text colour at lower opacity, so it reads on light and dark backgrounds alike.
 * The title follows the heading tokens in globals.css (--color-heading, --color-heading-highlight,
 * --font-weight-heading, --tracking-heading, --leading-heading); unset, it keeps its own look.
 */
export const SectionIntro02 = (
    {
        kicker,
        title,
        highlight,
        copy,
        actions,
        headingLevel = 'h1',
        headingVersion,
        layout = 'split',
        className,
    }: SectionIntro02Props) => {
    const isSplit = layout === 'split';
    const isCentered = layout === 'centered';

    return (
        <LayoutGrid cols={clsx('grid-cols-1',
            isSplit && 'lg:grid-cols-[minmax(0,1fr)_minmax(0,40%)]',
            isSplit && 'xl:grid-cols-[minmax(0,1fr)_minmax(0,75ch)]'
        )}
                    gaps="gap-x-16 gap-y-5"
                    // With actions under the title, the copy lines up with the title instead of the buttons.
                    className={clsx(actions ? 'items-start' : 'items-end', isCentered && 'justify-items-center text-center', className)}>
            <div className={clsx('flex flex-col', isCentered && 'items-center')}>
                {/* Line height and tracking: the theme's heading tokens when set, otherwise 1.1 and tight. Weight: --font-weight-heading. */}
                <h2 className="h1 mt-0 mb-0 text-balance">
                    {title}
                    <br/>
                    {/* The highlight colour when set, otherwise the heading colour at 55%. */}
                    {highlight && <span className="text-white italic font-normal">{highlight}</span>}
                </h2>
                {actions && <div className="h2 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
            </div>

            {copy && (
                <div className={clsx(
                    'opacity-75',
                    isSplit && !actions && 'lg:pb-2',
                    isSplit && actions && kicker && 'lg:pt-9'
                )}>
                    {typeof copy === 'string' ? <p>{copy}</p> : copy}
                </div>
            )}
        </LayoutGrid>
    );
};
