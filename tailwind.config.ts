// Tailwind v4 — design tokens are configured via globals.css @theme.
// This file exists for tooling / IDE support.
// See: src/styles/tokens.ts for TypeScript constants.
// See: src/app/globals.css for @theme declarations.

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background:           "#ffffff",
        foreground:           "#252525",
        muted:                "#eeeeee",
        border:               "#000000",
        primary:              "#000000",
        "primary-foreground": "#ffffff",
      },
      fontFamily: {
        sans:  ["var(--font-inter)",       "Inter",       "sans-serif"],
        serif: ["var(--font-montserrat)",  "Montserrat",  "serif"],
      },
      fontSize: {
        // H1/H2 — Montserrat; H3 and below — Inter
        h1:        ["1.75rem",   { lineHeight: "2.25rem", letterSpacing: "-0.28px" }],
        h2:        ["1.375rem",  { lineHeight: "1.75rem", letterSpacing: "-0.22px" }],
        h3:        ["1.125rem",  { lineHeight: "1.5rem",  letterSpacing: "-0.18px" }],
        "body-lg": ["1rem",      { lineHeight: "1.25rem", letterSpacing: "0.15px"  }],
        body:      ["1rem",      { lineHeight: "1.25rem", letterSpacing: "0"       }],
        caption:   ["0.75rem",   { lineHeight: "0.875rem",letterSpacing: "0.15px"  }],
      },
      borderRadius: {
        // All interactive elements (buttons, inputs, selectors) share rounded-sm = 4px
        sm:   "4px",
        md:   "8px",
        lg:   "20px",
        xl:   "28px",
        pill: "9999px",
      },
      boxShadow: {
        card:     "0px 27px 56.7px 0px rgba(0,0,0,0.10)",
        elevated: "0px 4px 16px 0px rgba(0,0,0,0.12)",
        tile:     "0px 6px 18px 0px rgba(0,0,0,0.10)",
      },
      spacing: {
        "0.5": "2px",
        "1":   "4px",
        "2":   "8px",
        "3":   "12px",
        "4":   "16px",
        "6":   "24px",
        "8":   "32px",
      },
    },
  },
};

export default config;
