// Server component — picks random images from /public/images/{looks,items}
// on every request, then hands them to the client styleguide for rendering.

import { pickImageUrls } from "@/lib/randomImages";
import { StyleguideClient } from "./StyleguideClient";

// Re-shuffle on every page load (no caching)
export const dynamic = "force-dynamic";

export default function StyleguidePage() {
  return (
    <StyleguideClient
      heroImage={pickImageUrls("images/looks", 1)[0]}
      lookItemImages={pickImageUrls("images/items", 5)}
      chapterAlwaysYouImages={pickImageUrls("images/looks", 5)}
      chapterRadarImages={pickImageUrls("images/looks", 4)}
      // Trench has 4 normal thumbs + 1 dashed "needs one thing" (no image)
      chapterTrenchImages={pickImageUrls("images/looks", 4)}
      standaloneItemImages={pickImageUrls("images/items", 2)}
    />
  );
}
