import clsx from 'clsx';
import Image, {ImageProps} from 'next/image';

export type CardTeamMemberProps = {
    name: string;
    role?: string;
    image: ImageProps['src'];
    textAlign?: 'text-left' | 'text-center' | 'text-right';
    rounding?: 'rounded-button' | 'rounded-none' | 'rounded-xs' | 'rounded-sm' | 'rounded-md' | 'rounded-lg' | 'rounded-xl' | 'rounded-2xl' | 'rounded-3xl' | 'rounded-4xl';
    /** next/image `sizes`; pass the real layout when the card is used in a grid. */
    sizes?: string;
};

/**
 * Team member: tall 10:16 portrait with name and role over a dark gradient at the bottom.
 * Hovering the photo brightens it.
 */
export const CardTeamMember = (
    {
        name,
        role,
        image,
        textAlign = 'text-left',
        rounding = 'rounded-xs',
        sizes = '(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw',
    }: CardTeamMemberProps) => {

    return (
        <div className={clsx('w-full', textAlign)}>
            <div className={clsx(
                'group relative mb-6 aspect-10/16 overflow-hidden bg-black',
                rounding
            )}>
                {/* Decorative: the name is shown right below. */}
                <Image src={image}
                       alt=""
                       fill
                       sizes={sizes}
                       className="opacity-85 object-cover transition-opacity duration-300 ease-in-out group-hover:opacity-100"/>
                <div className="absolute left-0 bottom-0 w-full text-white p-6 pt-40 bg-linear-to-t from-black">
                    {/* headingLevel sets the tag (the page outline), headingVersion the size. */}
                    <h3 className="h3 mb-0">{name}</h3>
                    {role && <p className="text-sm font-light opacity-85">{role}</p>}
                </div>
            </div>
        </div>
    );
};
