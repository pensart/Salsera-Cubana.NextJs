import {ReactNode} from 'react';
import clsx from 'clsx';
import LayoutOuterGrid from '@/components/Foundations/Layout/LayoutOuterGrid';
import {SectionIntro02, SectionIntro02Props} from '@/components/Elements/SectionIntro/SectionIntro02';
import {Card16, Card16Props} from '@/components/Elements/Card/Card16';

export type TeamMember = Pick<Card16Props, 'name' | 'role' | 'image'>;

export type TeamProps = {
    /** Small line above the title. */
    kicker?: string;
    title: string;
    /** Second line of the title, in a softer tone. */
    highlight?: string;
    /** Intro beside or below the title. */
    copy?: ReactNode;
    members: TeamMember[];
    /** Level of the section title; the names on the cards sit one level below it. */
    headingLevel?: 'h1' | 'h2';
    /** `split`: the copy beside the title from `lg`. `stacked`: the copy below. `centered`: everything centred. */
    introLayout?: SectionIntro02Props['layout'];
    textAlign?: Card16Props['textAlign'];
    rounding?: Card16Props['rounding'];
    className?: string;
};'Strategie, design en development onder één dak. Je werkt rechtstreeks met de mensen die je project bouwen.'

/**
 * Two-tone title with the intro beside it (SectionIntro02), above a grid of tall portraits with the
 * name and role over the photo (Card16): one column, two from `sm`, four from `lg`.
 */
export const Team = (
    {
        kicker,
        title,
        highlight,
        copy,
        members,
        headingLevel = 'h2',
        introLayout = 'split',
        textAlign = 'text-left',
        rounding = 'rounded-xs',
        className,
    }: TeamProps) => {

    const cardHeading = headingLevel === 'h1' ? 'h2' : 'h3';

    return (
        <section className={clsx('rte bg-black', className)}>
            <LayoutOuterGrid className="pb-12 md:pb-20 xl:pb-32">
                <div className="col-start-2">
                    <SectionIntro02 kicker={kicker} title={title} highlight={highlight} copy={copy}
                                    headingLevel={headingLevel} layout={introLayout}/>

                    {members.length > 0 && (
                        // Card16 brings its own mb-6, which spaces the rows; -mb-6 takes it off the last row.
                        <ul className="mt-10 -mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-5">
                            {members.map((member) => (
                                <li key={member.name}>
                                    <Card16 {...member}
                                            headingLevel={cardHeading}
                                            textAlign={textAlign}
                                            rounding={rounding}
                                            sizes="(min-width: 1280px) 330px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"/>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </LayoutOuterGrid>
        </section>
    );
};
