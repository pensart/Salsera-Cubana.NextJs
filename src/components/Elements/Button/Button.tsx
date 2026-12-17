import clsx from 'clsx';
import Link from "next/link";
import {AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode} from 'react';

export type CombinedProps = ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>;

export interface ButtonProps extends Omit<CombinedProps, 'type' | 'outline'> {
    url?: string;
    children: ReactNode;
    disabled?: boolean;
    variant?: 'primary' | 'monochrome' | 'white';
    target?: '_self' | '_blank';
    fxFrom?: 'top' | 'bottom' | 'left' | 'right';
    fxExitThrough?: boolean;
    rounding?: 'rounded-button' | 'rounded-none' | 'rounded-xs' | 'rounded-sm' | 'rounded-md' | 'rounded-lg' | 'rounded-xl' | 'rounded-2xl' | 'rounded-3xl' | 'rounded-4xl' | 'rounded-full';
    outline?: 'outline' | 'outline-dashed' | 'outline-dotted' | 'outline-none';
}

export const Button = (
    {
        url,
        variant = 'primary',
        target = '_self',
        outline = 'outline-dashed',
        disabled = false,
        fxFrom = 'left',
        fxExitThrough = true,
        rounding = 'rounded-button',
        className: customClassName,
        children,
        ...props
    }: ButtonProps) => {

    // 1. Parent Layout: Handles spacing, typography, and outlines. 
    // It does NOT have overflow-hidden so outlines remain intact.
    const className = clsx(
        "group relative w-full uppercase font-mono font-semibold sm:w-auto px-8 py-4 outline -outline-offset-1 leading-none transition-colors duration-200 z-0",
        {
            'text-primary outline-primary/50 hover:text-white': variant === 'primary' && !disabled,
            'text-white outline-white/50 hover:text-primary': variant === 'white' && !disabled,
            'text-foreground outline-foreground/50 hover:text-white': variant === 'monochrome' && !disabled,
            'disabled:text-red-500 disabled:outline-red-500/50 disabled:pointer-events-none opacity-50': disabled,
        },
        outline,
        rounding,
        customClassName
    );

    // 2. Inner Color Fill utilizing high-performance CSS Transforms
    const classNameInner = clsx(
        "absolute inset-0 transition-transform duration-300 ease-out -z-10",
        {
            "bg-primary": variant === 'primary',
            "bg-white": variant === 'white',
            "bg-foreground": variant === 'monochrome',
        },
        fxFrom === 'left' && clsx(
            'scale-x-0 group-hover:scale-x-100',
            fxExitThrough
            ? 'origin-right group-hover:origin-left'
            : 'origin-left',
        ),
        fxFrom === 'right' && clsx(
            'scale-x-0 group-hover:scale-x-100',
            fxExitThrough
            ? 'origin-left group-hover:origin-right'
            : 'origin-right',
        ),
        fxFrom === 'top' && clsx(
            'scale-y-0 group-hover:scale-y-100',
            fxExitThrough
            ? 'origin-bottom group-hover:origin-top'
            : 'origin-top',
        ),
        fxFrom === 'bottom' && clsx(
            'scale-y-0 group-hover:scale-y-100',
            fxExitThrough
            ? 'origin-top group-hover:origin-bottom'
            : 'origin-bottom',
        ),
    );

    const renderContent = () => (
        <>
            {/* The absolute container with overflow-hidden to crop the background, leaving the parent container free */}
            {!disabled && (
                <div className={clsx("absolute inset-0 overflow-hidden -z-10 pointers-events-none", rounding)}>
                    <span className={classNameInner} aria-hidden="true"/>
                </div>
            )}
            <span className="relative z-10">{children}</span>
        </>
    );

    // Pages of this site go through Link; other addresses (https:, webcal:, mailto:, tel:) stay plain links.
    if (url && target === '_self' && !/^[a-z][a-z\d+.-]*:/i.test(url)) {
        return (
            <Link href={url} className={className} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
                {renderContent()}
            </Link>
        );
    }

    if (url) {
        return (
            <a
                href={url}
                className={className}
                {...(target === '_blank' && {target: '_blank', rel: 'noopener noreferrer'})}
                {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
            >
                {renderContent()}
            </a>
        );
    }

    return (
        <button
            type="button"
            disabled={disabled}
            className={clsx(
                className,
                !disabled && 'cursor-pointer'
            )}
            {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
        >
            {renderContent()}
        </button>
    );
};