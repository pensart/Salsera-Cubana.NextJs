import React, {PropsWithChildren} from 'react';
import clsx from 'clsx';

export interface LayoutGridProps extends PropsWithChildren {
    cols?: string;
    gaps?: string;
    className?: string;
}

export const LayoutGrid = (
    {
        cols = 'grid-cols-6 md:grid-cols-12',
        gaps = 'gap-4 lg:gap-5 xl:gap-10',
        children,
        className
    }: LayoutGridProps) => {
    return (
        <div className={clsx(
            "grid",
            cols && cols,
            gaps && gaps,
            className && className
        )}>
            {children}
        </div>
    );
};

export default LayoutGrid;
