import { clsx } from "clsx";

// Editorial content card — used in collection detail screens between LookCards
// to interleave context (why now, trend signals, what this avoids).

type EditorialCardProps = {
  /** Eyebrow text — e.g. "Why now", "Trend signal", "What this avoids" */
  label: string;
  /** Main 18px headline */
  mainText: string;
  /** Optional 13px supporting paragraph */
  body?: string;
  /** Optional attribution — e.g. "— WWD" */
  source?: string;
  className?: string;
};

export function EditorialCard({
  label,
  mainText,
  body,
  source,
  className,
}: EditorialCardProps) {
  return (
    <div
      className={clsx(
        "rounded-[18px] py-7 px-[22px] bg-[#f7f5ee]",
        className
      )}
    >
      {/* Eyebrow */}
      <p
        className="font-[family-name:var(--font-inter)] font-medium text-[10px] uppercase mb-3 text-black"
        style={{ letterSpacing: "0.12em" }}
      >
        {label}
      </p>

      {/* Main */}
      <p className="font-[family-name:var(--font-inter)] font-medium text-[18px] leading-[1.4] text-black">
        {mainText}
      </p>

      {/* Body (optional) */}
      {body && (
        <p
          className="font-[family-name:var(--font-inter)] font-normal text-[13px] leading-[1.6] text-[#444]"
          style={{ marginTop: "12px" }}
        >
          {body}
        </p>
      )}

      {/* Source (optional) */}
      {source && (
        <p
          className="font-[family-name:var(--font-inter)] italic text-[11px] text-[#888]"
          style={{ marginTop: "10px" }}
        >
          {source}
        </p>
      )}
    </div>
  );
}
