// Design tokens — extracted from Figma file p5yfvc2EPTNsSoATYBjaat (node 2940:17701)
// Fonts: Montserrat (headings H1/H2) + Inter (H3, body, UI) only.

export const colors = {
  background: "#ffffff",
  foreground: "#252525", // Ink/Normal from Figma
  muted: "#eeeeee",      // brand/neutral/lighter
  border: "#000000",     // brand/primary/main
  primary: "#000000",
  primaryForeground: "#ffffff",
} as const;

export const fontFamily = {
  sans:  "'Inter', sans-serif",
  serif: "'Montserrat', sans-serif",
} as const;

// Type scale — H1/H2 Montserrat, H3 and below Inter
export const typeScale = {
  h1:      { size: 28, lineHeight: 36, weight: 700, family: "serif",  letterSpacing: -0.28 },
  h2:      { size: 22, lineHeight: 28, weight: 600, family: "serif",  letterSpacing: -0.22 },
  h3:      { size: 18, lineHeight: 24, weight: 600, family: "sans",   letterSpacing: -0.18 },
  bodyLg:  { size: 16, lineHeight: 20, weight: 700, family: "sans",   letterSpacing:  0.15 },
  body:    { size: 16, lineHeight: 20, weight: 400, family: "sans",   letterSpacing:  0    },
  caption: { size: 12, lineHeight: 14, weight: 600, family: "sans",   letterSpacing:  0.15 },
} as const;

// Spacing — Figma tokens: --0.5=2px --1=4px --2=8px --3=12px --4=16px --6=24px --8=32px
// 0.5 is for tight line spacing inside cards (e.g. ItemRec text stack).
export const spacing = {
  "0.5": "2px",
  "1":   "4px",
  "2":   "8px",
  "3":   "12px",
  "4":   "16px",
  "6":   "24px",
  "8":   "32px",
} as const;

export const borderRadius = {
  sm:   "4px",    // inputs, buttons, selectors, body shape cards
  md:   "8px",
  lg:   "20px",   // product image
  xl:   "28px",   // StyleCard
  pill: "9999px",
} as const;

export const shadows = {
  card:     "0px 27px 56.7px 0px rgba(0,0,0,0.10)", // DS_Soft — large hero cards (StyleCard)
  elevated: "0px 4px 16px 0px rgba(0,0,0,0.12)",
  tile:     "0px 6px 18px 0px rgba(0,0,0,0.10)",    // small tiles in scroll rows (LookTile)
} as const;
