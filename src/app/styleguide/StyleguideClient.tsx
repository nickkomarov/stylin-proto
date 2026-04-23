"use client";

import { useState } from "react";
import { colors, typeScale, borderRadius, shadows, spacing } from "@/styles/tokens";
import {
  Button,
  Card,
  Selector,
  Chip,
  TitleBar,
  TabBar,
  EXPLORE_DRESS_YOU_TABS,
  STYLIN_TABS,
  Input,
  ProductRow,
  BodyShapeCard,
  StyleCard,
  Icon,
  ICON_VARIANTS,
  IconButton,
  ICON_BUTTON_VARIANTS,
  ItemRec,
  ActionBanner,
  LookCard,
  ChapterCard,
  LookTile,
  EditorialCard,
} from "@/components/ui";
import type { BodyShape, IconVariant, IconButtonVariant, LookItem, ChapterThumb } from "@/components/ui";
import { clsx } from "clsx";

// ── Helpers ────────────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2
        className={clsx(
          "font-[family-name:var(--font-montserrat)] font-semibold",
          "text-h2 leading-7 tracking-[-0.22px] text-foreground",
          "mb-6 pb-3 border-b border-muted"
        )}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="font-[family-name:var(--font-inter)] font-semibold text-caption tracking-[0.15px] text-foreground/50 uppercase mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

// ── Props ──────────────────────────────────────────────────────────────────────

type StyleguideClientProps = {
  heroImage?: string;
  lookItemImages: (string | undefined)[];
  chapterAlwaysYouImages: (string | undefined)[];
  chapterRadarImages: (string | undefined)[];
  chapterTrenchImages: (string | undefined)[];
  standaloneItemImages: (string | undefined)[];
};

// ── Page ───────────────────────────────────────────────────────────────────────

export function StyleguideClient({
  heroImage,
  lookItemImages,
  chapterAlwaysYouImages,
  chapterRadarImages,
  chapterTrenchImages,
  standaloneItemImages,
}: StyleguideClientProps) {
  const [selectedBody, setSelectedBody] = useState<BodyShape>("Hourglass");
  const [selectorA, setSelectorA] = useState(false);
  const [selectorB, setSelectorB] = useState(true);
  const [chip1, setChip1] = useState(true);
  const [chip2, setChip2] = useState(false);
  const [chip3, setChip3] = useState(false);
  const [hearted, setHearted] = useState(false);

  // Sample look-card items (5 — for horizontal scroll demo).
  // bgColor stays as fallback when items folder is empty.
  const sampleLookItems: LookItem[] = [
    { variant: "rec",       brand: "COS",  name: "Wide-leg trouser", price: "€89", bgColor: "#4a4a46", image: lookItemImages[0] },
    { variant: "your-item",                name: "Black blazer",                   bgColor: "#1f1f1d", image: lookItemImages[1] },
    { variant: "rec",       brand: "Zara", name: "Leather loafer",   price: "€59", bgColor: "#15150f", image: lookItemImages[2] },
    { variant: "your-item",                name: "White shirt",                    bgColor: "#f5f3ed", image: lookItemImages[3] },
    { variant: "rec",       brand: "H&M",  name: "Cream knit",       price: "€39", bgColor: "#e8dcb8", image: lookItemImages[4] },
  ];

  // Chapter thumbnails — image takes precedence, bgColor is fallback
  const alwaysYouThumbs: ChapterThumb[] = [
    { hook: "Tuesday composure",   bgColor: "#3a3a35", image: chapterAlwaysYouImages[0] },
    { hook: "Quiet luxury",        bgColor: "#5a5040", image: chapterAlwaysYouImages[1] },
    { hook: "Sleeves up energy",   bgColor: "#2c2c2c", image: chapterAlwaysYouImages[2] },
    { hook: "Soft tailoring",      bgColor: "#6a5b46", image: chapterAlwaysYouImages[3] },
    { hook: "Zero fuss",           bgColor: "#403a30", image: chapterAlwaysYouImages[4] },
  ];
  const radarThumbs: ChapterThumb[] = [
    { hook: "Wide-leg, easy week", bgColor: "#4a4a4a", image: chapterRadarImages[0] },
    { hook: "Back to denim",       bgColor: "#3d3d3d", image: chapterRadarImages[1] },
    { hook: "Loose blazer",        bgColor: "#5e5447", image: chapterRadarImages[2] },
    { hook: "Slouchy meet-room",   bgColor: "#2f2f2f", image: chapterRadarImages[3] },
  ];
  const trenchThumbs: ChapterThumb[] = [
    { hook: "Belt it, mean it",     bgColor: "#9c8f72", image: chapterTrenchImages[0] },
    { hook: "Open over knit",       bgColor: "#aa9b80", image: chapterTrenchImages[1] },
    { hook: "Trench + tee + denim", bgColor: "#7e7460", image: chapterTrenchImages[2] },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Phone-frame wrapper */}
      <div className="mx-auto w-full max-w-[390px] px-4 py-8">

        {/* Page header */}
        <div className="mb-10">
          <p className="font-[family-name:var(--font-inter)] font-semibold text-caption tracking-[0.15px] text-foreground/40 uppercase mb-1">
            Stylin AI
          </p>
          <h1
            className={clsx(
              "font-[family-name:var(--font-montserrat)] font-bold",
              "text-h1 leading-9 tracking-[-0.28px] text-foreground"
            )}
          >
            Design System
          </h1>
          <p className="font-[family-name:var(--font-inter)] text-body text-foreground/60 mt-1">
            Tokens &amp; primitives — Montserrat + Inter.
          </p>
        </div>

        {/* ── 1. COLORS ────────────────────────────────────────── */}
        <Section title="1 · Colors">
          <div className="grid grid-cols-2 gap-3">
            {(Object.entries(colors) as [string, string][]).map(([name, hex]) => (
              <div key={name} className="flex items-center gap-3">
                <div
                  className="size-10 rounded-md border border-muted shrink-0"
                  style={{ background: hex }}
                />
                <div>
                  <p className="font-[family-name:var(--font-inter)] font-semibold text-body-lg leading-5 text-foreground">
                    {name}
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/50">
                    {hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 2. TYPOGRAPHY ────────────────────────────────────── */}
        <Section title="2 · Typography">
          <div className="space-y-6">

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                H1 · {typeScale.h1.size}px · Montserrat 700
              </p>
              <span
                className="font-[family-name:var(--font-montserrat)] font-bold leading-9 tracking-[-0.28px] text-foreground"
                style={{ fontSize: typeScale.h1.size }}
              >
                Your Style Profile
              </span>
            </div>

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                H2 · {typeScale.h2.size}px · Montserrat 600
              </p>
              <span
                className="font-[family-name:var(--font-montserrat)] font-semibold leading-7 tracking-[-0.22px] text-foreground"
                style={{ fontSize: typeScale.h2.size }}
              >
                Athleisure
              </span>
            </div>

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                H3 · {typeScale.h3.size}px · Inter 600
              </p>
              <span
                className="font-[family-name:var(--font-inter)] font-semibold leading-6 tracking-[-0.18px] text-foreground"
                style={{ fontSize: typeScale.h3.size }}
              >
                Personal Details
              </span>
            </div>

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                body-lg · {typeScale.bodyLg.size}px · Inter 700
              </p>
              <span
                className="font-[family-name:var(--font-inter)] font-bold leading-5 tracking-[0.15px] text-foreground"
                style={{ fontSize: typeScale.bodyLg.size }}
              >
                Women · Hourglass · Work
              </span>
            </div>

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                body · {typeScale.body.size}px · Inter 400
              </p>
              <span
                className="font-[family-name:var(--font-inter)] font-normal leading-5 text-foreground"
                style={{ fontSize: typeScale.body.size }}
              >
                Choose the activities you want to look good for.
              </span>
            </div>

            <div>
              <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/40 mb-1 uppercase tracking-[0.15px] font-semibold">
                caption · {typeScale.caption.size}px · Inter 600
              </p>
              <span
                className="font-[family-name:var(--font-inter)] font-semibold leading-[14px] tracking-[0.15px] text-foreground/70"
                style={{ fontSize: typeScale.caption.size }}
              >
                Performance fabrics and sporty designs.
              </span>
            </div>

          </div>
        </Section>

        {/* ── 3. SPACING ───────────────────────────────────────── */}
        <Section title="3 · Spacing">
          <div className="space-y-3">
            {(Object.entries(spacing) as [string, string][]).map(([step, value]) => (
              <div key={step} className="flex items-center gap-4">
                <div
                  className="bg-primary h-4 shrink-0"
                  style={{ width: value }}
                />
                <span className="font-[family-name:var(--font-inter)] text-caption text-foreground/60">
                  {step} · {value}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 4. RADII + SHADOWS ───────────────────────────────── */}
        <Section title="4 · Radii &amp; Shadows">
          <SubSection title="Border Radius">
            <div className="flex flex-wrap gap-4">
              {(Object.entries(borderRadius) as [string, string][]).map(([name, value]) => (
                <div key={name} className="flex flex-col items-center gap-2">
                  <div
                    className="size-14 bg-muted border border-primary"
                    style={{ borderRadius: value }}
                  />
                  <span className="font-[family-name:var(--font-inter)] text-caption text-foreground/60 text-center">
                    {name}
                    <br />
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="Shadows">
            {(Object.entries(shadows) as [string, string][]).map(([name, value]) => (
              <div key={name} className="mb-4 flex items-center gap-4">
                <div
                  className="size-16 bg-background rounded-md shrink-0"
                  style={{ boxShadow: value }}
                />
                <div>
                  <p className="font-[family-name:var(--font-inter)] font-semibold text-body-lg text-foreground">
                    shadow-{name}
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/50 break-all">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </SubSection>
        </Section>

        {/* ── 5. PRIMITIVE COMPONENTS ──────────────────────────── */}
        <Section title="5 · Primitive Components">

          <SubSection title="Button">
            <div className="space-y-3">
              <Button variant="filled"   size="lg">Next (filled · lg)</Button>
              <Button variant="outlined" size="lg">Next (outlined · lg)</Button>
              <Button variant="filled"   size="sm">Continue (filled · sm)</Button>
              <Button variant="outlined" size="sm">Continue (outlined · sm)</Button>
              <Button variant="filled"   size="lg" disabled>Disabled</Button>
              <div className="bg-foreground rounded-sm p-4 space-y-3">
                <Button variant="outlined-inverse" size="lg">Unlikely (inverse)</Button>
                <Button variant="filled-inverse"   size="lg">Would wear! (filled-inverse)</Button>
              </div>
            </div>
          </SubSection>

          <SubSection title="Card">
            <div className="space-y-4">
              <Card className="p-4">
                <p className="font-[family-name:var(--font-inter)] text-body text-foreground">
                  Card · default shadow-card
                </p>
              </Card>
              <Card elevated className="p-4">
                <p className="font-[family-name:var(--font-inter)] text-body text-foreground">
                  Card · elevated shadow
                </p>
              </Card>
            </div>
          </SubSection>

          <SubSection title="Selector (plain)">
            <div className="flex gap-3">
              <Selector label="Women" selected={selectorA} onClick={() => setSelectorA(!selectorA)} className="flex-1" />
              <Selector label="Men"   selected={selectorB} onClick={() => setSelectorB(!selectorB)} className="flex-1" />
            </div>
          </SubSection>

          <SubSection title="Selector with icon">
            <div className="flex flex-col gap-3">
              <Selector icon={<WorkGlyph />} label="Work"            selected={false} className="max-w-[172px]" />
              <Selector icon={<WorkGlyph />} label="Work (selected)" selected={true}  className="max-w-[172px]" />
            </div>
          </SubSection>

          <SubSection title="Chip">
            <div className="flex flex-wrap gap-2">
              <Chip label="Casual"  selected={chip1} onClick={() => setChip1(!chip1)} />
              <Chip label="Formal"  selected={chip2} onClick={() => setChip2(!chip2)} />
              <Chip label="Sport"   selected={chip3} onClick={() => setChip3(!chip3)} />
              <Chip label="Evening" selected={false} />
            </div>
          </SubSection>

          <SubSection title="TitleBar">
            <div className="space-y-2">
              <div className="border border-muted rounded-sm overflow-hidden">
                <TitleBar title="Personal Details" onClose={() => {}} />
              </div>
              <div className="border border-muted rounded-sm overflow-hidden">
                <TitleBar title="Your Style" onBack={() => {}} />
              </div>
              <div className="border border-muted rounded-sm overflow-hidden">
                <TitleBar title="No action" />
              </div>
            </div>
          </SubSection>

          <SubSection title="Input">
            <div className="space-y-4">
              <Input label="First name"  placeholder="Sofia" />
              <Input label="Email"       placeholder="sofia@example.com" type="email" />
              <Input label="With error"  placeholder="Enter value" error="This field is required" />
              <Input placeholder="No label" />
            </div>
          </SubSection>

          <SubSection title="ProductRow (Shop_Category_Item)">
            <div className="space-y-1 divide-y divide-muted">
              <ProductRow brand="Zara"   name="Ribbed Tank Top"           price="$29.90"  onSwap={() => {}} />
              <ProductRow brand="COS"    name="Tailored Linen Trousers"   price="$89.00"  onSwap={() => {}} />
              <ProductRow brand="Toteme" name="Leather Belt"              price="$195.00" />
            </div>
          </SubSection>

          <SubSection title="BodyShapeCard">
            <div className="flex flex-wrap gap-3">
              {(["Hourglass", "Rectangle", "Pear/Triangle", "Apple/Round", "Inverted Triangle"] as BodyShape[]).map((shape) => (
                <BodyShapeCard
                  key={shape}
                  shape={shape}
                  selected={selectedBody === shape}
                  onClick={() => setSelectedBody(shape)}
                />
              ))}
            </div>
          </SubSection>

          <SubSection title="StyleCard">
            <StyleCard
              title="Athleisure"
              description="Performance fabrics and sporty designs that transition seamlessly from the gym to casual outings."
              onUnlikely={() => {}}
              onWouldWear={() => {}}
            />
          </SubSection>

        </Section>

        {/* ── 6. ICONS ─────────────────────────────────────────── */}
        <Section title="6 · Icons">

          <SubSection title="Icon (utility set · 16×16 · inherits color)">
            <div className="grid grid-cols-3 gap-y-5 gap-x-2">
              {ICON_VARIANTS.map((variant: IconVariant) => (
                <div key={variant} className="flex flex-col items-center gap-2">
                  <Icon variant={variant} size={20} className="text-foreground" />
                  <span className="font-[family-name:var(--font-inter)] text-caption text-foreground/60">
                    {variant}
                  </span>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="Icon — color inheritance">
            <div className="flex items-center gap-4">
              <Icon variant="alert" size={24} className="text-red-500" />
              <Icon variant="info"  size={24} className="text-blue-500" />
              <Icon variant="search" size={24} className="text-foreground/40" />
              <span className="font-[family-name:var(--font-inter)] text-caption text-foreground/60">
                via Tailwind text-* utilities
              </span>
            </div>
          </SubSection>

          <SubSection title="IconButton (action set)">
            <div className="flex items-center gap-3">
              {ICON_BUTTON_VARIANTS.map((variant: IconButtonVariant) => (
                <div key={variant} className="flex flex-col items-center gap-1.5">
                  <IconButton
                    variant={variant}
                    size={20}
                    className="size-10 rounded-sm border border-muted text-foreground"
                  />
                  <span className="font-[family-name:var(--font-inter)] text-caption text-foreground/60">
                    {variant}
                  </span>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="IconButton — frosted glass (used on imagery)">
            <div
              className="rounded-lg p-6 flex items-center gap-4"
              style={{ background: "linear-gradient(135deg, #2a2a28, #5a5040)" }}
            >
              <IconButton
                variant="heart"
                frosted
                active={hearted}
                onClick={() => setHearted(!hearted)}
                label="Toggle favorite"
              />
              <IconButton variant="bookmark" frosted />
              <IconButton variant="shop"     frosted />
            </div>
            <p className="font-[family-name:var(--font-inter)] text-caption text-foreground/50 mt-2">
              backdrop-blur 5.15px · bg rgba(81,81,81,0.5) · padding 8px · radius 35px
            </p>
          </SubSection>

        </Section>

        {/* ── 7. ITEM REC ──────────────────────────────────────── */}
        <Section title="7 · ItemRec">
          <SubSection title="ItemRec — both variants side by side">
            <div className="flex gap-4 items-start">
              <ItemRec
                variant="your-item"
                name="Black blazer"
                bgColor="#1f1f1d"
                image={standaloneItemImages[0]}
              />
              <ItemRec
                variant="rec"
                brand="COS"
                name="Wide-leg trouser"
                price="€89.00"
                bgColor="#4a4a46"
                image={standaloneItemImages[1]}
                onSwap={() => {}}
              />
            </div>
          </SubSection>
        </Section>

        {/* ── 8. ACTION BANNER ─────────────────────────────────── */}
        <Section title="8 · ActionBanner">
          <ActionBanner
            text="Take a selfie for AI to analyze your color type."
            buttonLabel="Take a selfie"
            icon={<CameraGlyph />}
            onClick={() => {}}
          />
        </Section>

        {/* ── 9. TAB BAR ───────────────────────────────────────── */}
        <Section title="9 · TabBar">
          <SubSection title="Explore / Dress / You (default circles)">
            <div className="border border-muted rounded-sm overflow-hidden">
              <TabBar tabs={EXPLORE_DRESS_YOU_TABS} activeTabId="explore" />
            </div>
          </SubSection>

          <SubSection title="Stylin / Wardrobe / Loved (custom SVG icons)">
            <div className="border border-muted rounded-sm overflow-hidden">
              <TabBar tabs={STYLIN_TABS} />
            </div>
          </SubSection>
        </Section>

        {/* ── 10. LOOK CARD ────────────────────────────────────── */}
        <Section title="10 · LookCard (with voice)">
          <LookCard
            hook={`Soft denim meets a structured blazer — your "boardroom but make it Tuesday" look.`}
            because="Wide leg balances your frame, and the drape means zero fuss when you sit down."
            wink="Push the sleeves up. Thank me later."
            items={sampleLookItems}
            heroImage={heroImage}
            heroBg="#3a3a35"
            onFavorite={() => {}}
          />
        </Section>

        {/* ── 11. LOOK TILE ─────────────────────────────────────── */}
        <Section title="11 · LookTile">
          <SubSection title="Default variant — image + hook overlay, shadow-card elevation">
            <div className="flex gap-3 pb-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
              <LookTile
                hookText="Tuesday composure"
                bgColor="#3a3a35"
                imageSrc={chapterAlwaysYouImages[0]}
              />
              <LookTile
                hookText="Soft tailoring"
                bgColor="#6a5b46"
                imageSrc={chapterAlwaysYouImages[1]}
              />
              <LookTile
                hookText="Sleeves up energy (no image)"
                bgColor="#2c2c2c"
              />
            </div>
          </SubSection>

          <SubSection title="CTA variant — View all N looks">
            <div className="flex gap-3 pb-2">
              <LookTile variant="cta" ctaCount={9} />
              <LookTile variant="cta" ctaCount={5} />
            </div>
          </SubSection>
        </Section>

        {/* ── 12. CHAPTER CARD ─────────────────────────────────── */}
        <Section title="12 · ChapterCard (Explore feed)">
          <div className="-mx-4 divide-y divide-black/[0.06]">
            <ChapterCard
              eyebrowLabel="Always you"
              title="Your wardrobe, remixed."
              whyYou="Built entirely from pieces you already own — fresh combinations you haven't tried yet."
              thumbs={alwaysYouThumbs}
              ctaTile={{ count: 9, onClick: () => {} }}
              meta={
                <>
                  <span className="font-medium text-black">9 looks</span> · 9 of your pieces
                </>
              }
              primaryLabel="Dress me from this"
              secondaryLabel="See all 9"
            />

            <ChapterCard
              eyebrowLabel="On your radar"
              title="Soft denim mood."
              whyYou="Lighter washes coming back in. Your existing tops give you a head start — the rest is one or two adds."
              thumbs={radarThumbs}
              ctaTile={{ count: 9, onClick: () => {} }}
              meta={
                <>
                  <span className="font-medium text-black">9 looks</span> · 4 of your pieces · 3 trend signals
                </>
              }
              primaryLabel="Dress me from this"
              secondaryLabel="See all 9"
            />

            <ChapterCard
              eyebrowLabel="The deep dive"
              title="Your trench, five ways."
              whyYou="Stretch your trench across five distinct silhouettes you haven't tried yet."
              thumbs={trenchThumbs}
              ctaTile={{ count: 5, onClick: () => {} }}
              meta={
                <>
                  <span className="font-medium text-black">5 looks</span> · 4 of your pieces
                </>
              }
              primaryLabel="Dress me from this"
              secondaryLabel="See all 5"
            />
          </div>
        </Section>

        {/* ── 13. EDITORIAL CARD ───────────────────────────────── */}
        <Section title="13 · EditorialCard">
          <div className="space-y-3">
            <EditorialCard
              label="Why now"
              mainText="Denim is shifting from rigid and distressed to soft, draped, and wearable."
              body="The fresher angle is making denim feel less like a statement and more like a base layer — fluid fits, lighter washes, polished layering."
            />
            <EditorialCard
              label="Trend signal"
              mainText="Celebrities are embracing flare jeans and distressed denim in softer ways."
              source="— WWD"
            />
            <EditorialCard
              label="What this avoids"
              mainText="Heavy distressing, Y2K references, and anything that reads rigid or costumey."
              body="This collection stays clean and current — washed, not destroyed. Denim as a fabric, not a trend."
            />
          </div>
        </Section>

      </div>
    </div>
  );
}

// ── Inline glyphs for styleguide demos ─────────────────────────────────────────

function WorkGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CameraGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
