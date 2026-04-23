"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LookCard, Button } from "@/components/ui";
import { SAMPLE_LOOKS, buildSampleItems } from "@/lib/sampleLooks";
import { BackHeader } from "@/components/app/BackHeader";

type Props = {
  occasion: string;
  mood: string;
  heroImages: (string | undefined)[];
  itemImages: (string | undefined)[];
};

// Hardcoded headline variants per (occasion + mood) combo
function headlineFor(occasion: string, mood: string): string {
  const key = `${occasion.toLowerCase()}+${mood.toLowerCase()}`;
  switch (key) {
    case "work+polished":      return "Work looks that do the talking.";
    case "work+expressive":    return "Work looks that turn heads.";
    case "work+understated":   return "Quiet confidence for Monday.";
    case "date+expressive":    return "Tonight is not the night to play safe.";
    case "errands+understated":return "Effortless, even at 9am Saturday.";
    default:                   return "Styled for you.";
  }
}

export function DressResultsClient({ occasion, mood, heroImages, itemImages }: Props) {
  const router = useRouter();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const headline = headlineFor(occasion, mood);
  const totalSlides = 4; // 3 looks + 1 terminal

  function scrollToSlide(i: number) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    setActiveSlide(i);
  }

  function handleScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== activeSlide) setActiveSlide(i);
  }

  function toggleFav(i: number) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="flex flex-col h-full">
      <BackHeader />

      {/* Header */}
      <header className="px-5 pb-3 shrink-0">
        <p
          className="font-[family-name:var(--font-inter)] font-medium text-[10px] uppercase text-[#888] mb-1"
          style={{ letterSpacing: "0.12em" }}
        >
          For {occasion.toLowerCase()} · {mood.toLowerCase()}
        </p>
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-h1 leading-9 tracking-[-0.28px] text-foreground">
          {headline}
        </h1>
      </header>

      {/* Horizontal swipe carousel */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
      >
        {[0, 1, 2].map((i) => {
          const look = SAMPLE_LOOKS[i % SAMPLE_LOOKS.length];
          const slotImages = itemImages.slice(i * 5, i * 5 + 5);
          while (slotImages.length < 5) slotImages.push(undefined);

          return (
            <div key={i} className="snap-center shrink-0 w-full px-4 pb-2 overflow-y-auto">
              <LookCard
                heroImage={heroImages[i]}
                heroBg="#3a3a35"
                hook={look.hook}
                because={look.because}
                wink={look.wink}
                items={buildSampleItems(slotImages)}
                favorited={favorites.has(i)}
                onFavorite={() => toggleFav(i)}
              />
            </div>
          );
        })}

        {/* Slide 4: terminal */}
        <div className="snap-center shrink-0 w-full px-6 flex flex-col items-center justify-center text-center">
          <h2 className="font-[family-name:var(--font-inter)] font-medium text-[28px] leading-[1.1] text-black mb-3">
            That&apos;s your three.
          </h2>
          <p className="font-[family-name:var(--font-inter)] text-[14px] text-[#666] mb-8 max-w-[260px]">
            Want more like these, or change the brief?
          </p>
          <div className="w-full max-w-[260px] space-y-3">
            <Button
              variant="filled"
              size="lg"
              fullWidth
              onClick={() => {
                // reload with fresh random images
                router.refresh();
                scrollToSlide(0);
              }}
            >
              More like these
            </Button>
            <button
              type="button"
              onClick={() => router.push("/dress")}
              className="block w-full font-[family-name:var(--font-inter)] font-medium text-[13px] text-black underline underline-offset-2"
            >
              Change the brief
            </button>
          </div>
        </div>
      </div>

      {/* Pagination dots + prev/next */}
      <div className="px-5 py-3 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => scrollToSlide(Math.max(0, activeSlide - 1))}
          disabled={activeSlide === 0}
          aria-label="Previous"
          className="size-9 flex items-center justify-center rounded-pill text-foreground disabled:opacity-30 hover:bg-black/[0.04]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === activeSlide ? "w-5 bg-black" : "w-1.5 bg-black/25"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSlide(Math.min(totalSlides - 1, activeSlide + 1))}
          disabled={activeSlide === totalSlides - 1}
          aria-label="Next"
          className="size-9 flex items-center justify-center rounded-pill text-foreground disabled:opacity-30 hover:bg-black/[0.04]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
