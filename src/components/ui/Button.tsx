import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

const button = cva(
  // base: Inter SemiBold, pill radius, full width by default
  [
    "inline-flex items-center justify-center",
    "font-[family-name:var(--font-inter)] font-semibold tracking-[-0.5px]",
    "rounded-sm cursor-pointer transition-opacity",
    "disabled:opacity-40 disabled:cursor-not-allowed",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
  ],
  {
    variants: {
      variant: {
        filled: [
          "bg-primary text-primary-foreground",
          "focus-visible:outline-primary",
        ],
        outlined: [
          "bg-transparent text-primary border border-primary",
          "focus-visible:outline-primary",
        ],
        "outlined-inverse": [
          "bg-transparent text-white border border-white",
          "focus-visible:outline-white",
        ],
        "filled-inverse": [
          "bg-white text-primary",
          "focus-visible:outline-white",
        ],
      },
      size: {
        sm: "text-body-lg px-6 py-3 h-[44px]",
        lg: "text-h2 px-8 py-4 h-[54px]",
      },
      fullWidth: {
        true:  "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant:   "filled",
      size:      "lg",
      fullWidth: true,
    },
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button>;

export function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(button({ variant, size, fullWidth }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
