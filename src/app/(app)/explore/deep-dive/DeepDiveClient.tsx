"use client";

import { useState } from "react";
import { BackHeader } from "@/components/app/BackHeader";
import { LookCardFeed } from "@/components/app/LookCardFeed";
import { WardrobePicker } from "@/components/app/WardrobePicker";

type Props = {
  heroImages: (string | undefined)[];
  itemImages: (string | undefined)[];
  pickerImages: (string | undefined)[];
  featuredImage: string | undefined;
};

const DEFAULT_FEATURED = { name: "Trench Coat" };

export function DeepDiveClient({ heroImages, itemImages, pickerImages, featuredImage }: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [featured, setFeatured] = useState<{ name: string; image?: string }>({
    name: DEFAULT_FEATURED.name,
    image: featuredImage,
  });

  return (
    <div className="pb-8">
      <BackHeader title="The deep dive" />

      {/* Wardrobe item hero block */}
      <section className="px-5 pt-2 pb-5">
        <p className="font-[family-name:var(--font-inter)] font-medium text-[10px] uppercase text-[#888] mb-3" style={{ letterSpacing: "0.12em" }}>
          Styling around
        </p>
        <div className="flex items-center gap-4 bg-[#f5f3ed] rounded-2xl p-4">
          <div className="size-[88px] rounded-xl overflow-hidden bg-[#f1f3f4] shrink-0">
            {featured.image && (
              <img src={featured.image} alt={featured.name} className="size-full object-cover" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-[family-name:var(--font-inter)] text-[11px] text-[#888] mb-1">
              From your wardrobe
            </p>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-[18px] text-black truncate">
              {featured.name}
            </p>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="mt-2 inline-flex items-center gap-1 font-[family-name:var(--font-inter)] font-medium text-[12px] text-black border-b-[0.5px] border-black"
            >
              Change item
            </button>
          </div>
        </div>
        <p className="font-[family-name:var(--font-inter)] text-[13px] leading-[1.55] text-[#444] mt-4">
          Five ways to wear it — drawn from what you already own.
        </p>
      </section>

      {/* Feed */}
      <LookCardFeed count={5} heroImages={heroImages} itemImages={itemImages} />

      <WardrobePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        itemImages={pickerImages}
        onSelect={(item) => setFeatured(item)}
      />
    </div>
  );
}
