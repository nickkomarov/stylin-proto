"use client";

import { clsx } from "clsx";
import { useEffect, type ReactNode } from "react";

// Bottom sheet overlay — slides up from the bottom of the phone shell.
// Closes on backdrop tap or close button.

type SheetProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Sheet({ open, onClose, title, children, className }: SheetProps) {
  // Prevent background scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sheet"
        className="absolute inset-0 bg-black/40 cursor-default"
      />
      {/* Sheet panel */}
      <div
        className={clsx(
          "absolute bottom-0 left-0 right-0 max-h-[85%]",
          "bg-white rounded-t-[28px] flex flex-col",
          "shadow-[0_-12px_40px_rgba(0,0,0,0.15)]",
          "animate-[slide-up_220ms_ease-out]",
          className
        )}
      >
        {/* Drag handle */}
        <div className="pt-2 flex justify-center shrink-0">
          <div className="w-9 h-1 rounded-full bg-black/15" />
        </div>

        {/* Title bar */}
        {title && (
          <div className="px-5 pt-4 pb-3 flex items-center justify-between shrink-0">
            <h2 className="font-[family-name:var(--font-inter)] font-semibold text-[16px] text-black">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="size-8 flex items-center justify-center rounded-full hover:bg-black/[0.04]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-6">{children}</div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
