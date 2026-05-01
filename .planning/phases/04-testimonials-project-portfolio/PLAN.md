# Phase 4 — Testimonials & Project Portfolio

## Goal
Build trust with real social proof: completed project gallery and client testimonials.

## Design System Lock

### Palette (strict)
| Token | Hex | Usage |
|-------|-----|-------|
| Charcoal | `#1B1B1D` | Project cards hover state, dark section bg |
| Stone BG | `#F3F3F0` | Light sections |
| Gold | `#8A7D4B` | Quote marks, star ratings, left border accent |
| Rust | `#A45D3D` | "View Project" hover text |
| White | `#FFFFFF` | Testimonial card bg, text on dark |

### Typography
- Section titles: standard section intro style
- Project card title: `text-xl font-semibold tracking-[-0.02em]`
- Testimonial quote: `text-lg sm:text-xl`, `leading-7`, `font-medium`, italic optional
- Client name: `text-sm font-semibold`
- Client role: `text-xs uppercase tracking-[0.22em] text-black/50`

### Spacing
- Section shell: standard `section-shell`
- Project card gap: `gap-5`
- Testimonial gap: `gap-6`

### Borders
- Testimonial left accent: `border-l-4 border-[var(--gold)]`
- No heavy shadows anywhere

---

## UI Components

### `RecentProjects` Section
```
Section Intro:
  eyebrow: "Completed work"
  title: "Real stone. Real Hyderabad homes and commercial spaces."
  copy: "See how our slabs transform kitchens, lobbies, staircases, and temples across the city."

Grid:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3 columns
  - gap-5

Project Card:
  ┌─────────────────────────────────┐
  │  [Image aspect="4/3"]           │
  │  ┌───────────────────────────┐  │
  │  │ Dark overlay on hover     │  │
  │  │                           │  │
  │  │ "View Project" →          │  │ ← appears on hover
  │  └───────────────────────────┘  │
  └─────────────────────────────────┘
  ┌─────────────────────────────────┐
  │  Kitchen Countertop — Banjara   │
  │  Hills                          │
  │  Black Galaxy · Polished · 20mm │
  │  Client: Homeowner              │
  └─────────────────────────────────┘

Card Structure:
  - Image container: relative, overflow-hidden, aspect-[4/3]
  - Default overlay: linear-gradient(to top, rgba(0,0,0,0.6), transparent)
  - Hover overlay: bg-[var(--charcoal)]/80 with centered text
  - Hover text: "View Project" + ArrowRight, text-[var(--rust)]
  - Info panel below: bg-[var(--stone-bg)] or white, p-5
  - Location tag: text-xs uppercase tracking-wide text-black/50

Client Type Tag:
  - Small pill: bg-black/5 px-2 py-1 text-xs
  - Types: "Homeowner", "Contractor", "Architect", "Interior Designer"
```

### `Testimonials` Section
```
Section Intro:
  eyebrow: "What our clients say"
  title: "Dependable stone. Honest guidance. Real results."

Layout:
  - Mobile: 1 column stack
  - Tablet: 2 columns
  - Desktop: 3 columns
  - gap-6

Testimonial Card:
  ┌─────────────────────────────────────┐
  │  "                                │ ← large gold quote mark
  │                                    │
  │  The Black Galaxy countertop        │
  │  completely transformed our         │
  │  kitchen. The team helped us        │
  │  choose the right finish and        │
  │  thickness for our budget.          │
  │                                    │
  │  ───────────────────────────────   │ ← divider line
  │                                    │
  │  ★★★★★                           │
  │  Ramesh Kumar                      │
  │  HOMEOWNER · BANJARA HILLS        │
  └─────────────────────────────────────┘

Card Styling:
  - Background: bg-white
  - Left border: border-l-4 border-[var(--gold)]
  - Padding: p-6 sm:p-8
  - No border-radius — sharp corners

Quote Mark:
  - Position: top-left of card
  - Style: text-6xl text-[var(--gold)] font-serif or IBM Plex Sans
  - Content: " or "
  - Opacity: 0.3 (subtle, not distracting)

Quote Text:
  - text-lg sm:text-xl
  - leading-7
  - font-medium
  - text-[var(--charcoal)]
  - Margin-top: mt-4 (below quote mark)

Divider:
  - border-t border-black/10
  - Margin: my-5

Star Rating:
  - Icons: lucide Star (filled) and Star (outline or muted)
  - Filled: text-[var(--gold)] fill-[var(--gold)]
  - Empty: text-black/20
  - Size: 16px
  - Half stars: use StarHalf if available, otherwise round

Client Info:
  - Name: text-sm font-semibold text-[var(--charcoal)]
  - Role + Location: text-xs uppercase tracking-[0.22em] text-black/50
  - Layout: flex flex-col gap-1
```

### Optional: "Trusted By" Strip
```
Layout:
  - Horizontal row of logos or text labels
  - Centered, wrapped
  - Gap: gap-8
  - Padding: py-8 border-t border-black/10

Style:
  - Labels: text-xs uppercase tracking-[0.26em] text-black/40
  - No logo images unless provided
  - Text-only: "Builders · Architects · Interior Designers · Contractors"
```

---

## Tasks
- [ ] Create `src/sections/RecentProjects.tsx`
- [ ] Create `src/sections/Testimonials.tsx`
- [ ] Build project card with hover overlay
- [ ] Build testimonial card with gold left border and quote marks
- [ ] Implement star rating component
- [ ] Source or write 4–6 realistic project descriptions
- [ ] Source or write 3–4 realistic testimonials
- [ ] Add "Trusted By" text strip (optional)
- [ ] Wire project cards to WhatsApp with context

## Content Guidelines
- All projects must reference real Hyderabad neighborhoods (Banjara Hills, Jubilee Hills, Gachibowli, Madhapur, etc.)
- Client names should be realistic Indian names
- Project types: Kitchen Countertop, Lobby Flooring, Staircase, Temple/Pooja Room, Commercial Reception, Villa Flooring
- Testimonials should mention specific stone types and practical concerns (budget, finish, delivery)

## Verification
- [ ] All project cards display correctly
- [ ] Hover interaction works on desktop
- [ ] Testimonials are readable and visually distinct
- [ ] Star ratings display correctly
- [ ] Mobile layout stacks cleanly
- [ ] Section follows existing `section-shell` spacing
- [ ] Build passes `npm run build` and `npm run lint`
