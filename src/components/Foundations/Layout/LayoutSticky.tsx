'use client';

import clsx from 'clsx';
import React, {ComponentPropsWithoutRef, useEffect, useRef, useState} from 'react';

export interface LayoutStickyProps extends ComponentPropsWithoutRef<'aside'> {
    /** Distance from the top of the viewport while sticky, in px. Keeps it below the fixed navigation. */
    offset?: number;
    /** Space kept free under the element, in px. */
    bottomSpace?: number;
    /** Viewport width in px from which sticky may apply (1280 = Tailwind `xl`). Below it the element always scrolls along. */
    minWidth?: number;
}

/**
 * Sticks to the top of the viewport only when it fits completely below `offset`.
 * When it is taller than the space left, it scrolls along with the page, so nothing is cut off.
 * Re-measures when the element or the window changes size.
 */
export const LayoutSticky = (
    {
        offset = 112,
        bottomSpace = 32,
        minWidth = 1280,
        className,
        style,
        children,
        ...rest
    }: LayoutStickyProps) => {
    const ref = useRef<HTMLElement>(null);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const update = () => {
            const fits = element.offsetHeight + offset + bottomSpace <= window.innerHeight;
            setIsSticky(window.innerWidth >= minWidth && fits);
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(element);
        window.addEventListener('resize', update);

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', update);
        };
    }, [offset, bottomSpace, minWidth]);

    return (
        <aside
            ref={ref}
            className={clsx(isSticky && 'sticky', className)}
            style={isSticky ? {...style, top: offset} : style}
            {...rest}
        >
            {children}
        </aside>
    );
};

export default LayoutSticky;
