# Stylin AI — Prototype Brief

## Project
Next.js (App Router) + TS + Tailwind prototype for Stylin AI, an iOS personal stylist app. We're building a web prototype to validate UX flows before shipping to React Native. Final destination: Vercel.

## Your first task: Component Library + Design System

**Do NOT build feature screens yet.** First, build the foundation.

### Step 1 — Study the Figma
Use the Figma MCP. Read this node and its surrounding frames:
https://www.figma.com/design/p5yfvc2EPTNsSoATYBjaat/INTW?node-id=2940-17701

Look at: layout patterns, spacing rhythm, type hierarchy, button styles, card treatments, the existing `Selector`, `Selector_with_icons`, `Button`, `Tab Bar`, `Shop_Category_Item`, `Body shape_L`, `Style_Card`, `titlebar` components.

### Step 2 — Extract design tokens
Create `src/styles/tokens.ts` AND extend `tailwind.config.ts` with:
- **Colors**: background, foreground, muted, border, primary (black), primary-foreground, plus any accent the Figma uses
- **Typography**: font family, a scale (display / h1 / h2 / body-lg / body / caption), weights
- **Spacing**: confirm Figma's rhythm (looks like 4/8/16/24 base)
- **Radii**: sm, md, lg, pill
- **Shadows**: card, elevated

Pull actual values from Figma, don't guess. If MCP returns variables, use them verbatim.

### Step 3 — Build primitive components
In `src/components/ui/`:
- `Button` — variants: `filled` | `outlined`, sizes: `sm` | `lg`, full pill radius
- `Card`
- `Chip` / `Selector` (single + with-icon variants)
- `TitleBar`
- `TabBar` (3 tabs: Stylin / Wardrobe / Loved, with icons)
- `Input`
- `ProductRow` (image, brand, name, price, swap button — matches `Shop_Category_Item`)
- `BodyShapeCard`
- `StyleCard`

Use `class-variance-authority` for variants. Keep components small and composable.

### Step 4 — Build `/styleguide` route
Create `src/app/styleguide/page.tsx` — a living doc that renders every token and every component in every state. Sections:
1. Colors (swatches with hex)
2. Typography (every scale level with sample text)
3. Spacing scale (visual)
4. Radii + shadows
5. Each component with all variants/states side by side

This page is how I review your work. Make it scannable.

## Constraints
- Mobile-first. Design for iPhone width (~390px) as the primary canvas. Center it on desktop with a phone-frame wrapper if helpful.
- Match the Figma aesthetic exactly: white bg, heavy black sans headlines, generous spacing, pill buttons.
- TypeScript strict. No `any`.
- Don't install component libraries (no shadcn, no Radix yet). Build from scratch — this is the foundation.
- Ask me before adding dependencies beyond `class-variance-authority` and `clsx`.

## After this is done
Stop and show me the `/styleguide` page. We'll review, then move to feature screens (the "dress for tomorrow" flow).
