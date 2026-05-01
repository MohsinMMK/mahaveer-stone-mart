# ARCHITECTURE.md — System Architecture

## Pattern
**Single-Page Application (SPA)** with anchor-based navigation.
All content lives in one `App.tsx` component with section sub-components.

## Component Hierarchy
```
App (main wrapper)
├── Header (sticky nav + mobile menu)
│   └── MobileMenu (conditional overlay)
├── Hero (dark full-width, showroom slab featured)
├── FeaturedSlabs (grid gallery, 6 slab cards)
├── Categories (6 category cards in grid)
├── TrustSection (dark section, 4 trust pillars)
├── ProcessSection (3-step process cards)
├── ProjectUseSection (6 project use cards)
├── WhySection (checklist grid)
├── FinalCta (dark contact CTA block)
├── Footer (3-column footer)
└── SectionIntro (reusable section header component)
```

## State Management
- **React `useState`** only — no Redux, Zustand, or Context API
- State is minimal:
  - `isOpen` — mobile menu toggle (Header)
  - Content arrays are static constants (slabs, categories, trustPillars, etc.)

## Data Flow
- **Unidirectional** — parent → props → children
- No shared state between sibling sections
- Contact links centralized in `contactLinks` object at module level

## Rendering Strategy
- **Client-side only** — no SSR, no SSG
- All components render synchronously
- No data fetching or async operations
- No loading states or skeletons needed

## Navigation
- Anchor links (`#slabs`, `#categories`, `#projects`, `#why-us`, `#contact`)
- `scroll-behavior: smooth` on `html`
- Sticky header with `backdrop-blur-md`
- Mobile: hamburger menu with full-screen overlay

## Asset Strategy
- Fonts: self-hosted via `@fontsource`
- Images: currently CSS-generated textures (gradients + radial patterns)
- Planned: real slab photos with `srcset` and lazy loading (Phase 1)
