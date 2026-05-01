# STRUCTURE.md — Directory & File Layout

```
D:/Mahaveer Stone Mart/
├── .planning/                    # GSD planning artifacts
│   ├── PROJECT.md
│   ├── ROADMAP.md
│   └── phases/
│       ├── 01-slab-photography-gallery/PLAN.md
│       ├── 02-contact-whatsapp-integration/PLAN.md
│       ├── 03-stone-calculator-quote-builder/PLAN.md
│       ├── 04-testimonials-project-portfolio/PLAN.md
│       └── 05-seo-performance-analytics/PLAN.md
├── .pi/                          # Pi agent harness state
├── dist/                         # Build output (generated)
├── docs/
│   └── design-sources/           # Preserved reference designs
│       ├── ibm.DESIGN.md
│       ├── apple.DESIGN.md
│       └── lamborghini.DESIGN.md
├── public/
│   └── favicon.svg               # Site favicon
├── src/
│   ├── App.tsx                   # Main homepage component (~520 lines)
│   ├── index.css                 # Tailwind import + custom CSS (~400 lines)
│   ├── main.tsx                  # React root mount
│   └── assets/                   # Static assets (empty)
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── package-lock.json             # Lockfile
├── vite.config.ts                # Vite configuration
├── eslint.config.js              # ESLint configuration
├── tsconfig.json                 # TypeScript config
├── tsconfig.app.json             # TS app-specific config
├── tsconfig.node.json            # TS node-specific config
├── DESIGN.md                     # Visual design system
├── DESIGN_DECISION.md            # Design rationale (IBM + Apple + Lamborghini)
├── AGENTS.md                     # AI agent guidelines
└── .gitignore
```

## File Sizes (approximate)
| File | Lines | Role |
|------|-------|------|
| `src/App.tsx` | ~520 | All React components |
| `src/index.css` | ~400 | Tailwind + custom CSS |
| `src/main.tsx` | ~15 | React DOM mount |
| `index.html` | ~15 | HTML shell |
| `vite.config.ts` | ~15 | Vite config |
| `eslint.config.js` | ~20 | ESLint config |

## Key Observations
- **Monolithic App.tsx** — all components in one file. For Phase 3+ complexity, consider splitting into `src/components/` and `src/sections/`.
- **No component library** — all UI built from Tailwind utilities.
- **No tests directory** — zero test coverage.
