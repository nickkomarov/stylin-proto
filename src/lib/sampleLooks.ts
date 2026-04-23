// Hardcoded sample copy for LookCards. Cycle through this list for feeds.

import type { LookItem } from "@/components/ui";

export type SampleLook = {
  hook: string;
  because: string;
  wink: string;
};

export const SAMPLE_LOOKS: SampleLook[] = [
  {
    hook: `Soft denim meets a structured blazer — your "boardroom but make it Tuesday" look.`,
    because: "Wide leg balances your frame, and the drape means zero fuss when you sit down.",
    wink: "Push the sleeves up. Thank me later.",
  },
  {
    hook: "Long coat, slim base — the cleanest silhouette you'll wear all season.",
    because: "The proportions stretch you out and the monochrome keeps it sharp without trying.",
    wink: "Try it with a tee underneath, not a knit.",
  },
  {
    hook: "Cream-on-cream with one quiet accent. Softer than it sounds.",
    because: "Tonal layering works because your skin reads warm — neutrals never wash you out.",
    wink: "A hint of brass jewelry pulls the whole thing together.",
  },
  {
    hook: "The slouchy trouser, finally tamed by a tucked tank.",
    because: "You wanted easy without sloppy. The tuck does the heavy lifting.",
    wink: "Loafers, not sneakers, for this one.",
  },
  {
    hook: "Button-down, leather belt, denim — a uniform you'll keep returning to.",
    because: "It's three pieces you already trust, in a fresh combination you haven't tried.",
    wink: "Roll the sleeves twice. Once is too neat, three is too much.",
  },
  {
    hook: "All-black evening, but warmed up with a soft knit instead of silk.",
    because: "Texture beats shine after sundown — keeps you sharp without trying too hard.",
    wink: "Skip the necklace. Earrings only.",
  },
  {
    hook: "The Tuesday-to-cocktails outfit. One swap and you're out the door.",
    because: "A pleated skirt + tucked tee is the most flexible pairing in your closet.",
    wink: "Switch flats for heels — that's the whole transition.",
  },
  {
    hook: "Trench, cream knit, clean denim. A weekend in three pieces.",
    because: "The lighter palette keeps it Saturday — the trench keeps it composed.",
    wink: "Belt the trench, don't tie it. Big difference.",
  },
  {
    hook: "Wide trouser, fine knit, structured bag — minimal effort, maximum read.",
    because: "Polished pieces in soft fabrics — looks deliberate, feels like nothing.",
    wink: "If the bag is structured, everything else can be soft.",
  },
];

// Sample item slots for a LookCard's 5-item shop row.
// Pass 5 image URLs (some can be undefined) to build the array.
export function buildSampleItems(images: (string | undefined)[]): LookItem[] {
  const slots: LookItem[] = [
    { variant: "rec",       brand: "COS",   name: "Wide-leg trouser", price: "€89", bgColor: "#4a4a46" },
    { variant: "your-item",                 name: "Black blazer",                   bgColor: "#1f1f1d" },
    { variant: "rec",       brand: "Zara",  name: "Leather loafer",   price: "€59", bgColor: "#15150f" },
    { variant: "your-item",                 name: "White shirt",                    bgColor: "#f5f3ed" },
    { variant: "rec",       brand: "H&M",   name: "Cream knit",       price: "€39", bgColor: "#e8dcb8" },
  ];
  return slots.map((slot, i) => ({ ...slot, image: images[i] }));
}

// Short pre-written descriptions for common wardrobe items — used by the
// deep-dive chapter banner on /explore. Keep these generic and evergreen.
export const ITEM_DESCRIPTIONS: Record<string, string> = {
  "Trench Coat":        "Versatile across seasons — dress it up or down.",
  "Denim Jacket":       "The hardest-working layer in any wardrobe.",
  "White Cotton Shirt": "Goes with everything. Literally everything.",
  "Black Blazer":       "Structure without stiffness. Office to evening.",
  "Cream Knit":         "Soft base layer that makes everything else pop.",
  "Wide-leg Trouser":   "Comfort meets silhouette. Works sitting or standing.",
  "Midi Skirt":         "The length that flatters every frame.",
  "Ribbed Tank Top":    "The simplest piece, the most versatile.",
};

export function getItemDescription(name: string): string {
  return ITEM_DESCRIPTIONS[name] ?? "A wardrobe staple, ready for anything.";
}

// Short outfit names for the "Soft denim mood" collection — one per look.
// Used as the hook overlay on the LookTile thumbnail strip.
export const COLLECTION_LOOK_HOOKS = [
  "Wide-leg, easy week",
  "Back to denim",
  "Loose blazer",
  "Cropped + softened",
  "Long line denim",
  "Trousers, not jeans",
  "Cream over indigo",
  "Dad jeans, redone",
  "Drape-front weekend",
] as const;

// Hardcoded wardrobe item names (paired with random images)
export const SAMPLE_WARDROBE_NAMES = [
  "Ribbed Tank Top",
  "Denim Jacket",
  "Black Blazer",
  "White Cotton Shirt",
  "Cream Knit",
  "Wide-leg Trouser",
  "Midi Skirt",
  "Ankle Boot",
  "Leather Belt",
  "Trench Coat",
] as const;
