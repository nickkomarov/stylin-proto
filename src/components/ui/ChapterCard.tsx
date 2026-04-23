import { clsx } from "clsx";
import type { ReactNode } from "react";
import { LookTile } from "./LookTile";

// Explore-feed collection chapter.
// Layout: eyebrow / Title / Why-you (string or JSX) / horizontal LookTile row / meta / actions

export type ChapterThumb = {
  /** Hook text overlaid on the tile */
  hook: string;
  bgColor?: string;
  image?: string;
};

type ChapterCardProps = {
  eyebrowLabel: string;
  title: string;
  /** Accepts plain text (rendered as styled paragraph) or JSX (rendered as-is) */
  whyYou: ReactNode;
  thumbs: ChapterThumb[];
  /** Optional "View all X looks →" CTA tile appended after the thumbs */
  ctaTile?: { count: number; onClick: () => void };
  /** Pre-formatted meta line (ReactNode for highlighted spans) */
  meta: ReactNode;
  primaryLabel: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  className?: string;
};

export function ChapterCard({
  eyebrowLabel,
  title,
  whyYou,
  thumbs,
  ctaTile,
  meta,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
  className,
}: ChapterCardProps) {
  return (
    <div className={clsx("py-7 pt-7 pb-6 px-5", className)}>
      {/* Eyebrow */}
      <p
        className={clsx(
          "font-[family-name:var(--font-inter)] font-medium",
          "text-[10px] uppercase mb-3 text-black"
        )}
        style={{ letterSpacing: "0.12em" }}
      >
        {eyebrowLabel}
      </p>

      {/* Title */}
      <h3
        className={clsx(
          "font-[family-name:var(--font-inter)] font-medium",
          "text-[24px] leading-[1.1] text-black mb-3"
        )}
      >
        {title}
      </h3>

      {/* Why-you — string wraps in styled <p>, JSX renders as-is */}
      {typeof whyYou === "string" ? (
        <p
          className={clsx(
            "font-[family-name:var(--font-inter)] font-normal",
            "text-[13px] leading-[1.55] text-[#444] mb-[18px]"
          )}
        >
          {whyYou}
        </p>
      ) : (
        <div className="mb-[18px]">{whyYou}</div>
      )}

      {/* LookTile row — horizontal scroll. pt-2 pb-6 leaves room for shadow-tile
          (0 6px 18px) without triggering clipping from overflow-x: auto. */}
      <div
        className={clsx(
          "flex gap-2.5 overflow-x-auto",
          "-mx-5 px-5 pt-2 pb-6 mb-[14px]",
          "[&::-webkit-scrollbar]:hidden",
          "[scrollbar-width:none]"
        )}
      >
        {thumbs.map((thumb, i) => (
          <LookTile
            key={i}
            imageSrc={thumb.image}
            bgColor={thumb.bgColor}
            hookText={thumb.hook}
          />
        ))}
        {ctaTile && (
          <LookTile
            variant="cta"
            ctaCount={ctaTile.count}
            onClick={ctaTile.onClick}
          />
        )}
      </div>

      {/* Meta line */}
      <p
        className={clsx(
          "font-[family-name:var(--font-inter)] font-normal",
          "text-[11px] text-[#888] mb-[14px]"
        )}
      >
        {meta}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onPrimary}
          className={clsx(
            "rounded-pill bg-primary text-primary-foreground",
            "px-[15px] py-[9px]",
            "font-[family-name:var(--font-inter)] font-medium text-[12px]",
            "cursor-pointer transition-opacity hover:opacity-90"
          )}
        >
          {primaryLabel} →
        </button>
        {secondaryLabel && (
          <button
            type="button"
            onClick={onSecondary}
            className={clsx(
              "font-[family-name:var(--font-inter)] font-normal",
              "text-[12px] text-black",
              "border-b-[0.5px] border-black",
              "cursor-pointer leading-tight"
            )}
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
