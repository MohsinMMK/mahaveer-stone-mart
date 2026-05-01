# AGENTS.md

Guidance for AI agents working in this project.

## Project

Mahaveer Stone Mart is a single-page React/Vite homepage for a Hyderabad granite, marble, and natural stone supplier. The active design direction is **Premium Quarry Gallery**.

Read these first:

- `DESIGN.md` for the current visual system and constraints.
- `DESIGN_DECISION.md` for the IBM + Apple + Lamborghini synthesis.
- `docs/design-sources/` only when you need the original getdesign references.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS via `@tailwindcss/vite`
- IBM Plex Sans via `@fontsource/ibm-plex-sans`
- Icons from `lucide-react`

## Commands

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Preview production build: `npm run preview`

Run `npm run build` and `npm run lint` before claiming work is complete.

## Implementation Rules

- Keep the homepage as one final unified design, not multiple design options.
- Preserve the premium showroom feel: dark charcoal hero, antique gold accents, rust CTAs, sharp geometry, and generous spacing.
- Keep the business positioning practical and trustworthy for homeowners, builders, contractors, architects, and interior designers.
- Use semantic HTML sections and accessible contrast.
- Keep CTA URLs centralized in the `contactLinks` object in `src/App.tsx` until real contact details are provided.
- Do not introduce cheap stock-photo styling. Use real slab imagery only if supplied; otherwise keep or improve the existing CSS stone texture system.
- Do not delete the backed-up design sources in `docs/design-sources/`.
- Avoid unrelated refactors.

## Key Files

- `src/App.tsx` contains the homepage structure, content arrays, and CTA config.
- `src/index.css` contains Tailwind import, design tokens, button styles, stone textures, and responsive behavior.
- `vite.config.ts` wires React and Tailwind into Vite.
- `DESIGN.md` is the project-level design source of truth.

## Responsive QA

When changing layout or copy, verify:

- Mobile width around 390px.
- Desktop width around 1440px.
- Hero headline and CTA buttons do not overflow.
- Gallery cards and long text wrap cleanly.
- Focus states remain visible.
