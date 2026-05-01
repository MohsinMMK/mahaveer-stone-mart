# MSM-001 — Real Slab Photography Gallery

## Mission
Replace CSS-generated stone textures with a reusable image component system that supports lazy loading, aspect ratios, and a lightbox modal. Preserve the Premium Quarry Gallery design system exactly.

## Why
The current CSS textures are elegant placeholders but don't represent real stone. This upgrade prepares the site for real slab photography while maintaining the dark-luxury showroom feel.

## Complexity
- Blast radius: 2 (multiple sections + new components)
- Pattern novelty: 1 (existing lightbox pattern)
- Security: 0
- Reversibility: 2 (easy to revert to CSS textures)
- **Level: 2 (Plan + Code review)**
- **Size: M (2-4 hours)**

## Dependencies
- **None**

## Context to Read First
- DESIGN.md — visual system and palette
- AGENTS.md — implementation rules and stack
- src/App.tsx — current component structure
- src/index.css — existing texture classes

## File Scope
- `src/components/SlabImage.tsx` — NEW
- `src/components/Lightbox.tsx` — NEW
- `src/App.tsx` — MODIFY (FeaturedSlabs, Hero, ProjectUseSection)
- `src/index.css` — MAY MODIFY (add aspect-ratio utilities if needed)

## Steps

### Step 1: Create SlabImage component
- [ ] Create `src/components/SlabImage.tsx`
- [ ] Props: `src`, `alt`, `aspectRatio` (default "3/2"), `className`
- [ ] Container: `relative overflow-hidden border border-white/10`
- [ ] Image: `object-cover w-full h-full`
- [ ] Loading state: `bg-[var(--charcoal)] animate-pulse`
- [ ] Support both `<img>` (when src provided) and CSS texture fallback (when no src)
- [ ] Add `loading="lazy"` prop support
- [ ] Build passes `npm run build` and `npm run lint`

### Step 2: Create Lightbox component
- [ ] Create `src/components/Lightbox.tsx`
- [ ] Props: `isOpen`, `onClose`, `src`, `alt`
- [ ] Backdrop: `fixed inset-0 bg-[#1B1B1D]/95 z-[200]`
- [ ] Image container: `max-w-[90vw] max-h-[85vh]`
- [ ] Close button: top-right, X icon (lucide), white/70 hover white
- [ ] Escape key to close
- [ ] Click outside image to close
- [ ] Focus trap while open (useRef on container, tabIndex cycling)
- [ ] aria-modal="true", role="dialog", aria-label="Image preview"
- [ ] Focus returns to trigger on close

### Step 3: Update FeaturedSlabs section
- [ ] Import SlabImage into FeaturedSlabs
- [ ] Replace `.slab-card` CSS texture div with `<SlabImage>`
- [ ] Keep category label chip positioning (absolute top-4 left-4)
- [ ] Wire lightbox: click on slab image opens Lightbox with that slab's image
- [ ] Maintain existing grid: first card spans 2 cols on lg
- [ ] Ensure "Ask availability" link has 48px touch target (add py-2)

### Step 4: Update Hero showroom slab
- [ ] Import SlabImage into Hero
- [ ] Replace `.showroom-slab` CSS texture with `<SlabImage aspectRatio="4/3">`
- [ ] Keep inner frame structure (border border-white/12, flex flex-col justify-between)
- [ ] Keep text overlay positioning
- [ ] Mobile min-height preserved: 260px → 420px → 560px

### Step 5: Update ProjectUseSection cards
- [ ] Import SlabImage into ProjectUseSection
- [ ] Replace `.project-texture` with `<SlabImage>`
- [ ] Keep dark gradient overlay (`linear-gradient(to top, rgb(0 0 0 / 0.78), transparent)`)
- [ ] Keep text positioned at bottom

### Step 6: Testing & Verification
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] Mobile (390px): images scale correctly, no overflow
- [ ] Desktop (1440px): grid layouts intact
- [ ] Lightbox opens on slab click, closes on Escape/X/click-outside
- [ ] Focus trap works in lightbox
- [ ] No layout shift on image load
- [ ] CSS textures still render as fallback when no src provided

## Do NOT
- Do NOT delete existing CSS texture classes from index.css
- Do NOT change the overall grid layout structure
- Do NOT introduce rounded corners (keep sharp geometry)
- Do NOT use any icon library besides lucide-react
- Do NOT add external image CDN dependencies

## Must Update
- `.planning/STATE.md` — mark Phase 1 tasks complete

## Check If Affected
- `.planning/phases/01-slab-photography-gallery/PLAN.md`

## Git Commit Convention
Commit at step boundaries with prefix `MSM-001:`
Example: `MSM-001: Add SlabImage and Lightbox components`

## Amendments
---
