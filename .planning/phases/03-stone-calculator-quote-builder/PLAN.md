# Phase 3 — Stone Calculator & Quote Builder

## Goal
Add an interactive area calculator and quote builder between Categories and Trust Section.

## Design System Lock

### Palette (strict)
| Token | Hex | Usage |
|-------|-----|-------|
| Charcoal | `#1B1B1D` | Calculator card background |
| Stone BG | `#F3F3F0` | Page background |
| Gold | `#8A7D4B` | Result numbers, progress active step, focus rings |
| Rust | `#A45D3D` | Primary action buttons |
| White | `#FFFFFF` | Input text, labels on dark |

### Typography
- Section title: same as all section intros (`text-[2rem] sm:text-5xl`)
- Calculator label: `text-xs`, `font-semibold`, `uppercase`, `tracking-[0.22em]`, `text-white/55`
- Result numbers: `text-4xl sm:text-5xl`, `font-semibold`, `text-[var(--gold)]`
- Currency: `text-lg`, `text-white/60`

### Spacing
- Section shell: standard `section-shell` class
- Calculator card padding: `p-6 sm:p-10`
- Input gaps: `gap-4`
- Result panel gap: `gap-6`

### Borders
- Calculator card: `border border-white/10`
- Inputs: `border border-white/15`
- No rounded corners — sharp geometry throughout

---

## UI Components

### `StoneCalculator` Section
```
Layout (Desktop — side by side):
  ┌────────────────────────────┬────────────────────────────┐
  │  CALCULATE YOUR            │  LIVE PREVIEW              │
  │  REQUIREMENT               │                            │
  │                            │  ────────────────────────  │
  │  Step 1: Measure           │  Stone: Black Galaxy       │
  │  ┌──────────────────────┐  │  Finish: Polished          │
  │  │ Length [    ] ft     │  │  Thickness: 20mm           │
  │  │ Width  [    ] ft     │  │  Area: 45 sqft             │
  │  └──────────────────────┘  │                            │
  │                            │  Estimated Cost            │
  │  Step 2: Select Stone      │  ┌──────────────────────┐  │
  │  ┌──────────────────────┐  │  │  ₹ 67,500 – 81,000   │  │
  │  │ ▼ Black Galaxy       │  │  └──────────────────────┘  │
  │  └──────────────────────┘  │                            │
  │                            │  [Add to Quote]            │
  │  Step 3: Finish            │                            │
  │  ○ Polished  ○ Honed       │                            │
  │  ○ Leather                 │                            │
  │                            │                            │
  │  Step 4: Thickness         │                            │
  │  ○ 18mm  ○ 20mm  ○ 30mm   │                            │
  │                            │                            │
  │  [  Calculate  ]           │                            │
  └────────────────────────────┴────────────────────────────┘

Layout (Mobile — stacked):
  ┌────────────────────────────┐
  │  CALCULATE YOUR            │
  │  REQUIREMENT               │
  │                            │
  │  [All form fields          │
  │   stacked vertically]      │
  │                            │
  │  [  Calculate  ]           │
  │                            │
  │  ────────────────────────  │
  │  LIVE PREVIEW              │
  │  [Results displayed        │
  │   below form]              │
  └────────────────────────────┘
```

### Progress Steps
```
Style:
  - Horizontal row of 3 steps
  - Active step: text-[var(--gold)]
  - Inactive step: text-white/40
  - Connector line: 1px bg-white/20 between steps
  - Step numbers: 01, 02, 03 in monospace or regular
  - Mobile: steps wrap or stack vertically

Steps:
  01 Measure → 02 Select Stone → 03 Get Estimate
```

### Input Fields (Dark Theme)
```
Text Input:
  - bg-white/5
  - border border-white/15
  - text-white placeholder:text-white/30
  - focus: outline-none border-[var(--gold)]
  - px-4 py-3
  - rounded-none
  - w-full

Select Dropdown:
  - Same styling as text input
  - Options: bg-[var(--charcoal)] text-white
  - Custom arrow: lucide ChevronDown, text-white/50

Radio Group (Finish / Thickness):
  - Custom radio: size-5 border border-white/30
  - Checked: bg-[var(--gold)] border-[var(--gold)]
  - Label: text-sm text-white/80 ml-3
  - Layout: flex flex-wrap gap-4
```

### Result Panel
```
Structure:
  - Border-top: border-t border-white/10 (separator from form)
  - Padding-top: pt-6

Details List:
  - Each row: flex justify-between
  - Label: text-sm text-white/60
  - Value: text-sm text-white font-medium

Cost Display:
  - Label: "Estimated Cost" — eyebrow style (text-xs uppercase tracking-wide)
  - Range: "₹ 67,500 – 81,000"
    - Currency symbol: text-lg text-white/60
    - Numbers: text-4xl sm:text-5xl font-semibold text-[var(--gold)]
    - Dash: text-white/40
  - Note below: "*Final price depends on edge profile and installation." text-xs text-white/40

Add to Quote Button:
  - btn btn-rust w-full
  - Disabled until calculation is valid
```

### Quote Summary Panel (Accumulated)
```
Trigger: After clicking "Add to Quote" one or more times

Layout:
  - Appears below calculator or as a floating sidebar on desktop
  - bg-[var(--charcoal)] border border-white/10 p-6

Item List:
  ┌────────────────────────────────────┐
  │  YOUR QUOTE                        │
  │  ────────────────────────────────  │
  │  1. Kitchen Countertop             │
  │     Black Galaxy · Polished · 20mm │
  │     45 sqft · ₹ 67,500             │
  │  ────────────────────────────────  │
  │  2. Lobby Flooring                 │
  │     Steel Grey · Honed · 30mm      │
  │     120 sqft · ₹ 1,44,000          │
  │  ────────────────────────────────  │
  │  Total: ₹ 2,11,500                 │
  │                                    │
  │  [Send via WhatsApp]               │
  │  [Request Detailed Quote]          │
  └────────────────────────────────────┘

Total:
  - text-2xl font-semibold text-[var(--gold)]

Actions:
  - Primary: btn btn-rust w-full (WhatsApp)
  - Secondary: btn btn-ghost-dark w-full (callback modal from Phase 2)
```

---

## Tasks
- [ ] Create `src/components/StoneCalculator.tsx`
- [ ] Implement form state management (useState)
- [ ] Build calculator logic (sqft = length × width)
- [ ] Create per-stone rate mapping (Black Galaxy, Steel Grey, etc.)
- [ ] Implement finish and thickness modifiers
- [ ] Build live preview panel
- [ ] Create quote accumulator state
- [ ] Build quote summary panel
- [ ] Implement "Send via WhatsApp" with full itemized text
- [ ] Add input validation (positive numbers only)
- [ ] Mobile: stacked layout
- [ ] Desktop: side-by-side grid (calculator left, preview right)

## Rate Data Structure
```typescript
const stoneRates = {
  'Black Galaxy': { base: 1500, polished: 1.0, honed: 0.95, leather: 1.1 },
  'Steel Grey': { base: 1200, polished: 1.0, honed: 0.95, leather: 1.05 },
  // ... etc
}
const thicknessMultiplier = { '18mm': 0.9, '20mm': 1.0, '30mm': 1.3 }
```

## Verification
- [ ] Calculator computes sqft correctly
- [ ] Cost estimates update dynamically on change
- [ ] Multiple areas can be added to quote
- [ ] WhatsApp message contains itemized quote
- [ ] Form inputs are accessible
- [ ] Layout works at 390px and 1440px
- [ ] Build passes `npm run build` and `npm run lint`
