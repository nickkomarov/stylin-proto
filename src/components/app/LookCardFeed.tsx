"use client";

// Vertical feed of LookCards. Pass image arrays from the parent server component.

import { useState } from "react";
import { LookCard } from "@/components/ui";
import { SAMPLE_LOOKS, buildSampleItems } from "@/lib/sampleLooks";

type LookCardFeedProps = {
  /** One hero image per card */
  heroImages: (string | undefined)[];
  /** Item images, flat array — sliced into groups of 5 per card */
  itemImages: (string | undefined)[];
  /** How many cards to render */
  count?: number;
  className?: string;
};

export function LookCardFeed({
  heroImages,
  itemImages,
  count,
  className,
}: LookCardFeedProps) {
  const n = count ?? Math.min(heroImages.length || 6, SAMPLE_LOOKS.length);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  function toggleFav(i: number) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className={className ?? "flex flex-col gap-6 px-4"}>
      {Array.from({ length: n }).map((_, i) => {
        const look = SAMPLE_LOOKS[i % SAMPLE_LOOKS.length];
        const slotImages = itemImages.slice(i * 5, i * 5 + 5);
        // pad to 5 with undefined so buildSampleItems gets full array
        while (slotImages.length < 5) slotImages.push(undefined);

        return (
          <LookCard
            key={i}
            heroImage={heroImages[i]}
            heroBg="#3a3a35"
            hook={look.hook}
            because={look.because}
            wink={look.wink}
            items={buildSampleItems(slotImages)}
            favorited={favorites.has(i)}
            onFavorite={() => toggleFav(i)}
          />
        );
      })}
    </div>
  );
}
