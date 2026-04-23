"use client";

// Phone-shell layout — wraps every route under (app)/.
// 390×844 iPhone-shaped frame, centered on desktop, warm-gray bg behind.
// Status bar fixed at top, content scrolls in the middle, TabBar fixed at bottom.

import { usePathname, useRouter } from "next/navigation";
import { TabBar, EXPLORE_DRESS_YOU_TABS } from "@/components/ui";

export default function AppShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const activeTab =
    pathname.startsWith("/dress") ? "dress" :
    pathname.startsWith("/you")   ? "you"   :
    "explore";

  return (
    <div className="fixed inset-0 bg-[#f5f3ed] flex items-center justify-center overflow-hidden">
      <div
        className="relative w-[390px] h-[844px] bg-white rounded-[40px] overflow-hidden"
        style={{
          boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
          border: "0.5px solid rgba(0,0,0,0.18)",
        }}
      >
        {/* Status bar */}
        <StatusBar />

        {/* Scrollable content area — between status bar and tab bar */}
        <div className="absolute inset-x-0 top-11 bottom-[88px] overflow-y-auto bg-white">
          {children}
        </div>

        {/* Bottom: tab bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white">
          <TabBar
            tabs={EXPLORE_DRESS_YOU_TABS}
            activeTabId={activeTab}
            onChange={(id) => router.push(`/${id}`)}
          />
        </div>

        {/* iOS home indicator */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            bottom: "8px",
            width: "134px",
            height: "5px",
            background: "#000",
            opacity: 0.2,
            borderRadius: "3px",
          }}
        />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute top-0 left-0 right-0 h-11 bg-white z-10 flex items-center justify-between px-7">
      <span className="font-[family-name:var(--font-inter)] font-semibold text-[15px] text-black">
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        {/* Signal */}
        <SignalGlyph />
        {/* Wifi */}
        <WifiGlyph />
        {/* Battery */}
        <BatteryGlyph />
      </div>
    </div>
  );
}

function SignalGlyph() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" fill="none" aria-hidden="true">
      <rect x="0"  y="7" width="3" height="4"  rx="0.5" fill="#000" />
      <rect x="4"  y="5" width="3" height="6"  rx="0.5" fill="#000" />
      <rect x="8"  y="3" width="3" height="8"  rx="0.5" fill="#000" />
      <rect x="12" y="0" width="3" height="11" rx="0.5" fill="#000" />
    </svg>
  );
}
function WifiGlyph() {
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true">
      <path d="M8 9.5l1.5-1.5c-.83-.83-2.17-.83-3 0L8 9.5z" fill="#000" />
      <path d="M5 6.5c1.66-1.66 4.34-1.66 6 0" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M2.5 4c3.04-3.04 7.96-3.04 11 0" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function BatteryGlyph() {
  return (
    <svg width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="#000" opacity="0.4" />
      <rect x="2"   y="2"   width="18" height="8"  rx="1.5" fill="#000" />
      <rect x="23"  y="4"   width="2"  height="4"  rx="0.5" fill="#000" opacity="0.4" />
    </svg>
  );
}
