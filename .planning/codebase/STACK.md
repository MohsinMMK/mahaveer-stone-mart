# STACK.md — Technology Stack

## Runtime
- **Node.js** v25.9.0
- **npm** 11.12.1

## Framework
- **React** 19.2.5 — UI library
- **TypeScript** 6.0.3 — type safety
- **Vite** 8.0.10 — build tool and dev server

## Styling
- **Tailwind CSS** v4.2.4 — utility-first CSS (via `@tailwindcss/vite` plugin)
- **@fontsource/ibm-plex-sans** 5.2.8 — self-hosted font (weights 300, 400, 500, 600)
- CSS custom properties for design tokens (`--charcoal`, `--stone-bg`, `--gold`, `--rust`)

## Icons
- **lucide-react** 1.14.0 — icon library (Menu, X, ArrowRight, MessageCircle, Phone, MapPin, Check, Building2, Sparkles, Ruler, Truck)

## Linting
- **ESLint** 10.2.1 with `@eslint/js` 10.0.1
- **typescript-eslint** 8.59.1
- **eslint-plugin-react-hooks** 7.1.1
- **eslint-plugin-react-refresh** 0.5.2

## Build Output
- Static site to `dist/` (SPA, single HTML entry)
- No SSR, no hydration framework

## Notable Absences
- No state management library (local `useState` only)
- No routing library (single-page anchor navigation)
- No testing framework
- No CI/CD configuration
- No backend/API integration
