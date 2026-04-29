"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary: [
    "bg-[var(--color-accent)] text-white",
    "hover:bg-[var(--color-accent-hi)]",
    "hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]",
    "disabled:bg-[var(--color-accent)] disabled:opacity-50 disabled:shadow-none",
  ].join(" "),
  ghost: [
    "bg-transparent text-[var(--color-fg-soft)]",
    "hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-fg)]",
  ].join(" "),
  outline: [
    "bg-transparent border border-[var(--color-border)] text-[var(--color-fg-soft)]",
    "hover:border-[var(--color-border-hi)] hover:text-[var(--color-fg)]",
    "hover:bg-[var(--color-accent-soft)]",
  ].join(" "),
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", loading = false, disabled, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "relative inline-flex items-center justify-center gap-2",
          "w-full rounded-lg px-4 py-2.5 text-sm font-medium",
          "transition-all duration-150 cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:cursor-not-allowed",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {loading && (
          <svg
            className="h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
