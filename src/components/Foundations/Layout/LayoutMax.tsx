import clsx from 'clsx';
import React, {PropsWithChildren} from 'react';

export interface LayoutMaxProps extends PropsWithChildren {
    version?: keyof typeof MAX_WIDTH_MAP;
    className?: string;
}

const MAX_WIDTH_MAP = {
    page: 'xl:max-w-344',
    content: 'md:max-w-3xl',
} as const;

export const LayoutMax = ({children, version = 'page', className}: LayoutMaxProps) => {
    return (
        <div className={clsx(
            "w-full mx-auto",
            version && MAX_WIDTH_MAP[version],
            className
        )}>{children}</div>
    );
};

export default LayoutMax;