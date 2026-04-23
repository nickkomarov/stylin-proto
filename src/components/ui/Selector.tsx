import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const selector = cva(
  [
    "inline-flex items-center gap-2",
    "border border-primary rounded-sm",
    "font-[family-name:var(--font-inter)] font-bold text-body-lg tracking-[0.15px]",
    "text-foreground cursor-pointer transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  ],
  {
    variants: {
      selected: {
        true:  "bg-primary text-primary-foreground",
        false: "bg-muted text-foreground",
      },
      justify: {
        center: "justify-center",
        start:  "justify-start",
      },
    },
    defaultVariants: {
      selected: false,
      justify:  "center",
    },
  }
);

type SelectorProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof selector> & {
    icon?: ReactNode;
    label: string;
  };

export function Selector({
  icon,
  label,
  selected,
  justify,
  className,
  ...props
}: SelectorProps) {
  const hasIcon = !!icon;
  return (
    <button
      className={clsx(
        selector({ selected, justify: hasIcon ? "start" : justify }),
        "px-4 py-[18px] w-full",
        className
      )}
      aria-pressed={selected ?? undefined}
      {...props}
    >
      {icon && (
        <span className="shrink-0 size-[30px] flex items-center justify-center">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </button>
  );
}

// Chip — compact pill variant used for tags / categories
const chip = cva(
  [
    "inline-flex items-center justify-center",
    "border border-primary rounded-pill",
    "font-[family-name:var(--font-inter)] font-bold text-caption tracking-[0.15px]",
    "px-3 py-1.5 cursor-pointer transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  ],
  {
    variants: {
      selected: {
        true:  "bg-primary text-primary-foreground",
        false: "bg-muted text-foreground",
      },
    },
    defaultVariants: { selected: false },
  }
);

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof chip> & {
    label: string;
  };

export function Chip({ label, selected, className, ...props }: ChipProps) {
  return (
    <button
      className={clsx(chip({ selected }), className)}
      aria-pressed={selected ?? undefined}
      {...props}
    >
      {label}
    </button>
  );
}
