import { clsx } from "clsx";
import type { ReactNode } from "react";

// CTA card prompting user action (e.g. "Take a selfie").
// Visual: white container, big rounded corners, soft shadow, icon on the left,
// text + button on the right.

type ActionBannerProps = {
  text: string;
  buttonLabel: string;
  /** Icon shown inside the 82×82 left circle */
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
};

export function ActionBanner({
  text,
  buttonLabel,
  icon,
  onClick,
  className,
}: ActionBannerProps) {
  return (
    <div
      className={clsx(
        "flex items-center gap-4",
        "bg-white rounded-xl",
        "px-4 py-5",
        "shadow-card",
        className
      )}
    >
      {/* 82×82 circular icon container */}
      <div
        className={clsx(
          "shrink-0 size-[82px] rounded-[30px]",
          "bg-[#f1f3f4] flex items-center justify-center",
          "text-foreground/70"
        )}
      >
        {icon}
      </div>

      {/* Text + button column */}
      <div className="flex-1 min-w-0 flex flex-col gap-3">
        <p
          className={clsx(
            "font-[family-name:var(--font-montserrat)] font-semibold",
            "text-[14px] leading-[22px] tracking-[-0.14px] text-black"
          )}
        >
          {text}
        </p>
        <button
          type="button"
          onClick={onClick}
          className={clsx(
            "w-full h-[34px] rounded-sm px-3",
            "bg-primary text-primary-foreground",
            "font-[family-name:var(--font-inter)] font-medium text-[18px] tracking-[-0.5px]",
            "cursor-pointer transition-opacity hover:opacity-90"
          )}
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
