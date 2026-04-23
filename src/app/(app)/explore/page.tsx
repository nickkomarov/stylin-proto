// /explore — main Explore tab. Server component: fetches random images,
// hands them to a client component that wires navigation.

import { pickImageUrls } from "@/lib/randomImages";
import { ExplorePageClient } from "./ExplorePageClient";

export const dynamic = "force-dynamic";

export default function ExplorePage() {
  return (
    <ExplorePageClient
      wardrobeImages={pickImageUrls("images/looks", 3)}
      collectionImages={pickImageUrls("images/looks", 3)}
      deepDiveImages={pickImageUrls("images/looks", 3)}
      deepDiveFeaturedImage={pickImageUrls("images/items", 1)[0]}
    />
  );
}
