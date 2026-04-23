"use client";

import { clsx } from "clsx";
import { useState, type ReactNode } from "react";

// Configurable bottom tab bar.
// Pass a `tabs` array with id/label/optional custom icon.
// When no icon is provided, a simple circle is rendered:
//   filled black (active), stroke #bbb (inactive) — matching the Explore/Dress/You spec.

export type TabConfig = {
  id: string;
  label: string;
  /** Optional custom icon. Receives `active` so it can change appearance. */
  icon?: (props: { active: boolean }) => ReactNode;
};

type TabBarProps = {
  tabs: TabConfig[];
  activeTabId?: string;
  onChange?: (id: string) => void;
  className?: string;
};

export function TabBar({ tabs, activeTabId, onChange, className }: TabBarProps) {
  const [localTab, setLocalTab] = useState<string>(tabs[0]?.id ?? "");
  const current = activeTabId ?? localTab;

  function handleChange(id: string) {
    setLocalTab(id);
    onChange?.(id);
  }

  return (
    <nav
      role="tablist"
      aria-label="Main navigation"
      className={clsx(
        "flex items-stretch bg-white",
        "border-t border-black/[0.08]",
        "pt-3.5 pb-[22px] px-5",
        className
      )}
    >
      {tabs.map(({ id, label, icon }) => {
        const isActive = current === id;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={isActive}
            onClick={() => handleChange(id)}
            className={clsx(
              "flex-1 flex flex-col items-center justify-center gap-1",
              "font-[family-name:var(--font-inter)] font-medium text-[13px]",
              "transition-colors cursor-pointer",
              isActive ? "text-black" : "text-[#bbb]"
            )}
          >
            <div className="size-6 flex items-center justify-center">
              {icon
                ? icon({ active: isActive })
                : <DefaultCircleIcon active={isActive} />}
            </div>
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// Default placeholder icon — simple circle.
function DefaultCircleIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill={active ? "#000" : "none"}
        stroke={active ? "#000" : "#bbb"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

// Convenience preset — the Explore / Dress / You bottom nav from the spec.
export const EXPLORE_DRESS_YOU_TABS: TabConfig[] = [
  { id: "explore", label: "Explore" },
  { id: "dress",   label: "Dress"   },
  { id: "you",     label: "You"     },
];

// Convenience preset — the original Stylin / Wardrobe / Loved nav with SVG icons.
export const STYLIN_TABS: TabConfig[] = [
  {
    id: "stylin",
    label: "Stylin",
    icon: ({ active }) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2l2.09 6.26L20 10l-5.91 1.74L12 18l-2.09-6.26L4 10l5.91-1.74L12 2z"
          fill={active ? "#000" : "none"}
          stroke={active ? "#000" : "#bbb"}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    icon: ({ active }) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4a2 2 0 0 1 2 2c0 .93-.63 1.71-1.5 1.93V9l7.5 5H3L10.5 9V7.93A2 2 0 0 1 12 4z"
          stroke={active ? "#000" : "#bbb"}
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill={active ? "#000" : "none"}
          fillOpacity={active ? 0.15 : 0}
        />
        <path d="M3 14h18" stroke={active ? "#000" : "#bbb"} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "loved",
    label: "Loved",
    icon: ({ active }) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          fill={active ? "#000" : "none"}
          stroke={active ? "#000" : "#bbb"}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
