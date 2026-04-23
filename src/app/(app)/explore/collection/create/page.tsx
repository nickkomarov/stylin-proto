"use client";

// /explore/collection/create — collection configurator.
// Pick a vibe + a twist, then generate. Routes to /explore/collection?title=...

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BackHeader } from "@/components/app/BackHeader";
import { Chip, Button } from "@/components/ui";

const VIBES = ["90s", "Soft", "Sharp", "Romantic", "Streetwear", "Minimalist"] as const;
const TWISTS = ["+ denim", "+ leather", "+ knitwear", "+ your blazer", "+ under €50"] as const;

export default function CreateCollectionPage() {
  const router = useRouter();
  const [vibe, setVibe] = useState<string | null>(null);
  const [twist, setTwist] = useState<string | null>(null);

  const canSubmit = !!vibe && !!twist;

  function generate() {
    if (!canSubmit) return;
    const title = `${vibe} ${twist}`;
    const tagline = `A ${vibe!.toLowerCase()} take, with ${twist!.replace("+ ", "").toLowerCase()} woven through.`;
    const params = new URLSearchParams({ title, tagline });
    router.push(`/explore/collection?${params.toString()}`);
  }

  return (
    <div className="pb-10">
      <BackHeader title="Make a collection" />

      <div className="px-5 pt-4 space-y-8">
        {/* Step 1 — Pick a vibe */}
        <section>
          <Eyebrow>Step 1 — Pick a vibe</Eyebrow>
          <div className="flex flex-wrap gap-2 mt-3">
            {VIBES.map((v) => (
              <Chip
                key={v}
                label={v}
                selected={vibe === v}
                onClick={() => setVibe(v === vibe ? null : v)}
              />
            ))}
          </div>
        </section>

        {/* Step 2 — Add a twist */}
        <section>
          <Eyebrow>Step 2 — Add a twist</Eyebrow>
          <div className="flex flex-wrap gap-2 mt-3">
            {TWISTS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={twist === t}
                onClick={() => setTwist(t === twist ? null : t)}
              />
            ))}
          </div>
        </section>

        <Button
          variant="filled"
          size="lg"
          fullWidth
          disabled={!canSubmit}
          onClick={generate}
        >
          Generate collection
        </Button>
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-[family-name:var(--font-inter)] font-medium text-[10px] uppercase text-[#888]"
      style={{ letterSpacing: "0.12em" }}
    >
      {children}
    </p>
  );
}
