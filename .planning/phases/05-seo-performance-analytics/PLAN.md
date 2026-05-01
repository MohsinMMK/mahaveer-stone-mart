# Phase 5 — SEO, Performance & Analytics Foundation

## Goal
Make the site discoverable, fast, and measurable with zero visual disruption.

## Design System Lock
This phase is **invisible to users**. All changes are technical and must not alter the visual design.

---

## Technical UI/Metadata Specifications

### Meta Tags (`index.html`)
```html
<title>Mahaveer Stone Mart — Premium Granite & Natural Stone Supplier in Hyderabad</title>
<meta name="description" content="Trusted granite, marble, and natural stone slabs for homes, builders, contractors, and architects in Hyderabad. Established 2017. 100+ slab varieties.">
<meta name="keywords" content="granite Hyderabad, marble supplier Hyderabad, stone slabs, kitchen countertop, flooring stone, black galaxy granite, wholesale stone Hyderabad">
<meta name="author" content="Mahaveer Stone Mart">
<meta name="robots" content="index, follow">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:title" content="Mahaveer Stone Mart — Premium Granite & Natural Stone Supplier">
<meta property="og:description" content="Trusted granite, marble, and natural stone slabs for homes, builders, and architects in Hyderabad.">
<meta property="og:url" content="https://mahaveerstonemart.com"> <!-- update when domain confirmed -->
<meta property="og:image" content="/og-image.jpg"> <!-- create OG image following hero design -->
<meta property="og:locale" content="en_IN">

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Mahaveer Stone Mart">
<meta name="twitter:description" content="Premium granite and natural stone supplier in Hyderabad.">
<meta name="twitter:image" content="/og-image.jpg">

<!-- Canonical -->
<link rel="canonical" href="https://mahaveerstonemart.com">

<!-- Viewport (already exists) -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Schema.org JSON-LD
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Mahaveer Stone Mart",
  "description": "Premium granite, marble, and natural stone supplier in Hyderabad.",
  "url": "https://mahaveerstonemart.com",
  "telephone": "+91-XXXXXXXXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "...",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "...",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "...",
    "longitude": "..."
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "19:00"
  },
  "image": "https://mahaveerstonemart.com/og-image.jpg",
  "priceRange": "$$",
  "areaServed": {
    "@type": "City",
    "name": "Hyderabad"
  }
}
</script>
```

### Product Schema (for each stone category)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Black Galaxy Granite",
  "description": "Premium black granite with gold flecks for countertops and lobbies.",
  "brand": { "@type": "Brand", "name": "Mahaveer Stone Mart" },
  "offers": {
    "@type": "AggregateOffer",
    "lowPrice": "1200",
    "highPrice": "1800",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock"
  }
}
</script>
```

### OG Image Design Spec
```
Dimensions: 1200×630px
Background: #1B1B1D (charcoal)
Texture: subtle CSS stone texture overlay
Text: "Mahaveer Stone Mart" — white, IBM Plex Sans, large
Accent: gold line or label below
Optional: small slab image or texture detail
No stock photos — keep it premium and minimal
```

### PWA Manifest (`public/manifest.json`)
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

### Google Analytics 4
```html
<!-- In index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Event Tracking
Track these interactions:
- WhatsApp CTA clicks
- Phone CTA clicks
- "View Slab Collection" click
- "Request Bulk Quote" click
- Mobile menu open
- Slab card "Ask availability" clicks
- Callback form submission (Phase 2)
- Calculator "Add to Quote" (Phase 3)

```typescript
// Utility function
trackEvent(eventName: string, params?: Record<string, string>) {
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, params);
  }
}
```

### Performance Optimizations

#### Font Preloading
```html
<!-- In index.html <head> -->
<link rel="preload" href="/assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2" as="font" type="font/woff2" crossorigin>
```

#### Image Optimization Checklist
- [ ] Add `width` and `height` attributes to all `<img>` tags (prevents CLS)
- [ ] Use `srcset` with WebP/AVIF fallbacks
- [ ] Lazy load below-fold images: `loading="lazy"`
- [ ] Preload hero image (LCP element): `rel="preload" as="image"`

#### Critical CSS (Optional)
- Inline above-the-fold styles for hero section
- Defer non-critical CSS loading
- Or rely on Vite's built-in CSS splitting

### `robots.txt`
```
User-agent: *
Allow: /
Sitemap: https://mahaveerstonemart.com/sitemap.xml
```

### `sitemap.xml`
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

---

## Tasks
- [ ] Add all meta tags to `index.html`
- [ ] Create JSON-LD Schema.org markup for LocalBusiness
- [ ] Create JSON-LD Product markup for stone categories
- [ ] Design and generate OG image (1200×630)
- [ ] Create `public/manifest.json`
- [ ] Add Google Analytics 4 script
- [ ] Implement `trackEvent` utility
- [ ] Add event tracking to all CTAs
- [ ] Add font preloading
- [ ] Ensure all images have width/height
- [ ] Add `loading="lazy"` to below-fold images
- [ ] Generate `robots.txt`
- [ ] Generate `sitemap.xml`
- [ ] Run Lighthouse audit and fix scores below 90
- [ ] Add Google Search Console verification meta tag

## Lighthouse Targets
| Category | Target |
|----------|--------|
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |

## Verification
- [ ] Meta tags render in page source
- [ ] Schema.org validates in Google's Rich Results Test
- [ ] `sitemap.xml` and `robots.txt` accessible at root
- [ ] GA4 events fire on CTA clicks (check Realtime report)
- [ ] Lighthouse scores meet targets
- [ ] No CLS on initial page load
- [ ] Fonts preload correctly (Network tab)
- [ ] Build passes `npm run build` and `npm run lint`
