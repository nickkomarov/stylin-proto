// /dress — configurator. Server fetches images for the wardrobe picker;
// client handles all interaction.

import { pickImageUrls } from "@/lib/randomImages";
import { DressConfiguratorClient } from "./DressConfiguratorClient";

export const dynamic = "force-dynamic";

export default function DressPage() {
  return (
    <DressConfiguratorClient
      pickerImages={pickImageUrls("images/items", 10)}
    />
  );
}
