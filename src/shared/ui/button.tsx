"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Stethoscope } from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-primary text-white shadow-[0_1px_2px_rgba(15,23,42,0.08),0_6px_16px_-6px_rgba(11,126,163,0.42)] hover:bg-brand-primary-hover",
        secondary:
          "bg-brand-cyan-soft text-brand-primary-dark hover:bg-[#d7eff7]",
        outline:
          "border border-border bg-white text-ink hover:border-brand-primary/40 hover:bg-surface-subtle hover:text-brand-primary",
        ghost:
          "text-ink-muted hover:bg-surface-subtle hover:text-brand-primary",
        link: "rounded-none px-0 text-brand-primary underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type BaseButtonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Reusable clinical button that renders either a Next.js Link or native button. */
export function Button({
  className,
  variant,
  size,
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href !== undefined) {
    const linkProps = props as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

type StethoscopeButtonBaseProps = {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
  variant?: "primary" | "light";
};

type StethoscopeAsButton = StethoscopeButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type StethoscopeAsLink = StethoscopeButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type StethoscopeButtonProps = StethoscopeAsButton | StethoscopeAsLink;

/**
 * Signature appointment CTA:
 * - Hover / focus: circular stethoscope badge glides smoothly right-to-left.
 * - Click / tap: tactile press, expanding pulse ring, and magenta heartbeat confirmation.
 */
export function StethoscopeButton({
  children,
  className,
  size = "md",
  variant = "primary",
  href,
  ...props
}: StethoscopeButtonProps) {
  const isSmall = size === "sm";
  const isLight = variant === "light";

  const [clickState, setClickState] = useState<{ seq: number; active: boolean }>({
    seq: 0,
    active: false,
  });
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function triggerClickFeedback() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    setClickState((prev) => ({ seq: prev.seq + 1, active: true }));
    resetTimerRef.current = window.setTimeout(() => {
      setClickState((prev) => ({ ...prev, active: false }));
    }, 580);
  }

  const isClicked = clickState.active;

  const rootClasses = cn(
    "group relative inline-flex items-center overflow-hidden rounded-full font-semibold transition-[color,background-color,transform,box-shadow] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    isSmall ? "h-10 p-1 text-sm" : "h-12 p-1.5 text-sm sm:text-[15px]",
    isLight
      ? "bg-white text-brand-primary-dark shadow-sm hover:bg-brand-cyan-soft focus-visible:ring-white focus-visible:ring-offset-footer"
      : "bg-brand-primary text-white shadow-[0_1px_2px_rgba(15,23,42,0.08),0_8px_20px_-6px_rgba(11,126,163,0.44)] hover:bg-brand-primary-hover focus-visible:ring-brand-cyan focus-visible:ring-offset-white",
    className,
  );

  const trackClasses = cn(
    "pointer-events-none absolute flex items-center",
    isSmall ? "inset-y-1 left-1 right-1" : "inset-y-1.5 left-1.5 right-1.5",
  );

  const carrierClasses = cn(
    "flex w-full items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none",
    isClicked
      ? "translate-x-0"
      : isSmall
        ? "translate-x-[calc(100%-2rem)]"
        : "translate-x-[calc(100%-2.25rem)]",
  );

  const badgeClasses = cn(
    "flex shrink-0 items-center justify-center rounded-full shadow-sm transition-[transform,box-shadow,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-focus-visible:-rotate-12 motion-reduce:transition-none",
    isSmall ? "h-8 w-8" : "h-9 w-9",
    isLight
      ? "bg-brand-primary text-white"
      : "bg-white text-brand-primary",
    isClicked &&
      (isLight
        ? "bg-brand-magenta text-white ring-2 ring-brand-magenta/35"
        : "text-brand-magenta ring-2 ring-brand-magenta/40"),
  );

  const labelClasses = cn(
    "relative z-10 whitespace-nowrap transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
    isSmall
      ? cn(
          "pl-3.5 pr-10 group-hover:translate-x-[26px] group-focus-visible:translate-x-[26px]",
          isClicked && "translate-x-[26px]",
        )
      : cn(
          "pl-4 pr-11 group-hover:translate-x-7 group-focus-visible:translate-x-7",
          isClicked && "translate-x-7",
        ),
  );

  const innerContent = (
    <>
      {isClicked && (
        <span
          key={clickState.seq}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full animate-btn-ripple",
            isSmall ? "left-1.5 h-7 w-7" : "left-2 h-8 w-8",
            isLight ? "bg-brand-magenta/30" : "bg-white/45",
          )}
        />
      )}

      <span aria-hidden="true" className={trackClasses}>
        <span className={carrierClasses}>
          <span className={badgeClasses}>
            <Stethoscope
              className={cn(
                isSmall ? "h-4 w-4" : "h-[18px] w-[18px]",
                isClicked && "animate-stethoscope-heartbeat",
              )}
              strokeWidth={2}
            />
          </span>
        </span>
      </span>

      <span className={labelClasses}>{children}</span>
    </>
  );

  if (href !== undefined) {
    const { onClick, ...linkProps } = props as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      "href"
    >;

    const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
      triggerClickFeedback();
      onClick?.(event);
    };

    return (
      <Link
        href={href}
        data-clicked={isClicked ? "true" : undefined}
        onClick={handleLinkClick}
        className={rootClasses}
        {...linkProps}
      >
        {innerContent}
      </Link>
    );
  }

  const { onClick, type, ...buttonProps } =
    props as ButtonHTMLAttributes<HTMLButtonElement>;

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    triggerClickFeedback();
    onClick?.(event);
  };

  return (
    <button
      type={type ?? "button"}
      data-clicked={isClicked ? "true" : undefined}
      onClick={handleButtonClick}
      className={rootClasses}
      {...buttonProps}
    >
      {innerContent}
    </button>
  );
}
