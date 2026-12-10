import clsx from 'clsx';
import Image, {ImageProps} from 'next/image';

export type Card16Props = {
    name: string;
    role?: string;
    image: ImageProps['src'];
    /** Heading level of the name; h3 when the card sits under a section's h2. */
    headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /** Size of the name, apart from its tag: e.g. an `h2` in the outline that looks like an `h6`. */
    headingVersion?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    textAlign?: 'text-left' | 'text-center' | 'text-right';
    rounding?: 'rounded-button' | 'rounded-none' | 'rounded-xs' | 'rounded-sm' | 'rounded-md' | 'rounded-lg' | 'rounded-xl' | 'rounded-2xl' | 'rounded-3xl' | 'rounded-4xl';
    /** next/image `sizes`; pass the real layout when the card is used in a grid. */
    sizes?: string;
};

/**
 * Team member: tall 10:16 portrait with name and role over a dark gradient at the bottom.
 * Hovering the photo brightens it.
 */
export const Card16 = (
    {
        name,
        role,
        image,
        headingLevel = 'h3',
        headingVersion= 'h4',
        textAlign = 'text-left',
        rounding = 'rounded-xs',
        sizes = '(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw',
    }: Card16Props) => {
    const Heading = headingLevel;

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
                <div className="absolute left-0 bottom-0 w-full text-white p-6 pt-32 bg-linear-to-t from-black">
                    {/* headingLevel sets the tag (the page outline), headingVersion the size. */}
                    <Heading className="mb-0">{name}</Heading>
                    {role && <p className="text-sm font-light opacity-85">{role}</p>}
                </div>
            </div>
        </div>
    );
};
