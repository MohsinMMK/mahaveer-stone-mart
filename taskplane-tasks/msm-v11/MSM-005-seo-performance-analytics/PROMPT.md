# MSM-005 — SEO, Performance & Analytics Foundation

## Mission
Add comprehensive SEO metadata, structured data, performance optimizations, and analytics tracking. Zero visual changes to the existing design.

## Why
Without SEO and analytics, the site is invisible to search engines and unmeasurable. This phase makes the homepage discoverable and provides data for iterative improvement.

## Complexity
- Blast radius: 1 (meta tags, scripts, static files)
- Pattern novelty: 0 (standard SEO patterns)
- Security: 0
- Reversibility: 0 (metadata additions only)
- **Level: 1 (Plan review)**
- **Size: M (2-4 hours)**

## Dependencies
- **Task:** MSM-002 (trackEvent utility and WhatsApp CTA tracking)
- **Task:** MSM-003 (calculator event tracking)

## Context to Read First
- DESIGN.md — visual system for OG image design
- AGENTS.md — implementation rules
- index.html — current meta tags
- src/App.tsx — CTA locations for event tracking

## File Scope
- `index.html` — MODIFY (meta tags, schema, analytics scripts)
- `public/manifest.json` — NEW
- `public/robots.txt` — NEW
- `public/sitemap.xml` — NEW
- `src/utils/trackEvent.ts` — NEW
- `src/App.tsx` — MODIFY (add tracking to CTAs)
- `public/og-image.jpg` — NEW (placeholder reference)

## Steps

### Step 1: Meta tags and SEO foundation
- [ ] Update `index.html` `<title>`: "Mahaveer Stone Mart — Premium Granite & Natural Stone Supplier in Hyderabad"
- [ ] Add `<meta name="description">`: "Trusted granite, marble, and natural stone slabs for homes, builders, contractors, and architects in Hyderabad. Established 2017. 100+ slab varieties."
- [ ] Add `<meta name="keywords">`: "granite Hyderabad, marble supplier Hyderabad, stone slabs, kitchen countertop, flooring stone, black galaxy granite, wholesale stone Hyderabad"
- [ ] Add `<meta name="author" content="Mahaveer Stone Mart">`
- [ ] Add `<meta name="robots" content="index, follow">`
- [ ] Add Open Graph tags: og:type, og:title, og:description, og:url, og:image, og:locale="en_IN"
- [ ] Add Twitter Card tags: twitter:card="summary_large_image", twitter:title, twitter:description, twitter:image
- [ ] Add `<link rel="canonical" href="https://mahaveerstonemart.com">` (update when domain confirmed)
- [ ] Add Google Search Console verification meta tag placeholder

### Step 2: Schema.org structured data
- [ ] Add LocalBusiness JSON-LD script in `<head>`:
  ```json
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Mahaveer Stone Mart",
    "description": "Premium granite, marble, and natural stone supplier in Hyderabad.",
    "url": "https://mahaveerstonemart.com",
    "telephone": "+91-XXXXXXXXXX",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Hyderabad",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "09:00",
      "closes": "19:00"
    },
    "priceRange": "$$",
    "areaServed": { "@type": "City", "name": "Hyderabad" }
  }
  ```
- [ ] Add Product JSON-LD for each stone category (6 products)

### Step 3: Analytics tracking
- [ ] Add GA4 script to `index.html` `<head>` (use placeholder ID `G-XXXXXXXXXX`):
  ```html
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
  ```
- [ ] Create `src/utils/trackEvent.ts`:
  ```typescript
  export function trackEvent(eventName: string, params?: Record<string, string>) {
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as any).gtag('event', eventName, params);
    }
  }
  ```
- [ ] Add tracking to all CTAs in App.tsx:
  - WhatsApp CTA clicks — `trackEvent('whatsapp_click', { location: 'header'|'hero'|'slab'|'final_cta' })`
  - Phone CTA clicks — `trackEvent('phone_click')`
  - "View Slab Collection" — `trackEvent('view_collection')`
  - "Request Bulk Quote" — `trackEvent('bulk_quote')`
  - Mobile menu open — `trackEvent('menu_open')`
  - Slab "Ask availability" — `trackEvent('ask_availability', { stone: 'Black Galaxy' })`
  - Calculator "Add to Quote" — `trackEvent('calculator_add', { stone: '...' })`

### Step 4: Performance optimizations
- [ ] Add font preloading to `index.html`:
  ```html
  <link rel="preload" href="/assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2" as="font" type="font/woff2" crossorigin>
  ```
- [ ] Ensure all `<img>` tags have `width` and `height` attributes (prevents CLS)
- [ ] Add `loading="lazy"` to below-fold images
- [ ] Add `rel="preload" as="image"` for hero image (LCP element)

### Step 5: PWA and static files
- [ ] Create `public/manifest.json`:
  ```json
  {
    "name": "Mahaveer Stone Mart",
    "short_name": "MSM Stone",
    "description": "Premium granite and natural stone supplier in Hyderabad.",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#1B1B1D",
    "theme_color": "#1B1B1D",
    "icons": [
      { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
      { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
    ]
  }
  ```
- [ ] Create `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://mahaveerstonemart.com/sitemap.xml
  ```
- [ ] Create `public/sitemap.xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
      <loc>https://mahaveerstonemart.com/</loc>
      <lastmod>2026-05-01</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
    </url>
  </urlset>
  ```
- [ ] Add `<link rel="manifest" href="/manifest.json">` to `index.html`

### Step 6: Lighthouse audit and fix
- [ ] Run Lighthouse in Chrome DevTools
- [ ] Target scores: Performance ≥90, Accessibility ≥95, Best Practices ≥95, SEO ≥95
- [ ] Fix any score below target
- [ ] `npm run build` passes
- [ ] `npm run lint` passes

## Do NOT
- Do NOT change any visual styles or layouts
- Do NOT add visible UI elements (this phase is invisible)
- Do NOT remove existing meta tags (viewport, charset)

## Must Update
- `.planning/STATE.md` — mark Phase 5 tasks complete
- `.planning/codebase/INTEGRATIONS.md` — add GA4 and SEO tools

## Check If Affected
- `.planning/phases/05-seo-performance-analytics/PLAN.md`

## Git Commit Convention
Commit at step boundaries with prefix `MSM-005:`

## Amendments
---
