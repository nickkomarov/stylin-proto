// /explore/collection — editorial magazine-style detail screen.
// Server fetches images, client renders the interleaved layout.

import { pickImageUrls } from "@/lib/randomImages";
import { CollectionPageClient } from "./CollectionPageClient";

export const dynamic = "force-dynamic";

const LOOK_COUNT = 9;

type CollectionPageProps = {
  searchParams: Promise<{ title?: string; tagline?: string }>;
};

export default async function CollectionPage({ searchParams }: CollectionPageProps) {
  const params = await searchParams;
  const title = params.title || "Soft denim mood.";
  const tagline =
    params.tagline ||
    "Denim feels easier now with drape, washed shades, and relaxed shapes.";

  return (
    <CollectionPageClient
      title={title}
      tagline={tagline}
      heroImages={pickImageUrls("images/looks", LOOK_COUNT)}
      itemImages={pickImageUrls("images/items", LOOK_COUNT * 5)}
    />
  );
}
