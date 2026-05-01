# INTEGRATIONS.md — External Dependencies & Services

## Fonts
- **IBM Plex Sans** loaded via `@fontsource/ibm-plex-sans` npm package
  - Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold)
  - Self-hosted WOFF2/WOFF files generated at build time
  - No Google Fonts CDN dependency

## Icons
- **lucide-react** — all icons imported from this single package
  - No custom SVGs or icon fonts
  - No other icon library

## Contact Channels (Planned)
- **WhatsApp** — `https://wa.me/` deep links (pending real phone number)
- **Phone** — `tel:` protocol (pending real number)
- **Google Maps** — iframe embed planned for footer (pending real address)

## Analytics (Planned — Phase 5)
- **Google Analytics 4** — `gtag.js` integration
- **Google Search Console** — verification meta tag

## Build Tooling
- **Vite** handles:
  - Dev server with HMR
  - Production bundling with Rollup
  - CSS processing via Lightning CSS (Tailwind v4)
  - Asset optimization and hashing

## No Current Integrations
- No CMS or headless CMS
- No e-commerce platform
- No form backend (Formspree, Netlify Forms, etc.)
- No image CDN (Cloudinary, Imgix, etc.)
- No authentication provider
- No payment gateway
