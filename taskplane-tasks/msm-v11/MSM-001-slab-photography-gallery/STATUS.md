# MSM-001 — Real Slab Photography Gallery

**Status:** ⏳ Not Started
**Review Level:** 2 (Plan + Code review)
**Size:** M

## Steps

### Step 1: Create SlabImage component
**Status:** ⬜ Not Started
- [ ] Create `src/components/SlabImage.tsx`
- [ ] Props: src, alt, aspectRatio, className, lazy
- [ ] Container: relative overflow-hidden border border-white/10
- [ ] Image: object-cover w-full h-full
- [ ] Loading state: bg-[var(--charcoal)] animate-pulse
- [ ] CSS texture fallback when no src provided
- [ ] Build passes

### Step 2: Create Lightbox component
**Status:** ⬜ Not Started
- [ ] Create `src/components/Lightbox.tsx`
- [ ] Backdrop: fixed inset-0 bg-[#1B1B1D]/95 z-[200]
- [ ] Image container: max-w-[90vw] max-h-[85vh]
- [ ] Close button with X icon
- [ ] Escape key to close
- [ ] Click outside to close
- [ ] Focus trap
- [ ] aria-modal, role="dialog"

### Step 3: Update FeaturedSlabs section
**Status:** ⬜ Not Started
- [ ] Import SlabImage into FeaturedSlabs
- [ ] Replace slab-card CSS texture with SlabImage
- [ ] Wire lightbox click handler
- [ ] Keep category label chip positioning
- [ ] Ensure 48px touch target on "Ask availability"

### Step 4: Update Hero showroom slab
**Status:** ⬜ Not Started
- [ ] Import SlabImage into Hero
- [ ] Replace showroom-slab texture with SlabImage
- [ ] Keep inner frame structure
- [ ] Preserve mobile min-height breakpoints

### Step 5: Update ProjectUseSection cards
**Status:** ⬜ Not Started
- [ ] Import SlabImage into ProjectUseSection
- [ ] Replace project-texture with SlabImage
- [ ] Keep dark gradient overlay
- [ ] Keep bottom text positioning

### Step 6: Testing & Verification
**Status:** ⬜ Not Started
- [ ] npm run build passes
- [ ] npm run lint passes
- [ ] Mobile (390px): no overflow
- [ ] Desktop (1440px): grids intact
- [ ] Lightbox opens/closes correctly
- [ ] Focus trap works
- [ ] No layout shift
- [ ] CSS fallback works

## Discoveries
| What | Where | Impact |
|------|-------|--------|
| | | |
