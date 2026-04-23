"use client";

import { useRouter } from "next/navigation";
import { ChapterCard } from "@/components/ui";
import type { ChapterThumb } from "@/components/ui";
import { getItemDescription } from "@/lib/sampleLooks";

type Props = {
  wardrobeImages: (string | undefined)[];
  collectionImages: (string | undefined)[];
  deepDiveImages: (string | undefined)[];
  deepDiveFeaturedImage: string | undefined;
};

const DEEP_DIVE_ITEM_NAME = "Trench Coat";

export function ExplorePageClient({
  wardrobeImages,
  collectionImages,
  deepDiveImages,
  deepDiveFeaturedImage,
}: Props) {
  const router = useRouter();
  const hasWardrobeItems = true;

  // "Your Wednesday edit" — day name from today's date
  const dayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const subtitle = `Your ${dayName} edit`;

  const wardrobeThumbs: ChapterThumb[] = [
    { hook: "Tuesday composure", bgColor: "#3a3a35", image: wardrobeImages[0] },
    { hook: "Sleeves up energy", bgColor: "#2c2c2c", image: wardrobeImages[1] },
    { hook: "Soft tailoring",    bgColor: "#6a5b46", image: wardrobeImages[2] },
  ];
  const collectionThumbs: ChapterThumb[] = [
    { hook: "Wide-leg, easy week", bgColor: "#4a4a4a", image: collectionImages[0] },
    { hook: "Back to denim",       bgColor: "#3d3d3d", image: collectionImages[1] },
    { hook: "Loose blazer",        bgColor: "#5e5447", image: collectionImages[2] },
  ];
  const deepDiveThumbs: ChapterThumb[] = [
    { hook: "Belt it, mean it",        bgColor: "#9c8f72", image: deepDiveImages[0] },
    { hook: "Trench + tee + denim",    bgColor: "#7e7460", image: deepDiveImages[1] },
    { hook: "Buttoned all the way",    bgColor: "#6e6450", image: deepDiveImages[2] },
  ];

  return (
    <div>
      {/* Page header */}
      <header className="px-5 pt-6 pb-4">
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-h1 leading-9 tracking-[-0.28px] text-foreground">
          Explore
        </h1>
        <p className="font-[family-name:var(--font-inter)] text-[11px] text-[#888] mt-1">
          {subtitle}
        </p>
      </header>

      <div className="divide-y divide-black/[0.08]">
        {/* Section 1 — Always you */}
        {hasWardrobeItems ? (
          <ChapterCard
            eyebrowLabel="Always you"
            title="Your wardrobe, remixed."
            whyYou="12 pieces, 9 fresh combinations you haven't tried yet — mostly a layering week."
            thumbs={wardrobeThumbs}
            ctaTile={{ count: 9, onClick: () => router.push("/explore/wardrobe-picks") }}
            meta={
              <>
                <span className="font-medium text-black">9 looks</span> · 9 of your pieces
              </>
            }
            primaryLabel="View more"
            onPrimary={() => router.push("/explore/wardrobe-picks")}
          />
        ) : (
          <EmptyChapter
            eyebrowLabel="Always you"
            title="Your wardrobe, remixed."
            nudge="Add wardrobe items to unlock outfit combinations made from what you already own."
            buttonLabel="Add items"
            onButton={() => router.push("/you")}
          />
        )}

        {/* Section 2 — Collection */}
        <ChapterCard
          eyebrowLabel="On your radar"
          title="Soft denim mood."
          whyYou="Denim's getting gentler — washed, draped, flared. Very you. 4 pieces in your wardrobe already fit the mood."
          thumbs={collectionThumbs}
          ctaTile={{ count: 9, onClick: () => router.push("/explore/collection") }}
          meta={
            <>
              <span className="font-medium text-black">9 looks</span> · 4 of your pieces · 3 trend signals
            </>
          }
          primaryLabel="Explore collection"
          secondaryLabel="Make your own"
          onPrimary={() => router.push("/explore/collection")}
          onSecondary={() => router.push("/explore/collection/create")}
        />

        {/* Section 3 — Deep dive */}
        {hasWardrobeItems ? (
          <ChapterCard
            eyebrowLabel="The deep dive"
            title={`Your ${DEEP_DIVE_ITEM_NAME.toLowerCase()}, five ways.`}
            whyYou={
              <DeepDiveBanner
                name={DEEP_DIVE_ITEM_NAME}
                description={getItemDescription(DEEP_DIVE_ITEM_NAME)}
                image={deepDiveFeaturedImage}
              />
            }
            thumbs={deepDiveThumbs}
            ctaTile={{ count: 5, onClick: () => router.push("/explore/deep-dive") }}
            meta={
              <>
                <span className="font-medium text-black">5 looks</span> · 4 of your pieces
              </>
            }
            primaryLabel="View more"
            onPrimary={() => router.push("/explore/deep-dive")}
          />
        ) : (
          <EmptyChapter
            eyebrowLabel="The deep dive"
            title="Style one wardrobe item, five ways."
            nudge="Add a wardrobe item and we'll show you five ways to style it."
            buttonLabel="Add items"
            onButton={() => router.push("/you")}
          />
        )}
      </div>
    </div>
  );
}

// ── Deep-dive banner — replaces the why-you text for chapter 3 ───────────────

function DeepDiveBanner({
  name,
  description,
  image,
}: {
  name: string;
  description: string;
  image?: string;
}) {
  return (
    <div
      className="flex items-center gap-3 p-3 rounded-[14px]"
      style={{ background: "#f7f5ee" }}
    >
      <div className="size-16 rounded-xl overflow-hidden bg-[#f1f3f4] shrink-0">
        {image && (
          <img src={image} alt={name} className="size-full object-cover" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-[family-name:var(--font-inter)] font-medium text-[14px] text-black mb-0.5">
          {name}
        </p>
        <p className="font-[family-name:var(--font-inter)] font-normal text-[12px] leading-[1.4] text-[#666]">
          {description}
        </p>
      </div>
    </div>
  );
}

// ── Empty-state nudge card ─────────────────────────────────────────────────────

function EmptyChapter({
  eyebrowLabel,
  title,
  nudge,
  buttonLabel,
  onButton,
}: {
  eyebrowLabel: string;
  title: string;
  nudge: string;
  buttonLabel: string;
  onButton: () => void;
}) {
  return (
    <div className="px-5 py-7">
      <p
        className="font-[family-name:var(--font-inter)] font-medium text-[10px] uppercase mb-3 text-black"
        style={{ letterSpacing: "0.12em" }}
      >
        {eyebrowLabel}
      </p>
      <h3 className="font-[family-name:var(--font-inter)] font-medium text-[24px] leading-[1.1] text-black mb-3">
        {title}
      </h3>
      <div className="bg-[#f5f3ed] rounded-2xl p-5 mt-2">
        <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[#444] mb-4">
          {nudge}
        </p>
        <button
          type="button"
          onClick={onButton}
          className="rounded-pill bg-primary text-primary-foreground px-[15px] py-[9px] font-[family-name:var(--font-inter)] font-medium text-[12px] cursor-pointer hover:opacity-90"
        >
          {buttonLabel} →
        </button>
      </div>
    </div>
  );
}
