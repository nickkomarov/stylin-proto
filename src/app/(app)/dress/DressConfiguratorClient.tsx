"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Chip, Button } from "@/components/ui";
import { WardrobePicker } from "@/components/app/WardrobePicker";

const OCCASIONS = ["Work", "Out", "Errands", "Date", "Gym"] as const;
const MOODS = ["Understated", "Polished", "Expressive"] as const;

type Props = {
  pickerImages: (string | undefined)[];
};

export function DressConfiguratorClient({ pickerImages }: Props) {
  const router = useRouter();
  const [occasion, setOccasion] = useState<string | null>("Work");
  const [mood, setMood] = useState<string | null>("Polished");
  const [piece, setPiece] = useState<{ name: string; image?: string } | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const canSubmit = !!occasion && !!mood;

  function showLooks() {
    if (!canSubmit) return;
    const params = new URLSearchParams({
      occasion: occasion!,
      mood: mood!,
      ...(piece ? { piece: piece.name } : {}),
    });
    router.push(`/dress/results?${params.toString()}`);
  }

  return (
    <div className="px-5 pt-6 pb-10 space-y-7">
      {/* Header */}
      <header>
        <p className="font-[family-name:var(--font-inter)] text-[11px] text-[#888] mb-1">
          Welcome, you're all set
        </p>
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-h1 leading-9 tracking-[-0.28px] text-foreground">
          Let&apos;s dress you for what&apos;s next.
        </h1>
      </header>

      {/* Where are you going? */}
      <section>
        <Eyebrow>Where are you going?</Eyebrow>
        <div className="flex flex-wrap gap-2 mt-3">
          {OCCASIONS.map((o) => (
            <Chip
              key={o}
              label={o}
              selected={occasion === o}
              onClick={() => setOccasion(o)}
            />
          ))}
        </div>
      </section>

      {/* Wardrobe piece slot */}
      <section>
        <Eyebrow>Style around a piece (optional)</Eyebrow>
        <div className="mt-3">
          {piece ? (
            <div className="flex items-center gap-3 bg-[#f5f3ed] rounded-xl p-3">
              <div className="size-[60px] rounded-lg overflow-hidden bg-[#f1f3f4] shrink-0">
                {piece.image && (
                  <img src={piece.image} alt={piece.name} className="size-full object-cover" />
                )}
              </div>
              <span className="flex-1 font-[family-name:var(--font-inter)] font-medium text-[14px] text-black truncate">
                {piece.name}
              </span>
              <button
                type="button"
                onClick={() => setPiece(null)}
                aria-label="Remove piece"
                className="size-7 flex items-center justify-center rounded-full text-foreground/60 hover:bg-black/[0.04]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="w-full rounded-xl border-[1.5px] border-dashed border-black/30 px-4 py-5 text-left font-[family-name:var(--font-inter)] font-medium text-[14px] text-black/70 hover:bg-black/[0.02]"
            >
              + Style a piece from your wardrobe
            </button>
          )}
        </div>
      </section>

      {/* Mood */}
      <section>
        <Eyebrow>Mood</Eyebrow>
        <div className="flex flex-wrap gap-2 mt-3">
          {MOODS.map((m) => (
            <Chip
              key={m}
              label={m}
              selected={mood === m}
              onClick={() => setMood(m)}
            />
          ))}
        </div>
      </section>

      <Button
        variant="filled"
        size="lg"
        fullWidth
        disabled={!canSubmit}
        onClick={showLooks}
      >
        Show me the looks
      </Button>

      <WardrobePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        itemImages={pickerImages}
        onSelect={setPiece}
      />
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
