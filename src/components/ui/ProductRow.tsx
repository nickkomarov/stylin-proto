import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type ProductRowProps = HTMLAttributes<HTMLDivElement> & {
  image?: string;
  brand: string;
  name: string;
  price: string;
  onSwap?: () => void;
};

// Refresh/swap icon
function SwapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 7h11M10 4l4 3-4 3M17 13H6M10 16l-4-3 4-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductRow({
  image,
  brand,
  name,
  price,
  onSwap,
  className,
  ...props
}: ProductRowProps) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between py-2 gap-4",
        className
      )}
      {...props}
    >
      {/* Product image */}
      <div className="shrink-0 size-[74px] rounded-lg overflow-hidden bg-muted">
        {image ? (
          <img
            src={image}
            alt={name}
            className="size-full object-cover"
          />
        ) : (
          <div className="size-full bg-muted" />
        )}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-semibold",
            "text-caption tracking-[0.15px] text-foreground/60 uppercase mb-0.5"
          )}
        >
          {brand}
        </p>
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-medium",
            "text-body-lg leading-5 text-foreground truncate"
          )}
        >
          {name}
        </p>
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-semibold",
            "text-body-lg leading-5 text-foreground mt-0.5"
          )}
        >
          {price}
        </p>
      </div>

      {/* Swap button */}
      {onSwap && (
        <button
          onClick={onSwap}
          aria-label="Swap item"
          className={clsx(
            "shrink-0 size-10 flex items-center justify-center",
            "rounded-pill border border-primary",
            "text-foreground transition-colors hover:bg-muted"
          )}
        >
          <SwapIcon />
        </button>
      )}
    </div>
  );
}
