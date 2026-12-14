import clsx from 'clsx';
import React, { ComponentPropsWithoutRef } from 'react';

const VERSION_MAP = {
    section: 'py-12 md:py-20 xl:py-32',
    simple: 'py-6 md:py-10 xl:py-16',
} as const;

export interface LayoutPaddingProps extends ComponentPropsWithoutRef<'div'> {
    version?: keyof typeof VERSION_MAP;
    only?: 'left' | 'right';
}

export const LayoutPadding = ({
                                  children,
                                  version,
                                  only,
                                  className,
                                  ...rest
                              }: LayoutPaddingProps) => {
    return (
        <div
            className={clsx(
                // Apply left padding unless 'right' is specified
                only !== 'right' && "pl-6 xl:pl-12",
                // Apply right padding unless 'left' is specified
                only !== 'left' && "pr-6 xl:pr-12",
                version && VERSION_MAP[version],
                className
            )}
            {...rest}
        >
            {children}
        </div>
    );
};

export default LayoutPadding;