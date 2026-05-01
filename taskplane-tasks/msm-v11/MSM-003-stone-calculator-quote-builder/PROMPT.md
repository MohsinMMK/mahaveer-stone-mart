# MSM-003 — Stone Calculator & Quote Builder

## Mission
Add an interactive area calculator between Categories and Trust Section. Users input dimensions, select stone/finish/thickness, see live cost estimate, and accumulate a multi-item quote sent via WhatsApp.

## Why
A practical value-add for contractors and homeowners that drives engagement and qualified WhatsApp leads.

## Complexity
- Blast radius: 2 (new section + state management)
- Pattern novelty: 2 (new interactive pattern for this codebase)
- Security: 0
- Reversibility: 1 (isolated section, easy to remove)
- **Level: 2 (Plan + Code review)**
- **Size: M (2-4 hours)**

## Dependencies
- **Task:** MSM-002 (WhatsApp deep link structure must exist for quote sending)

## Context to Read First
- DESIGN.md — visual system
- AGENTS.md — implementation rules
- src/App.tsx — current section order and structure
- .planning/phases/03-stone-calculator-quote-builder/PLAN.md — detailed UI specs

## File Scope
- `src/components/StoneCalculator.tsx` — NEW
- `src/App.tsx` — MODIFY (insert section between Categories and TrustSection)
- `src/index.css` — MAY MODIFY (calculator-specific utilities)

## Steps

### Step 1: Create calculator data and logic
- [ ] Create rate data structure in component:
```typescript
const stoneRates = {
  'Black Galaxy': { base: 1500, polished: 1.0, honed: 0.95, leather: 1.1 },
  'Steel Grey': { base: 1200, polished: 1.0, honed: 0.95, leather: 1.05 },
  'River White': { base: 1300, polished: 1.0, honed: 0.95, leather: 1.05 },
  'Kashmir White': { base: 1100, polished: 1.0, honed: 0.95, leather: 1.0 },
  'Blue Pearl': { base: 1800, polished: 1.0, honed: 0.95, leather: 1.1 },
  'Emerald Pearl': { base: 2000, polished: 1.0, honed: 0.95, leather: 1.1 },
}
const thicknessMultiplier = { '18mm': 0.9, '20mm': 1.0, '30mm': 1.3 }
```
- [ ] Implement sqft calculation: `length * width`
- [ ] Implement cost range: `(sqft * base * finish * thickness)` for low and high estimates (+/- 10%)

### Step 2: Build calculator UI (dark theme)
- [ ] Create `src/components/StoneCalculator.tsx`
- [ ] Section intro: eyebrow "Calculate Your Requirement", title, copy
- [ ] Progress steps: "01 Measure → 02 Select Stone → 03 Get Estimate" (gold active, white/40 inactive)
- [ ] Form inputs (dark theme):
  - Length [number] ft, Width [number] ft — `bg-white/5`, `border-white/15`, `text-white`, gold focus
  - Stone select dropdown — same styling
  - Finish radio group: Polished / Honed / Leather
  - Thickness radio group: 18mm / 20mm / 30mm
  - All inputs: `rounded-none`, sharp geometry
- [ ] Radio custom styling: unchecked `border-white/30`, checked `bg-[var(--gold)] border-[var(--gold)]`
- [ ] "Calculate" button: `btn btn-rust`

### Step 3: Build live preview panel
- [ ] Desktop: side-by-side grid (calculator left, preview right)
- [ ] Mobile: stacked (preview below calculator)
- [ ] Preview shows: selected stone, finish, thickness, area in sqft
- [ ] Cost display: "Estimated Cost" eyebrow + large gold numbers `text-4xl sm:text-5xl`
  - Format: `₹ 67,500 – 81,000` (currency in white/60, numbers in gold)
  - Note: "*Final price depends on edge profile and installation." in text-xs text-white/40
- [ ] "Add to Quote" button: `btn btn-gold`, disabled until valid calculation

### Step 4: Build quote accumulator
- [ ] State: array of quote items `{ id, name, stone, finish, thickness, sqft, costLow, costHigh }`
- [ ] Quote summary panel: `bg-[var(--charcoal)] border border-white/10 p-6`
- [ ] Item list with remove button per item
- [ ] Total: `text-2xl font-semibold text-[var(--gold)]`
- [ ] "Send via WhatsApp" button: pre-fills full itemized quote text
- [ ] "Request Detailed Quote" button: opens ContactModal from MSM-002

### Step 5: Insert section and test
- [ ] Insert `<StoneCalculator />` between `<Categories />` and `<TrustSection />` in App.tsx
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] Calculator computes correctly for all stone/finish/thickness combos
- [ ] Cost updates dynamically on any input change
- [ ] Multiple items accumulate correctly
- [ ] WhatsApp message contains full itemized quote
- [ ] Layout works at 390px and 1440px
- [ ] No visual regression in surrounding sections

## Do NOT
- Do NOT use any external calculator library
- Do NOT add backend API calls
- Do NOT use rounded corners on inputs
- Do NOT change existing section order beyond inserting calculator

## Must Update
- `.planning/STATE.md` — mark Phase 3 tasks complete

## Check If Affected
- `.planning/phases/03-stone-calculator-quote-builder/PLAN.md`

## Git Commit Convention
Commit at step boundaries with prefix `MSM-003:`

## Amendments
---
