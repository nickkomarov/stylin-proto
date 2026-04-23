"use client";

import { useRouter } from "next/navigation";
import { clsx } from "clsx";
import { LookCard, LookTile, EditorialCard } from "@/components/ui";
import { BackHeader } from "@/components/app/BackHeader";
import { SAMPLE_LOOKS, buildSampleItems, COLLECTION_LOOK_HOOKS } from "@/lib/sampleLooks";

type Props = {
  title: string;
  tagline: string;
  heroImages: (string | undefined)[];
  itemImages: (string | undefined)[];
};

// Editorial copy for "Soft denim mood." — hardcoded per the brief.
// (Custom collections from /create reuse this same copy in the scaffold.)
const WHY_NOW = {
  label: "Why now",
  mainText: "Denim is shifting from rigid and distressed to soft, draped, and wearable.",
  body: "The fresher angle is making denim feel less like a statement and more like a base layer — fluid fits, lighter washes, polished layering.",
};
const TREND_SIGNAL_1 = {
  label: "Trend signal",
  mainText: "Celebrities are embracing flare jeans and distressed denim in softer ways.",
  source: "— WWD",
};
const TREND_SIGNAL_2 = {
  label: "Trend signal",
  mainText: "Transitional spring outfits that look instantly elegant — soft denim leads.",
  source: "— Who What Wear",
};
const WHAT_THIS_AVOIDS = {
  label: "What this avoids",
  mainText: "Heavy distressing, Y2K references, and anything that reads rigid or costumey.",
  body: "This collection stays clean and current — washed, not destroyed. Denim as a fabric, not a trend.",
};

export function CollectionPageClient({ title, tagline, heroImages, itemImages }: Props) {
  const router = useRouter();
  const lookCount = COLLECTION_LOOK_HOOKS.length;

  function scrollToLook(i: number) {
    const el = document.getElementById(`look-${i}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Helper to render a LookCard with consistent ID + sample copy
  function renderLook(i: number) {
    const look = SAMPLE_LOOKS[i % SAMPLE_LOOKS.length];
    const slotImages = itemImages.slice(i * 5, i * 5 + 5);
    while (slotImages.length < 5) slotImages.push(undefined);

    return (
      <div id={`look-${i}`} key={`look-${i}`} className="mx-4 mb-4 scroll-mt-4">
        <LookCard
          heroImage={heroImages[i]}
          heroBg="#3a3a35"
          hook={look.hook}
          because={look.because}
          wink={look.wink}
          items={buildSampleItems(slotImages)}
        />
      </div>
    );
  }

  return (
    <div className="pb-10">
      {/* ── Back ───────────────────────────────────────────── */}
      <BackHeader />

      {/* ── Header ─────────────────────────────────────────── */}
      <header className="pt-[10px] px-5 pb-6">
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-h1 leading-9 tracking-[-0.28px] text-foreground">
          {title}
        </h1>
        <p className="font-[family-name:var(--font-inter)] text-[14px] leading-[1.55] text-[#444] mt-3">
          {tagline}
        </p>
        <p className="font-[family-name:var(--font-inter)] text-[11px] text-[#888] mt-3">
          <span className="font-medium text-black">9 looks</span> · 4 of your pieces · 3 trend signals
        </p>
      </header>

      {/* ── Look thumbnail strip ───────────────────────────── */}
      {/* pt-2 pb-6 leaves room for shadow-tile without clipping from overflow-x: auto */}
      <div
        className={clsx(
          "flex gap-2.5 px-5 pt-2 pb-6 mb-2 overflow-x-auto",
          "[&::-webkit-scrollbar]:hidden",
          "[scrollbar-width:none]"
        )}
      >
        {COLLECTION_LOOK_HOOKS.map((hook, i) => (
          <LookTile
            key={i}
            width={158}
            imageSrc={heroImages[i]}
            hookText={hook}
            bgColor="#3a3a35"
            onClick={() => scrollToLook(i)}
          />
        ))}
      </div>

      {/* ── Editorial rhythm ───────────────────────────────── */}

      {/* 1. Why now */}
      <div className="mx-4 mb-4">
        <EditorialCard {...WHY_NOW} />
      </div>

      {/* 2. Look #1 */}
      {renderLook(0)}

      {/* 3. Trend signal #1 */}
      <div className="mx-4 mb-4">
        <EditorialCard {...TREND_SIGNAL_1} />
      </div>

      {/* 4. Look #2 */}
      {renderLook(1)}

      {/* 5. Trend signal #2 */}
      <div className="mx-4 mb-4">
        <EditorialCard {...TREND_SIGNAL_2} />
      </div>

      {/* 6. Look #3 */}
      {renderLook(2)}

      {/* 7. What this avoids */}
      <div className="mx-4 mb-4">
        <EditorialCard {...WHAT_THIS_AVOIDS} />
      </div>

      {/* 8. Looks #4 – #9 */}
      {Array.from({ length: lookCount - 3 }).map((_, n) => renderLook(n + 3))}

      {/* ── "Make your own" CTA ────────────────────────────── */}
      <div
        className="mx-4 mt-8 p-[18px] rounded-[18px] bg-[#f7f5ee] flex flex-col items-center gap-3 text-center"
      >
        <p className="font-[family-name:var(--font-inter)] font-medium text-[16px] text-black">
          Want something different?
        </p>
        <button
          type="button"
          onClick={() => router.push("/explore/collection/create")}
          className="rounded-pill bg-primary text-primary-foreground px-[15px] py-[9px] font-[family-name:var(--font-inter)] font-medium text-[12px] cursor-pointer hover:opacity-90"
        >
          Make your own →
        </button>
      </div>
    </div>
  );
}
