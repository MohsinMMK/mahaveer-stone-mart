# PROJECT.md — Mahaveer Stone Mart

## Overview
Single-page React homepage for a Hyderabad-based granite, marble, and natural stone supplier. The active design direction is **Premium Quarry Gallery** — a synthesis of IBM-level structure, Apple-level product-gallery restraint, and Lamborghini-inspired dark luxury.

## Stack
- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- IBM Plex Sans via `@fontsource/ibm-plex-sans`
- Icons: `lucide-react`

## Current State
- Homepage is fully responsive with mobile hamburger menu
- All sections render correctly at 390px and 1440px
- Build and lint pass cleanly
- CSS-generated stone textures are in place as placeholders
- Contact links are placeholders (awaiting real business details)

## Business Context
- **Location:** Hyderabad, Telangana
- **Established:** 2017
- **Audience:** Homeowners, builders, contractors, architects, interior designers
- **Products:** Granite slabs, polished granite, white/black granite, marble, exotic/premium stones
- **Services:** Retail + wholesale, bulk availability, delivery support, personal guidance

## Design System
| Token | Value | Usage |
|-------|-------|-------|
| Charcoal | `#1B1B1D` | Hero bg, dark sections, footer |
| Stone BG | `#F3F3F0` | Light sections, page background |
| Greige | `#B9B6A5` | Subtle accents |
| Gold | `#8A7D4B` | Labels, secondary CTAs, hover states |
| Rust | `#A45D3D` | Primary CTAs, emphasis |
| White | `#FFFFFF` | Text on dark, card backgrounds |

- Typography: IBM Plex Sans, tight heading tracking (`-0.03em`), wide label tracking (`0.22em–0.36em`)
- Section shells: `88px 20px` mobile → `108px 32px` tablet → `128px 40px` desktop
- Touch targets: minimum 48px
- Icons: lucide-react only

## CTA Config
Centralized in `src/App.tsx` `contactLinks` object until real details confirmed.

## Key Files
- `src/App.tsx` — homepage structure, content arrays, CTA config
- `src/index.css` — Tailwind import, design tokens, button styles, stone textures, responsive behavior
- `vite.config.ts` — Vite + React + Tailwind wiring
- `index.html` — viewport meta, title, root mount

## Completed Work
- [x] Initial homepage with all sections
- [x] Mobile-first responsive design
- [x] Mobile hamburger navigation with accessibility
- [x] CSS stone texture system (6 slab types + 3 project textures)
- [x] Hero section with showroom slab visual
- [x] Featured slab gallery, categories, trust pillars, process steps, project uses, why us, final CTA, footer
- [x] Build and lint passing
- [x] Dependency update (May 2026)

## Milestone
**v1.1 — Homepage Experience Upgrade**
Target: Transform the single-page homepage into a fully functional, conversion-ready stone supplier destination while preserving the Premium Quarry Gallery design system.
