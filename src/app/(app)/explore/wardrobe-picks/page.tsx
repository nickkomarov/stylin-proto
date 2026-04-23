// /explore/wardrobe-picks — full feed of LookCards from "Your wardrobe picks" chapter.

import { pickImageUrls } from "@/lib/randomImages";
import { BackHeader } from "@/components/app/BackHeader";
import { LookCardFeed } from "@/components/app/LookCardFeed";

export const dynamic = "force-dynamic";

const COUNT = 6;

export default function WardrobePicksPage() {
  return (
    <div className="pb-8">
      <BackHeader title="Your wardrobe, remixed" />
      <LookCardFeed
        count={COUNT}
        heroImages={pickImageUrls("images/looks", COUNT)}
        itemImages={pickImageUrls("images/items", COUNT * 5)}
      />
    </div>
  );
}
