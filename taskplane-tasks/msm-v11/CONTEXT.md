# Context — Homepage Upgrade v1.1

## Current State
Single-page React homepage for Mahaveer Stone Mart (Hyderabad stone supplier).
All components live in `src/App.tsx`. Design system uses Tailwind v4 with custom
CSS variables. Mobile-first responsive. Build and lint pass cleanly.

## Domain
Frontend homepage enhancements only. No backend, no API changes.

## File Scope
- `src/App.tsx` — main component file (ALL phases modify this)
- `src/index.css` — custom styles and textures
- `src/components/` — NEW components for each phase
- `index.html` — SEO meta tags (Phase 5 only)
- `public/` — static assets (Phase 5 only)

## Design System
- Palette: `#1B1B1D` charcoal, `#F3F3F0` stone, `#8A7D4B` gold, `#A45D3D` rust, `#FFFFFF` white
- Font: IBM Plex Sans (weights 300, 400, 500, 600)
- Section shells: `88px 20px` → `108px 32px` → `128px 40px`
- Touch targets: 48px minimum
- Icons: lucide-react only
- Sharp geometry: no rounded corners on inputs/buttons

## Commands
- `npm run build` — must pass
- `npm run lint` — must pass

## Next Task ID
MSM-006

## Task Registry
| ID | Name | Status | File |
|----|------|--------|------|
| MSM-001 | Slab Photography Gallery | ⏳ Pending | MSM-001-slab-photography-gallery/PROMPT.md |
| MSM-002 | Contact WhatsApp Integration | ⏳ Pending | MSM-002-contact-whatsapp-integration/PROMPT.md |
| MSM-003 | Stone Calculator Quote Builder | ⏳ Pending | MSM-003-stone-calculator-quote-builder/PROMPT.md |
| MSM-004 | Testimonials Project Portfolio | ⏳ Pending | MSM-004-testimonials-project-portfolio/PROMPT.md |
| MSM-005 | SEO Performance Analytics | ⏳ Pending | MSM-005-seo-performance-analytics/PROMPT.md |

## Completed Tasks
None in this area yet.
