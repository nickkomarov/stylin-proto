import { clsx } from "clsx";

// LookTile — a 132×176 (3/4 aspect) rounded preview tile used in chapter rows
// and anywhere we show a stack of looks. Two variants:
//   - "default": image + hook text overlay
//   - "cta":     dashed-border "View all X looks →" CTA card

type LookTileProps = {
  imageSrc?: string;
  hookText?: string;
  bgColor?: string;
  textColor?: string;
  variant?: "default" | "cta";
  ctaCount?: number;
  /** Optional width override in px. Default 132 (chapter-card size). Use 158 for the 20%-larger collection strip. */
  width?: number;
  onClick?: () => void;
  className?: string;
};

export function LookTile({
  imageSrc,
  hookText,
  bgColor = "#2a2a28",
  textColor = "white",
  variant = "default",
  ctaCount,
  width,
  onClick,
  className,
}: LookTileProps) {
  const widthStyle = width ? { width: `${width}px` } : undefined;

  if (variant === "cta") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={clsx(
          "shrink-0 aspect-[3/4] rounded-xl",
          "flex items-center justify-center px-3",
          "bg-[#f7f5ee] cursor-pointer hover:bg-[#f0ede4] transition-colors",
          !width && "w-[132px]",
          className
        )}
        style={{ ...widthStyle, border: "0.5px solid rgba(0,0,0,0.12)" }}
      >
        <span className="font-[family-name:var(--font-inter)] font-medium text-[12px] text-black text-center">
          View all {ctaCount} looks →
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "relative shrink-0 aspect-[3/4] rounded-xl overflow-hidden",
        "shadow-tile cursor-pointer",
        !width && "w-[132px]",
        className
      )}
      style={{ ...widthStyle, background: bgColor }}
    >
      {imageSrc && (
        <img
          src={imageSrc}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      )}
      {/* Gradient for hook legibility */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
      {hookText && (
        <p
          className="absolute bottom-2 left-2 right-2 font-[family-name:var(--font-inter)] font-medium text-[11px] leading-tight pointer-events-none text-left"
          style={{ color: textColor }}
        >
          {hookText}
        </p>
      )}
    </button>
  );
}
