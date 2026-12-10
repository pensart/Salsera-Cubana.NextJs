import {ReactNode} from 'react';
import clsx from 'clsx';
import LayoutOuterGrid from '@/components/Foundations/Layout/LayoutOuterGrid';
import {SectionIntro, SectionIntroProps} from '@/components/Elements/SectionIntro/SectionIntro';
import {CardTeamMember, CardTeamMemberProps} from '@/components/Elements/Card/CardTeamMember';

export type TeamMember = Pick<CardTeamMemberProps, 'name' | 'role' | 'image'>;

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
    introLayout?: SectionIntroProps['layout'];
    textAlign?: CardTeamMemberProps['textAlign'];
    rounding?: CardTeamMemberProps['rounding'];
    className?: string;
};

/**
 * Two-tone title with the intro beside it (SectionIntro), above a grid of tall portraits with the
 * name and role over the photo (CardTeamMember): one column, two from `sm`, four from `lg`.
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
                    <SectionIntro kicker={kicker} title={title} highlight={highlight} copy={copy}
                                    headingLevel={headingLevel} layout={introLayout}/>

                    {members.length > 0 && (
                        // CardTeamMember brings its own mb-6, which spaces the rows; -mb-6 takes it off the last row.
                        <ul className="mt-10 -mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-5">
                            {members.map((member) => (
                                <li key={member.name}>
                                    <CardTeamMember {...member}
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
