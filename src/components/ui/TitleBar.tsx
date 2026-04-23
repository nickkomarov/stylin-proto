import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type TitleBarProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  onClose?: () => void;
  onBack?: () => void;
};

// Close icon — × from Figma (I2940:18550;8:12462)
function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Back chevron for screens that navigate back instead of close
function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TitleBar({
  title,
  onClose,
  onBack,
  className,
  ...props
}: TitleBarProps) {
  return (
    <div
      className={clsx(
        "relative flex items-center justify-center",
        "h-[59px] px-4 bg-background",
        className
      )}
      {...props}
    >
      {/* Left action */}
      {(onClose || onBack) && (
        <button
          onClick={onClose ?? onBack}
          aria-label={onClose ? "Close" : "Back"}
          className="absolute left-4 flex items-center justify-center size-10 -ml-2 text-foreground"
        >
          {onClose ? <CloseIcon /> : <BackIcon />}
        </button>
      )}

      {/* Title — Inter SemiBold, h3 size (nav bar title is smaller than page H1) */}
      <span
        className={clsx(
          "font-[family-name:var(--font-inter)] font-semibold",
          "text-h3 leading-6 tracking-[-0.18px]",
          "text-foreground text-center"
        )}
      >
        {title}
      </span>
    </div>
  );
}
