"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { ActionBanner } from "@/components/ui";
import { LookCardFeed } from "@/components/app/LookCardFeed";
import { Sheet } from "@/components/app/Sheet";
import { SAMPLE_WARDROBE_NAMES } from "@/lib/sampleLooks";
import { ProfileSubTab } from "./ProfileSubTab";

type SubTab = "wardrobe" | "profile" | "favorites";

type Props = {
  wardrobeItemImages: (string | undefined)[];
  favoriteHeroImages: (string | undefined)[];
  favoriteItemImages: (string | undefined)[];
};

export function YouPageClient({
  wardrobeItemImages,
  favoriteHeroImages,
  favoriteItemImages,
}: Props) {
  const [tab, setTab] = useState<SubTab>("wardrobe");
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Toggle to false to test wardrobe / favorites empty states
  const hasWardrobe = true;
  const hasFavorites = true;

  return (
    <div className="pb-6">
      {/* Page header */}
      <header className="px-5 pt-6 pb-3">
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-h1 leading-9 tracking-[-0.28px] text-foreground">
          You
        </h1>
      </header>

      {/* Segmented control */}
      <div className="px-5 mb-4">
        <div
          role="tablist"
          aria-label="You sub-sections"
          className="flex p-1 bg-[#f5f3ed] rounded-pill"
        >
          {(["wardrobe", "profile", "favorites"] as SubTab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={clsx(
                "flex-1 py-2 rounded-pill font-[family-name:var(--font-inter)] font-medium text-[13px] capitalize transition-colors",
                tab === t ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.08)]" : "text-black/55"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {tab === "wardrobe" && (
        <WardrobeSubTab
          itemImages={wardrobeItemImages}
          hasItems={hasWardrobe}
          onAddItems={() => setAddModalOpen(true)}
        />
      )}

      {tab === "profile" && <ProfileSubTab />}

      {tab === "favorites" && (
        <FavoritesSubTab
          hasFavorites={hasFavorites}
          heroImages={favoriteHeroImages}
          itemImages={favoriteItemImages}
        />
      )}

      {/* Add items placeholder modal */}
      <Sheet open={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add items">
        <div className="px-5 pt-4">
          <p className="font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[#555]">
            Camera / upload flow coming soon.
          </p>
          <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[#888] mt-3">
            For now, this is a placeholder — the next step would let you snap or
            import photos of garments to build your wardrobe.
          </p>
        </div>
      </Sheet>
    </div>
  );
}

// ── Wardrobe sub-tab ───────────────────────────────────────────────────────────

function WardrobeSubTab({
  itemImages,
  hasItems,
  onAddItems,
}: {
  itemImages: (string | undefined)[];
  hasItems: boolean;
  onAddItems: () => void;
}) {
  if (!hasItems) {
    return (
      <div className="px-5 py-12 text-center">
        <h2 className="font-[family-name:var(--font-inter)] font-medium text-[20px] text-black mb-2">
          Your wardrobe is empty
        </h2>
        <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[#666] max-w-[280px] mx-auto mb-6">
          Add 5+ items to get outfit suggestions from your own clothes.
        </p>
        <button
          type="button"
          onClick={onAddItems}
          className="inline-flex items-center gap-1 rounded-pill bg-primary text-primary-foreground px-5 py-3 font-[family-name:var(--font-inter)] font-medium text-[13px]"
        >
          Add your first item
        </button>
      </div>
    );
  }

  return (
    <div className="px-5">
      <ActionBanner
        text="Add items to your wardrobe for better outfit picks."
        buttonLabel="Add items"
        icon={<CameraGlyph />}
        onClick={onAddItems}
      />

      <div className="mt-6 divide-y divide-black/[0.06]">
        {SAMPLE_WARDROBE_NAMES.slice(0, 8).map((name, i) => (
          <button
            key={name}
            type="button"
            className="w-full flex items-center gap-4 py-3 hover:bg-black/[0.02] -mx-2 px-2 rounded-md text-left"
          >
            <div className="size-[74px] rounded-lg overflow-hidden bg-[#f1f3f4] shrink-0">
              {itemImages[i] && (
                <img src={itemImages[i]} alt={name} className="size-full object-cover" />
              )}
            </div>
            <span className="flex-1 font-[family-name:var(--font-inter)] font-medium text-[16px] leading-5 text-foreground">
              {name}
            </span>
            <ChevronRight />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Favorites sub-tab ──────────────────────────────────────────────────────────

function FavoritesSubTab({
  hasFavorites,
  heroImages,
  itemImages,
}: {
  hasFavorites: boolean;
  heroImages: (string | undefined)[];
  itemImages: (string | undefined)[];
}) {
  if (!hasFavorites) {
    return (
      <div className="px-5 py-12 text-center">
        <div className="mx-auto mb-4 size-12 rounded-full bg-[#f5f3ed] flex items-center justify-center">
          <svg width="20" height="18" viewBox="0 0 16 14" fill="none">
            <path
              d="M11.7 0.5C9.5 0.5 8.6 1.7 8 2.6C7.4 1.7 6.5 0.5 4.3 0.5C2.2 0.5 0.5 2.4 0.5 4.7C0.5 7.7 7.5 12.5 8 13.5C8.5 12.5 15.5 7.7 15.5 4.7C15.5 2.4 13.8 0.5 11.7 0.5Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
        <h2 className="font-[family-name:var(--font-inter)] font-medium text-[20px] text-black mb-2">
          No saved looks yet
        </h2>
        <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[#666] max-w-[280px] mx-auto">
          Tap the heart on any outfit to save it here.
        </p>
      </div>
    );
  }

  return <LookCardFeed count={4} heroImages={heroImages} itemImages={itemImages} />;
}

// ── Glyphs ─────────────────────────────────────────────────────────────────────

function CameraGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-black/30">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
