# Roadmap — Mahaveer Stone Mart

## Milestone v1.1 — Homepage Experience Upgrade

Target: Transform the single-page homepage from a showroom preview into a fully functional, conversion-ready stone supplier destination while preserving the **Premium Quarry Gallery** design system.

---

## Phase 1 — Real Slab Photography Gallery
**Replace CSS textures with optimized real slab imagery.**

The current CSS-generated stone textures are elegant placeholders. This phase upgrades the Featured Slabs and Project Use sections to display real polished slab photography while preserving the dark-luxury gallery rhythm.

**Deliverables:**
- Source and optimize 6–8 high-resolution slab photographs (Black Galaxy, Steel Grey, River White, Kashmir White, Blue Pearl, Emerald Pearl)
- Implement responsive `<img>` with `srcset`, `sizes`, and `loading="lazy"` for below-fold images
- Add hover zoom / lightbox interaction on slab cards (click to enlarge)
- Replace `.slab-card` and `.project-texture` CSS backgrounds with `<img>` overlays using `object-fit: cover`
- Maintain the existing grid layout and border treatments (`border-white/10`, shadow layering)
- Add alt text and captions for accessibility

**Design constraints:**
- Preserve `aspect-ratio` containers so the gallery rhythm stays intact
- Keep the dark overlay gradient (`linear-gradient(to top, rgb(0 0 0 / 0.78), transparent)`) on project cards
- Use the existing `.showroom-slab` framing structure for the hero featured slab

---

## Phase 2 — Live Contact & WhatsApp Integration
**Connect every CTA to real channels.**

Currently all contact links are placeholders (`#whatsapp-placeholder`, `tel:+910000000000`). This phase wires every touchpoint to real, working contact methods.

**Deliverables:**
- Replace `contactLinks` object with real WhatsApp number, phone number, and showroom address
- Implement `https://wa.me/` deep links with pre-filled message templates ("Hi Mahaveer Stone Mart, I'm interested in...")
- Add a functional "Request Callback" modal form with name, phone, and preferred time fields
- Embed Google Maps iframe in the footer for showroom location (Hyderabad)
- Add click-to-call button behavior on mobile (`tel:` protocol)
- Copy-to-clipboard for address on "Visit Showroom" CTA
- Form validation with accessible error states (rust-colored error text, gold focus rings)

**Design constraints:**
- Modal uses `bg-[var(--charcoal)]` with `border-white/10` and `backdrop-blur-md`
- Form inputs: transparent background, `border-white/20`, white text, gold focus border
- Close button uses the existing `X` icon from lucide-react
- Success state shows a gold checkmark and confirmation message

---

## Phase 3 — Stone Calculator & Quote Builder
**Add an interactive tool for contractors and homeowners.**

A practical value-add that lets visitors estimate area, compare stone options, and request a structured quote — all without leaving the page.

**Deliverables:**
- New "Calculate Your Requirement" section between Categories and Trust Section
- Interactive calculator: input length × width (feet), select stone type, choose finish (polished / honed / leather), select thickness
- Live sqft calculation with per-sqft rate display
- Estimated cost range display (low-high based on stone selection)
- "Add to Quote" button that accumulates multiple rooms/areas
- Quote summary panel with itemized breakdown
- One-click "Send Quote via WhatsApp" that pre-fills the entire calculation

**Design constraints:**
- Calculator card uses `bg-[var(--charcoal)]` with `border-white/10`
- Input fields: `bg-white/5`, `border-white/15`, white text, gold focus state
- Result numbers use `text-[var(--gold)]` for emphasis
- Progress indicator shows steps: "Measure → Select Stone → Get Estimate"
- Mobile: stack inputs vertically with full-width fields
- Desktop: side-by-side layout with calculator left, live preview right

---

## Phase 4 — Testimonials & Project Portfolio
**Build trust with real social proof and completed work.**

This phase adds credibility content that speaks directly to builders, architects, and homeowners evaluating a stone supplier.

**Deliverables:**
- New "Recent Projects" section with 4–6 completed project cards (kitchen countertops, commercial lobbies, staircases, temple spaces)
- Each project card: project photo, stone used, location in Hyderabad, client type (homeowner / contractor / architect)
- New "What Our Clients Say" testimonial section with 3–4 review cards
- Testimonial card design: quote text, client name, project type, star rating
- Optional: video testimonial embed placeholder
- Add "As Seen In" or "Trusted By" logo strip for contractor/architect partnerships
- All content uses real Hyderabad project examples

**Design constraints:**
- Project cards use the existing `.category-card` pattern but with photography
- Hover state: overlay darkens, "View Project" text appears in gold
- Testimonials use `bg-white` with left border accent in `var(--gold)` (`border-l-4`)
- Quote marks use `text-[var(--gold)]` at large size (`text-6xl`)
- Star ratings use filled/unfilled gold stars from lucide-react (`Star`, `StarHalf`)
- Mobile: horizontal scroll for project cards or single-column stack

---

## Phase 5 — SEO, Performance & Analytics Foundation
**Make the site discoverable, fast, and measurable.**

The final phase lays the technical foundation for organic traffic and data-driven improvements.

**Deliverables:**
- Meta tags: title, description, Open Graph, Twitter Cards for all pages
- Schema.org structured data: `LocalBusiness`, `Product` (for stone categories), `FAQPage`
- Generate `sitemap.xml` and `robots.txt`
- Implement Google Analytics 4 tag (`gtag.js` via Vite plugin or direct script)
- Add Google Search Console verification meta tag placeholder
- Core Web Vitals optimization:
  - Preload critical fonts (IBM Plex Sans weights)
  - Inline critical CSS for above-the-fold hero
  - Defer non-critical JavaScript
- Image optimization: WebP/AVIF fallback, proper `width`/`height` to prevent CLS
- Add `manifest.json` for PWA-lite behavior (add-to-homescreen on mobile)
- Dark mode / light mode toggle (optional stretch): respect `prefers-color-scheme`

**Design constraints:**
- No visual changes to the existing design system
- SEO content uses the existing copy tone: practical, trustworthy, Hyderabad-specific
- OG image follows the hero design: dark charcoal background, gold accents, slab texture
- All technical changes are invisible to the user experience

---

## Dependency Chain

```
Phase 1 ──→ Phase 2 ──→ Phase 3 ──→ Phase 4 ──→ Phase 5
 (Visual)   (Convert)   (Tool)      (Trust)     (Growth)
```

- **Phase 2** depends on **Phase 1** because the quote builder and WhatsApp messages reference real slab names and images.
- **Phase 3** depends on **Phase 2** because the quote builder needs real contact endpoints to send quotes.
- **Phase 4** can run in parallel with **Phase 2–3** if testimonial content is available early.
- **Phase 5** should run last to optimize the complete page.

## Design System Preservation

All 5 phases must maintain:
- **Palette:** `#1B1B1D` charcoal, `#F3F3F0` stone bg, `#8A7D4B` gold, `#A45D3D` rust, `#FFFFFF` white
- **Typography:** IBM Plex Sans, tight tracking on headings (`-0.03em`), wide tracking on labels (`0.22em–0.36em`)
- **Spacing:** Mobile `88px 20px`, Tablet `108px 32px`, Desktop `128px 40px` section shells
- **Borders:** `1px` with `white/10` or `black/10` — never heavy shadows
- **CTAs:** `min-height: 48px`, rust for primary actions, gold for secondary, ghost for tertiary
- **Icons:** lucide-react only, `size={16–28}` depending on context
