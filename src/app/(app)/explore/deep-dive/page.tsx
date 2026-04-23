// /explore/deep-dive — wardrobe item hero + LookCard feed featuring that item.

import { pickImageUrls } from "@/lib/randomImages";
import { DeepDiveClient } from "./DeepDiveClient";

export const dynamic = "force-dynamic";

const COUNT = 6;

export default function DeepDivePage() {
  return (
    <DeepDiveClient
      heroImages={pickImageUrls("images/looks", COUNT)}
      itemImages={pickImageUrls("images/items", COUNT * 5)}
      pickerImages={pickImageUrls("images/items", 10)}
      featuredImage={pickImageUrls("images/items", 1)[0]}
    />
  );
}
