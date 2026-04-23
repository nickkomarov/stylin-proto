import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

// Body silhouette SVGs — simplified outlines matching the Figma shapes
const BODY_SHAPES = {
  Hourglass: (
    <svg viewBox="0 0 48 72" fill="none" className="size-full" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="10" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 20 C8 30 8 38 14 44 L18 52 H30 L34 44 C40 38 40 30 34 20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
      <ellipse cx="24" cy="32" rx="6" ry="4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
  Rectangle: (
    <svg viewBox="0 0 48 72" fill="none" className="size-full" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="10" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 20 C12 30 12 40 14 52 H34 C36 40 36 30 34 20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  "Pear/Triangle": (
    <svg viewBox="0 0 48 72" fill="none" className="size-full" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="9" ry="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 20 C12 30 10 40 8 52 H40 C38 40 36 30 33 20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  "Apple/Round": (
    <svg viewBox="0 0 48 72" fill="none" className="size-full" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="9" ry="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15 20 C10 28 10 36 16 44 L18 52 H30 L32 44 C38 36 38 28 33 20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  "Inverted Triangle": (
    <svg viewBox="0 0 48 72" fill="none" className="size-full" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="10" ry="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 20 C10 30 16 44 18 52 H30 C32 44 38 30 34 20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
    </svg>
  ),
} as const;

type BodyShape = keyof typeof BODY_SHAPES;

type BodyShapeCardProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  shape: BodyShape;
  selected?: boolean;
};

export function BodyShapeCard({
  shape,
  selected = false,
  className,
  ...props
}: BodyShapeCardProps) {
  return (
    <button
      aria-pressed={selected}
      className={clsx(
        "flex flex-col items-center gap-3 p-3",
        "border rounded-sm",
        "w-[109px] cursor-pointer transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        selected
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-muted text-foreground border-primary"
      )}
      {...props}
    >
      <div className="size-[72px]">{BODY_SHAPES[shape]}</div>
      <span
        className={clsx(
          "font-[family-name:var(--font-inter)] font-bold",
          "text-body-lg leading-5 tracking-[0.15px] text-center"
        )}
      >
        {shape}
      </span>
    </button>
  );
}

export type { BodyShape };
