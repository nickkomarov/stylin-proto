import { clsx } from "clsx";
import { IconButton } from "./IconButton";
import { ItemRec } from "./ItemRec";

// LookCard — outfit recommendation card with three sections:
//   1. Hero image + bold "hook" text + frosted heart button
//   2. Voice section: WHY THIS WORKS FOR YOU + because line + wink line
//   3. Horizontal scroll row of 5 ItemRec components

type LookItem =
  | {
      variant: "your-item";
      name: string;
      bgColor?: string;
      image?: string;
    }
  | {
      variant: "rec";
      brand: string;
      name: string;
      price: string;
      bgColor?: string;
      image?: string;
    };

type LookCardProps = {
  /** Hero image src (optional). If omitted, hero uses bgColor placeholder */
  heroImage?: string;
  heroBg?: string;
  hook: string;
  eyebrow?: string;
  because: string;
  wink: string;
  items: LookItem[];
  onFavorite?: () => void;
  favorited?: boolean;
  className?: string;
};

export function LookCard({
  heroImage,
  heroBg = "#2a2a28",
  hook,
  eyebrow = "WHY THIS WORKS FOR YOU",
  because,
  wink,
  items,
  onFavorite,
  favorited = false,
  className,
}: LookCardProps) {
  return (
    <div
      className={clsx(
        "flex flex-col bg-white rounded-lg overflow-hidden",
        "shadow-card",
        className
      )}
    >
      {/* ── 1. Hero image + hook + heart ──────────────── */}
      <div
        className="relative aspect-[10/9] rounded-t-lg overflow-hidden"
        style={{ background: heroBg }}
      >
        {heroImage && (
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        )}

        {/* Gradient for hook readability */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />

        {/* Hook text — bottom left */}
        <p
          className={clsx(
            "absolute bottom-[18px] left-[18px] right-[80px]",
            "font-[family-name:var(--font-inter)] font-bold",
            "text-[15px] leading-[1.3] text-white",
            "max-w-[240px]"
          )}
        >
          {hook}
        </p>

        {/* Frosted heart — top right */}
        <IconButton
          variant="heart"
          frosted
          active={favorited}
          onClick={onFavorite}
          label="Favorite this look"
          className="absolute top-3 right-3"
        />
      </div>

      {/* ── 2. Voice section ──────────────────────────── */}
      <div className="px-[18px] pt-4 pb-[18px] bg-white">
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-medium",
            "text-[10px] leading-tight uppercase mb-2",
            "text-[#888]"
          )}
          style={{ letterSpacing: "0.08em" }}
        >
          {eyebrow}
        </p>
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-normal",
            "text-[13px] leading-[1.55] text-[#555] mb-2"
          )}
        >
          {because}
        </p>
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-medium italic",
            "text-[13px] leading-[1.55] text-black"
          )}
        >
          {wink}
        </p>
      </div>

      {/* ── 3. Shop row — horizontal scroll, 5 items ─── */}
      <div
        className={clsx(
          "border-t border-black/5",
          "pt-3.5 mx-[18px] mb-[18px]"
        )}
      >
        <div
          className={clsx(
            "flex gap-2.5 overflow-x-auto",
            "[&::-webkit-scrollbar]:hidden",
            "[scrollbar-width:none]"
          )}
        >
          {items.map((item, i) =>
            item.variant === "your-item" ? (
              <ItemRec
                key={i}
                variant="your-item"
                name={item.name}
                width={90}
                bgColor={item.bgColor}
                image={item.image}
              />
            ) : (
              <ItemRec
                key={i}
                variant="rec"
                brand={item.brand}
                name={item.name}
                price={item.price}
                width={90}
                bgColor={item.bgColor}
                image={item.image}
                onSwap={() => {}}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

export type { LookItem };
