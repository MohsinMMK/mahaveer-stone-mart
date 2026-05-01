# CONVENTIONS.md — Code Conventions & Patterns

## TypeScript
- Strict mode enabled
- All components typed implicitly (React infers JSX return types)
- Props typed with inline interfaces (e.g., `SectionIntro` props)
- `type: "module"` in package.json — ES modules throughout

## Component Patterns
- **Function components** only — no class components
- **Named exports** for sections, **default export** for App
- Props destructured inline in function signature
- `aria-hidden="true"` on decorative icons
- `aria-label` on interactive elements without visible text

## Tailwind Usage
- **Mobile-first** breakpoints: base = mobile, `sm:`, `lg:` layer up
- Custom utilities in `index.css`: `.section-shell`, `.eyebrow`, `.btn`, `.nav-link`
- CSS custom properties for theme tokens in `:root`
- Arbitrary values used sparingly: `text-[clamp(...)]`, `bg-[#1b1b1d]`

## CSS Architecture (`index.css`)
- Tailwind `@import` at top
- `:root` custom properties next
- Base styles (`html`, `body`, `a`, `button`)
- Component utility classes (`.section-shell`, `.btn`, `.eyebrow`)
- Texture classes (`.slab-black-galaxy`, `.slab-steel-grey`, etc.)
- Responsive overrides at bottom (`@media` blocks)

## Naming Conventions
- React components: PascalCase (`Header`, `FeaturedSlabs`, `SectionIntro`)
- CSS classes: kebab-case (`.hero-stone`, `.showroom-slab`, `.category-card`)
- Constants: UPPER_SNAKE for truly static, camelCase for data arrays
- Texture CSS vars: `--stone-texture` (set per `.slab-*` class)

## Accessibility Patterns
- `min-height: 48px` on all buttons and touch targets
- `focus-visible` outlines with rust color + 4px offset
- Semantic HTML: `header`, `nav`, `section`, `article`, `footer`
- `aria-label` on navigation links and icon-only buttons
- Mobile menu: `aria-expanded`, `aria-controls`, Escape key to close
- `-webkit-tap-highlight-color: transparent` on interactive elements

## Content Patterns
- Section intros use reusable `SectionIntro` component
- Content arrays defined as module-level constants (slabs, categories, etc.)
- Contact links centralized in `contactLinks` object
