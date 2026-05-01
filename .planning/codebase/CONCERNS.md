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
