"use client";

import { useRouter } from "next/navigation";
import { clsx } from "clsx";

type BackHeaderProps = {
  title?: string;
  /** Optional fallback href if back history isn't available */
  fallbackHref?: string;
  className?: string;
};

export function BackHeader({ title, fallbackHref = "/explore", className }: BackHeaderProps) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.push(fallbackHref);
  }

  return (
    <div
      className={clsx(
        "relative flex items-center justify-center px-4 py-3",
        className
      )}
    >
      <button
        type="button"
        onClick={goBack}
        aria-label="Back"
        className="absolute left-3 size-9 flex items-center justify-center rounded-pill text-foreground hover:bg-black/[0.04]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 18l-6-6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {title && (
        <span className="font-[family-name:var(--font-inter)] font-semibold text-[15px] text-foreground">
          {title}
        </span>
      )}
    </div>
  );
}
