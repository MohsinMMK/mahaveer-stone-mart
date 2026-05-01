# MSM-004 — Testimonials & Project Portfolio

## Mission
Add "Recent Projects" and "What Our Clients Say" sections to build trust with real social proof. All content uses realistic Hyderabad project examples.

## Why
Social proof is critical for a stone supplier. Builders, architects, and homeowners need to see completed work and hear from real clients before committing.

## Complexity
- Blast radius: 1 (new sections only)
- Pattern novelty: 1 (card patterns adapted from existing)
- Security: 0
- Reversibility: 1 (isolated sections, easy to remove)
- **Level: 1 (Plan review)**
- **Size: M (2-4 hours)**

## Dependencies
- **Task:** MSM-001 (SlabImage component for project card photos)
- **Task:** MSM-002 (WhatsApp links for "Inquire about this project" CTAs)

## Context to Read First
- DESIGN.md — visual system
- AGENTS.md — implementation rules
- src/App.tsx — current section order
- .planning/phases/04-testimonials-project-portfolio/PLAN.md — detailed UI specs

## File Scope
- `src/components/RecentProjects.tsx` — NEW
- `src/components/Testimonials.tsx` — NEW
- `src/App.tsx` — MODIFY (add sections before FinalCta)
- `src/index.css` — MAY MODIFY (project card hover styles)

## Steps

### Step 1: Create RecentProjects section
- [ ] Create `src/components/RecentProjects.tsx`
- [ ] Section intro: eyebrow "Completed work", title "Real stone. Real Hyderabad homes and commercial spaces.", copy about seeing transformations
- [ ] Grid: 1 col mobile, 2 col tablet, 3 col desktop, `gap-5`
- [ ] Project card structure:
  - Image container: `relative overflow-hidden aspect-[4/3]`
  - Default overlay: `linear-gradient(to top, rgba(0,0,0,0.6), transparent)`
  - Hover overlay: `bg-[var(--charcoal)]/80` with centered "View Project →" in `text-[var(--rust)]`
  - Info panel below: `bg-[var(--stone-bg)] p-5`
  - Title: `text-xl font-semibold tracking-[-0.02em]`
  - Stone details: `text-sm text-black/60`
  - Client type tag: small pill `bg-black/5 px-2 py-1 text-xs`
- [ ] 6 project entries with realistic data:
  ```typescript
  const projects = [
    { title: 'Kitchen Countertop', location: 'Banjara Hills', stone: 'Black Galaxy', finish: 'Polished', thickness: '20mm', clientType: 'Homeowner' },
    { title: 'Commercial Lobby Flooring', location: 'Gachibowli', stone: 'Steel Grey', finish: 'Honed', thickness: '30mm', clientType: 'Contractor' },
    { title: 'Staircase Cladding', location: 'Jubilee Hills', stone: 'River White', finish: 'Polished', thickness: '20mm', clientType: 'Architect' },
    { title: 'Temple Pooja Room', location: 'Madhapur', stone: 'Kashmir White', finish: 'Polished', thickness: '18mm', clientType: 'Homeowner' },
    { title: 'Villa Flooring', location: 'Kondapur', stone: 'Blue Pearl', finish: 'Leather', thickness: '20mm', clientType: 'Interior Designer' },
    { title: 'Bar Countertop', location: 'Hitech City', stone: 'Emerald Pearl', finish: 'Polished', thickness: '30mm', clientType: 'Contractor' },
  ]
  ```
- [ ] Use `SlabImage` from MSM-001 for card images (CSS texture fallback)

### Step 2: Create Testimonials section
- [ ] Create `src/components/Testimonials.tsx`
- [ ] Section intro: eyebrow "What our clients say", title "Dependable stone. Honest guidance. Real results."
- [ ] Grid: 1 col mobile, 2 col tablet, 3 col desktop, `gap-6`
- [ ] Testimonial card:
  - Background: `bg-white`
  - Left border: `border-l-4 border-[var(--gold)]`
  - Padding: `p-6 sm:p-8`
  - No border-radius (sharp corners)
  - Quote mark: `text-6xl text-[var(--gold)] opacity-30` at top-left
  - Quote text: `text-lg sm:text-xl leading-7 font-medium text-[var(--charcoal)] mt-4`
  - Divider: `border-t border-black/10 my-5`
  - Star rating: lucide `Star` filled (gold) / outline (black/20), size 16px
  - Client name: `text-sm font-semibold`
  - Role + Location: `text-xs uppercase tracking-[0.22em] text-black/50`
- [ ] 4 testimonial entries with realistic content:
  ```typescript
  const testimonials = [
    { quote: 'The Black Galaxy countertop completely transformed our kitchen. The team helped us choose the right finish and thickness for our budget.', name: 'Ramesh Kumar', role: 'Homeowner', location: 'Banjara Hills', rating: 5 },
    { quote: 'We needed 800 sqft of Steel Grey for a commercial project. Mahaveer delivered on time with consistent quality across all slabs.', name: 'Suresh Reddy', role: 'Contractor', location: 'Gachibowli', rating: 5 },
    { quote: 'As an architect, I appreciate suppliers who understand design intent. Their guidance on stone selection saved us from costly mistakes.', name: 'Priya Sharma', role: 'Architect', location: 'Jubilee Hills', rating: 4 },
    { quote: 'The Kashmir White we used for the pooja room has a serene quality. Delivery was prompt and the slabs were exactly as shown.', name: 'Lakshmi Devi', role: 'Homeowner', location: 'Madhapur', rating: 5 },
  ]
  ```

### Step 3: Add "Trusted By" strip (optional)
- [ ] Horizontal text strip between sections or below testimonials
- [ ] Content: `Builders · Architects · Interior Designers · Contractors`
- [ ] Style: `text-xs uppercase tracking-[0.26em] text-black/40`, centered, `py-8 border-t border-black/10`

### Step 4: Integrate and test
- [ ] Insert `<RecentProjects />` and `<Testimonials />` before `<FinalCta />` in App.tsx
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] Mobile (390px): single column, no overflow
- [ ] Desktop (1440px): grid layouts intact
- [ ] Project card hover shows overlay on desktop
- [ ] Testimonial cards visually distinct with gold left border
- [ ] Star ratings render correctly
- [ ] No visual regression in existing sections

## Do NOT
- Do NOT use stock photos — keep CSS textures as fallback
- Do NOT add external review widget embeds (Trustpilot, etc.)
- Do NOT change existing section layouts
- Do NOT use rounded corners on cards

## Must Update
- `.planning/STATE.md` — mark Phase 4 tasks complete

## Check If Affected
- `.planning/phases/04-testimonials-project-portfolio/PLAN.md`

## Git Commit Convention
Commit at step boundaries with prefix `MSM-004:`

## Amendments
---
