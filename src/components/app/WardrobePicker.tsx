"use client";

import { Sheet } from "./Sheet";
import { SAMPLE_WARDROBE_NAMES } from "@/lib/sampleLooks";

type WardrobePickerProps = {
  open: boolean;
  onClose: () => void;
  /** Random item images from /images/items/ */
  itemImages: (string | undefined)[];
  onSelect: (item: { name: string; image?: string }) => void;
};

export function WardrobePicker({ open, onClose, itemImages, onSelect }: WardrobePickerProps) {
  const items = SAMPLE_WARDROBE_NAMES.map((name, i) => ({
    name,
    image: itemImages[i],
  }));

  return (
    <Sheet open={open} onClose={onClose} title="Pick from your wardrobe">
      <div className="px-4">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              onSelect(item);
              onClose();
            }}
            className="w-full flex items-center gap-4 py-2 hover:bg-black/[0.02] -mx-2 px-2 rounded-md"
          >
            <div className="size-[74px] rounded-lg overflow-hidden bg-[#f1f3f4] shrink-0">
              {item.image && (
                <img src={item.image} alt={item.name} className="size-full object-cover" />
              )}
            </div>
            <span className="font-[family-name:var(--font-inter)] font-medium text-[16px] leading-5 text-foreground">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </Sheet>
  );
}
