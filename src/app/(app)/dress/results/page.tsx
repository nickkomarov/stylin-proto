// /dress/results — horizontal swipe carousel: 3 LookCards + a terminal card.

import { pickImageUrls } from "@/lib/randomImages";
import { DressResultsClient } from "./DressResultsClient";

export const dynamic = "force-dynamic";

type ResultsPageProps = {
  searchParams: Promise<{ occasion?: string; mood?: string; piece?: string }>;
};

export default async function DressResultsPage({ searchParams }: ResultsPageProps) {
  const { occasion = "Work", mood = "Polished" } = await searchParams;

  return (
    <DressResultsClient
      occasion={occasion}
      mood={mood}
      heroImages={pickImageUrls("images/looks", 3)}
      itemImages={pickImageUrls("images/items", 15)}
    />
  );
}
