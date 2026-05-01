# CONCERNS.md — Known Issues & Risks

## 🔴 High Priority

### 1. Monolithic `App.tsx`
- **Issue:** All ~520 lines of components in one file. As phases add complexity (calculator, modal, lightbox), this will become unmaintainable.
- **Impact:** Difficult to navigate, review, and test. Higher risk of merge conflicts.
- **Mitigation:** Split into `src/sections/` and `src/components/` directories during Phase 1 or 2.

### 2. No Real Contact Information
- **Issue:** All contact links are placeholders (`#whatsapp-placeholder`, `tel:+910000000000`).
- **Impact:** Site is not functional for actual customer conversion.
- **Mitigation:** Phase 2 requires real business details from the owner.

### 3. CSS-Generated Textures Are Placeholders
- **Issue:** Stone textures are pure CSS gradients — they look good but don't represent real slabs.
- **Impact:** Customers can't evaluate actual stone appearance. Misleading for a stone supplier.
- **Mitigation:** Phase 1 requires sourcing real slab photography.

## 🟡 Medium Priority

### 4. No Testing Infrastructure
- **Issue:** Zero automated tests.
- **Impact:** Regressions likely as phases add features. Manual QA is slow and inconsistent.
- **Mitigation:** Add Vitest + React Testing Library in Phase 5 or as a standalone phase.

### 5. No SEO Foundation
- **Issue:** Missing meta tags, schema markup, sitemap, and analytics.
- **Impact:** Invisible to search engines. No data on visitor behavior.
- **Mitigation:** Phase 5 covers this comprehensively.

### 6. No Image Optimization Pipeline
- **Issue:** No WebP/AVIF generation, no responsive image sizing.
- **Impact:** Large images will slow page load when real photos are added.
- **Mitigation:** Configure Vite image optimization or add `vite-plugin-image-optimizer`.

### 7. Hero Headline Rendering Differences
- **Issue:** Mobile shows natural sentence flow; desktop shows dramatic 6-line stack. Two different headlines in one element.
- **Impact:** Slight maintenance burden. Content updates must be made in two places.
- **Mitigation:** Acceptable trade-off for the mobile UX improvement.

## 🟢 Low Priority

### 8. No PWA Features
- **Issue:** No service worker, no manifest, no offline capability.
- **Impact:** Minor — this is a brochure site, not an app.
- **Mitigation:** Add `manifest.json` in Phase 5.

### 9. Font Loading Could Be Optimized
- **Issue:** All 4 IBM Plex Sans weights are loaded upfront.
- **Impact:** Slight render-blocking potential.
- **Mitigation:** Preload critical weights, defer non-critical.

### 10. No Dark Mode Toggle
- **Issue:** Site is permanently dark-hero / light-sections.
- **Impact:** Minor UX limitation.
- **Mitigation:** Optional stretch in Phase 5 via `prefers-color-scheme`.

## Dependency Risks
- **Tailwind v4** is relatively new (Jan 2025). Some arbitrary value syntax may have edge cases.
- **React 19** — stable but newer patterns (e.g., `use` hook) not yet utilized.

---

## Post-Execution Notes (May 2026)

### What Was Resolved
- **Monolithic App.tsx (Concern #1):** Partially resolved. Components now live in `src/components/` (SlabImage, Lightbox, ContactModal, StoneCalculator, RecentProjects, Testimonials). `App.tsx` still imports and wires them — further splitting into `src/sections/` could help.
- **No Real Contact Info (Concern #2):** Infrastructure built. `src/config/contact.ts` centralizes all contact data. Placeholder values used until business owner provides real details.
- **CSS Textures (Concern #3):** `SlabImage` component supports both CSS texture fallback and real `<img>` source. Swapping to real photos requires only passing a `src` prop.
- **No SEO Foundation (Concern #5):** Fully resolved. Meta tags, Open Graph, Twitter Cards, Schema.org JSON-LD, sitemap.xml, robots.txt, and GA4 tracking all implemented.
- **No PWA Features (Concern #8):** Manifest.json added with theme colors matching the design system.

### New Concerns Discovered During Execution
- **Orchestrator workspace detection bug:** The Taskplane orchestrator failed to detect the git repository/workspace config, forcing manual sequential execution. Parallel agent execution was not possible.
- **ESLint `react-hooks/set-state-in-effect` rule:** ContactModal initially triggered cascading render warnings. Fixed by moving state resets to a `setTimeout` inside the effect cleanup path.
- **ESLint `react-refresh/only-export-components` rule:** Exporting `contactLinks` from `App.tsx` broke fast refresh. Fixed by extracting to `src/config/contact.ts`.
- **Google Maps iframe styling:** Default Google Maps colors clash with the dark luxury theme. Applied `grayscale(1) invert(0.9)` CSS filter to match the charcoal aesthetic.
- **Hero headline dual rendering:** The mobile/desktop split headline (natural sentence vs. 6-line stack) remains a maintenance burden. No clean refactor found during execution.

### Residual Risks (Still Active)
| # | Risk | Severity | Notes |
|---|------|----------|-------|
| 1 | **No real phone/WhatsApp number** | 🔴 High | All CTAs use `+910000000000`. IndiaMART/JustDial gate the real number. Site cannot convert customers until this is fixed. |
| 2 | No automated tests | 🟡 Medium | All 5 phases added zero tests. Manual QA only. |
| 3 | External image dependency | 🟡 Medium | 3 IndiaMART product images are hot-linked (`5.imimg.com`). If they expire or block hotlinking, slabs will fall back to CSS textures. Need to download and self-host. |
| 4 | No image optimization pipeline | 🟡 Medium | IndiaMART images are ~1000x1000 JPEGs, not WebP/AVIF. No srcset for responsive sizing. |
| 5 | No form backend | 🟡 Medium | ContactModal submits to `console.log` only. Need real endpoint or email service. |
| 6 | Font preloading not implemented | 🟢 Low | Could shave 100-200ms LCP. Deferred to future optimization. |
| 7 | GA4 placeholder ID | 🟢 Low | `G-XXXXXXXXXX` must be replaced with real tracking ID. |
| 8 | Google Search Console placeholder | 🟢 Low | Verification meta tag contains `YOUR_VERIFICATION_CODE`. |

### What Was Resolved in Latest Update (May 2026)
- **Real business data integrated:** Address (Pillar No 255, Attapur), GST (36CQWPK9792H1ZQ), turnover (₹1.5–5 Cr), employee count (up to 10), legal status (proprietorship), IndiaMART member since April 2015.
- **Real product inventory:** 5 verified products from IndiaMART with actual prices — Classic White Granite ₹200/sq ft (15mm), Far East Granite ₹180/sq ft (20mm), Ivory White Granite ₹125/sq ft (18mm), Asian Top Granite ₹120/sq ft (14–18mm), Mahogany Antique Marble ₹105/sq ft (17mm).
- **Real product images:** 3 IndiaMART product photos now live in hero, featured slabs, and recent projects. CSS texture fallback for 2 products without direct images.
- **Updated copy throughout:** Hero, FeaturedSlabs, RecentProjects, WhySection, TrustPillars all reference real products, real prices, and real business credentials.
- **Removed IndiaMART/JustDial external links from footer:** Only Instagram social link remains.

### Architecture Decisions Made
- **Contact config extracted:** `src/config/contact.ts` is now the single source of truth for all contact URLs, WhatsApp deep links, and phone numbers.
- **Event tracking utility:** `src/utils/trackEvent.ts` wraps `gtag()` with a safe fallback for environments where GA4 hasn't loaded.
- **Component hierarchy:** Sections that don't need shared state remain in `App.tsx`. Interactive components with internal state moved to `src/components/`.
- **WhatsApp message generation:** `getWhatsAppLink()` utility centralizes message encoding, ensuring consistent URL formatting across CTAs.

### What Worked Well
- **Tailwind v4 arbitrary values:** `bg-[#1B1B1D]/95`, `z-[200]`, `aspect-[4/3]` all compiled correctly.
- **CSS custom property fallback:** `SlabImage` gracefully falls back to CSS textures when no `src` is provided — zero visual regression.
- **Mobile-first breakpoints:** All new components (calculator, testimonials, projects) stacked cleanly at 390px without overflow.
- **Design system consistency:** Gold (`#8A7D4B`) and rust (`#A45D3D`) used consistently across all 5 phases. No color drift.
