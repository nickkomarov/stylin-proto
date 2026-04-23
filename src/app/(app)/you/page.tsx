// /you — segmented control with 3 sub-tabs: Wardrobe / Profile / Favorites.
// Server fetches all the random images needed by all 3 tabs up front.

import { pickImageUrls } from "@/lib/randomImages";
import { YouPageClient } from "./YouPageClient";

export const dynamic = "force-dynamic";

const FAVORITE_COUNT = 4;

export default function YouPage() {
  return (
    <YouPageClient
      wardrobeItemImages={pickImageUrls("images/items", 8)}
      favoriteHeroImages={pickImageUrls("images/looks", FAVORITE_COUNT)}
      favoriteItemImages={pickImageUrls("images/items", FAVORITE_COUNT * 5)}
    />
  );
}
