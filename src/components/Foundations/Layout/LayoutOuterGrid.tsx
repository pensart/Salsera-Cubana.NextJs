import React, {PropsWithChildren} from 'react';
import clsx from 'clsx';

/**
 * Column templates per version.
 * - `default`: gutter | content | gutter
 * - `split`:   gutter | content | gutter on mobile, gutter | half | half | gutter from `lg`.
 *   Lets a child bleed from the centre to a viewport edge (`lg:col-start-3 lg:col-span-2`)
 *   while the other half stays aligned with the content column (`col-start-2`).
 */
const VERSION_MAP = {
    default: [
        "grid-cols-[24px_minmax(0,1fr)_24px]",
        "xl:grid-cols-[minmax(48px,1fr)_minmax(0,1376px)_minmax(48px,1fr)]",
    ],
    split: [
        "grid-cols-[24px_minmax(0,1fr)_24px]",
        "lg:grid-cols-[24px_minmax(0,1fr)_minmax(0,1fr)_24px]",
        "xl:grid-cols-[minmax(48px,1fr)_minmax(0,688px)_minmax(0,688px)_minmax(48px,1fr)]",
    ],
    third: [
        "grid-cols-[24px_minmax(0,1fr)_24px]",
        "lg:grid-cols-[24px_minmax(0,1fr)_minmax(0,1fr)_24px]",
        "xl:grid-cols-[minmax(48px,1fr)_minmax(0,458px)_minmax(0,918px)_minmax(48px,1fr)]",
    ],
} as const;

export interface LayoutOuterGridProps extends PropsWithChildren {
    version?: keyof typeof VERSION_MAP;
    className?: string;
}

export const LayoutOuterGrid = ({children, version = 'default', className}: LayoutOuterGridProps) => {
    return (
        <div className={clsx("grid xl:mx-auto",
            VERSION_MAP[version],
            className && className)}>
            {children}
        </div>
    );
};

export default LayoutOuterGrid;
