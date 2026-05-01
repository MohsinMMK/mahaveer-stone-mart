# Phase 1 — Real Slab Photography Gallery

## Goal
Replace CSS-generated stone textures with optimized real slab photographs while preserving the Premium Quarry Gallery visual rhythm.

## Design System Lock

### Palette (strict)
| Token | Hex | Usage |
|-------|-----|-------|
| Charcoal | `#1B1B1D` | Lightbox backdrop, dark overlays |
| Stone BG | `#F3F3F0` | Section backgrounds |
| Gold | `#8A7D4B` | Labels, hover accents, focus rings |
| Rust | `#A45D3D` | Primary CTA buttons |
| White | `#FFFFFF` | Text on dark, card borders |

### Typography
- IBM Plex Sans throughout
- Section titles: `text-[2rem] sm:text-5xl`, `font-semibold`, `tracking-[-0.03em]`, `leading-tight`
- Card labels: `text-xs`, `font-semibold`, `uppercase`, `tracking-[0.22em]`
- Body copy: `text-sm sm:text-base`, `leading-6 sm:leading-7`, `text-black/62`

### Spacing
- Section shell: `padding: 88px 20px` mobile → `108px 32px` tablet → `128px 40px` desktop
- Card gaps: `gap-5` for grids
- Card internal padding: `p-6`

### Borders & Shadows
- Image card borders: `border border-white/10`
- No heavy shadows — keep restraint (Apple influence)
- Hover: subtle scale or overlay reveal, never flashy

---

## UI Components

### `SlabImage` Component
```
Props:
  src: string           // image URL
  alt: string           // descriptive alt text
  sizes?: string        // responsive sizes attribute
  lazy?: boolean        // loading="lazy" (default true)
  aspectRatio?: string  // "4/3" | "3/2" | "16/9" | "1/1"

Styling:
  - Container: relative, overflow-hidden, border border-white/10
  - Image: object-cover, w-full, h-full
  - Loading state: bg-[var(--charcoal)] animate-pulse placeholder
  - Aspect ratio via Tailwind: aspect-[ratio] or inline style
```

### `Lightbox` Component
```
Behavior:
  - Opens on slab card click
  - Escape key or X button to close
  - Click outside image to close
  - Traps focus while open

Styling:
  - Backdrop: fixed inset-0 bg-[#1B1B1D]/95 z-[200]
  - Image container: max-w-[90vw] max-h-[85vh]
  - Close button: top-4 right-4, text-white/70 hover:text-white
  - Caption below image: text-sm text-white/60, centered
  - Navigation arrows (if multi-image): absolute left/right, gold hover

Accessibility:
  - aria-modal="true"
  - role="dialog"
  - aria-label="Image preview"
  - Focus returns to trigger on close
```

### Updated `FeaturedSlabs` Section
```
Grid:
  - Mobile: 1 column
  - Tablet: 2 columns (first card spans 2 cols)
  - Desktop: 3 columns (first card spans 2 cols)

Card Structure:
  ┌─────────────────────────────┐
  │  [SlabImage aspect="3/2"]   │
  │  ┌──────────────────────┐   │
  │  │ Category label chip  │   │
  │  └──────────────────────┘   │
  └─────────────────────────────┘
  ┌─────────────────────────────┐
  │  Slab Name          Ask →   │
  │  Best use description       │
  └─────────────────────────────┘

Category Label Chip:
  - Position: absolute top-4 left-4
  - Style: border border-white/20 bg-black/35 px-3 py-2
  - Text: text-xs uppercase tracking-[0.22em] text-white/80 backdrop-blur

Footer Link:
  - "Ask availability" with ArrowRight icon
  - Style: text-sm font-semibold text-[var(--rust)]
  - Touch target: min-height 48px (add py-2)
```

### Updated `Hero` Showroom Slab
```
Structure:
  ┌────────────────────────────────────────┐
  │  [SlabImage aspect="4/3" min-h-260px]  │
  │  ┌──────────────────────────────────┐  │
  │  │ Polished Granite      01/Gallery │  │
  │  │                                  │  │
  │  │ Featured texture                 │  │
  │  │ Black Galaxy                     │  │
  │  │ Description paragraph...         │  │
  │  └──────────────────────────────────┘  │
  └────────────────────────────────────────┘

Frame:
  - Outer: border border-white/10 p-5 shadow-2xl
  - Inner: border border-white/12 p-6 flex flex-col justify-between
  - Mobile min-height: 260px → 420px tablet → 560px desktop
```

### Updated `ProjectUseSection` Cards
```
Structure:
  ┌──────────────────────────────┐
  │  [SlabImage aspect="4/3"]    │
  │  ┌────────────────────────┐  │
  │  │ Dark gradient overlay  │  │
  │  │                        │  │
  │  │ Project Use Title      │  │
  │  │ Description text       │  │
  │  └────────────────────────┘  │
  └──────────────────────────────┘

Overlay:
  - linear-gradient(to top, rgb(0 0 0 / 0.78), rgb(0 0 0 / 0.18))
  - Text positioned at bottom with relative z-10
```

---

## Tasks
- [ ] Create `src/components/SlabImage.tsx` with lazy loading and aspect ratio
- [ ] Create `src/components/Lightbox.tsx` with focus trap and keyboard nav
- [ ] Update `FeaturedSlabs` to use `SlabImage` + lightbox trigger
- [ ] Update `Hero` showroom slab to use `SlabImage`
- [ ] Update `ProjectUseSection` to use `SlabImage`
- [ ] Add responsive `srcset` and `sizes` attributes
- [ ] Generate WebP fallbacks for all images (Phase 5 optimization)
- [ ] Write descriptive alt text for every image
- [ ] Maintain existing grid layouts and border treatments

## Image Placeholder Strategy
Until real photos arrive:
- Use existing CSS textures as `background-image` on a div inside `SlabImage`
- When real photo URL is provided, swap to `<img>` tag
- Document exact image specs needed: 1200×800px minimum, WebP preferred

## Verification
- [ ] All 6 slab cards display images (CSS fallback or real)
- [ ] Hero featured slab shows framed image
- [ ] Project cards show images with dark overlay
- [ ] Images lazy-load correctly (Network tab)
- [ ] Lightbox opens, closes, and traps focus
- [ ] No layout shift (CLS) on image load
- [ ] Mobile: images scale correctly, no overflow
- [ ] Build passes `npm run build` and `npm run lint`
