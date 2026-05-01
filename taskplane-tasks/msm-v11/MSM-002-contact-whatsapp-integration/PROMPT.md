# MSM-002 — Live Contact & WhatsApp Integration

## Mission
Wire every CTA to real contact channels and add a functional "Request Callback" modal form. All styling must follow the Premium Quarry Gallery dark-luxury design system.

## Why
Currently all contact links are placeholders. This phase makes the site actually functional for customer conversion while the business owner provides real details.

## Complexity
- Blast radius: 2 (multiple CTAs + modal + footer)
- Pattern novelty: 1 (standard modal pattern)
- Security: 0
- Reversibility: 1 (easy to revert placeholders)
- **Level: 2 (Plan + Code review)**
- **Size: M (2-4 hours)**

## Dependencies
- **None**

## Context to Read First
- DESIGN.md — visual system
- AGENTS.md — implementation rules
- src/App.tsx — current contactLinks object and CTA locations

## File Scope
- `src/components/ContactModal.tsx` — NEW
- `src/App.tsx` — MODIFY (contactLinks, Header, FinalCta, Footer)
- `src/index.css` — MAY MODIFY (modal backdrop styles)

## Steps

### Step 1: Update contact config and WhatsApp links
- [ ] Update `contactLinks` object with real data (use placeholders if business hasn't provided yet, but structure for real data)
- [ ] Implement `https://wa.me/` deep links with pre-filled message: `Hi Mahaveer Stone Mart, I'm interested in your stone collection.`
- [ ] Add `tel:` click-to-call on phone CTAs
- [ ] Add context-aware WhatsApp messages (e.g., from slab card: "Hi, I'm interested in Black Galaxy availability")

### Step 2: Build ContactModal component
- [ ] Create `src/components/ContactModal.tsx`
- [ ] Backdrop: `fixed inset-0 bg-[#1B1B1D]/90 z-[150]`
- [ ] Modal card: centered, `w-[calc(100vw-40px)] max-w-md`, `bg-[var(--charcoal)]`, `border border-white/10`, `p-6 sm:p-10`
- [ ] Header: "Request a Callback" title + subtitle + X close button
- [ ] Form fields: Name (text), Phone (tel), Preferred Time (select: Morning/Afternoon/Evening)
- [ ] Input styling: `bg-white/5`, `border border-white/20`, `text-white`, `placeholder:text-white/30`, `focus:border-[var(--gold)]`, `rounded-none`, `px-4 py-3`
- [ ] Validation: Name required, Phone 10 digits minimum
- [ ] Error state: `border-[var(--rust)]` + `text-sm text-[var(--rust)]` message
- [ ] Submit button: `btn btn-gold w-full`
- [ ] Success state: gold CheckCircle icon + "Request Received" + "We'll call you soon." + auto-close after 3s
- [ ] Escape key to close, click outside to close
- [ ] Focus trap inside modal
- [ ] aria-modal, role="dialog"

### Step 3: Integrate modal into CTAs
- [ ] Add "Request Callback" ghost button to FinalCta section (next to WhatsApp/Call/Visit)
- [ ] Wire Header CTA to WhatsApp with short text
- [ ] Wire all slab card "Ask availability" links to WhatsApp with stone name context

### Step 4: Update Footer with Google Maps
- [ ] Add Google Maps iframe embed in footer (use placeholder location if address not confirmed)
- [ ] Map styling: `w-full h-[200px]`, `border border-white/10`
- [ ] Mobile: map stacks below other footer columns
- [ ] Add "Copy Address" button with copy-to-clipboard and "Copied!" feedback (gold text, 2s duration)

### Step 5: Testing & Verification
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] WhatsApp CTA opens correct wa.me link with pre-filled message
- [ ] Phone CTA triggers `tel:` on mobile
- [ ] Callback modal opens, validates, shows success
- [ ] Modal closes on Escape, X, click-outside
- [ ] Focus trap works in modal
- [ ] Copy address works with visual feedback
- [ ] All contact methods work at 390px and 1440px
- [ ] No visual regression in existing sections

## Do NOT
- Do NOT use any form backend service (Formspree, etc.) — form submits to console.log for now
- Do NOT add external CSS libraries
- Do NOT change existing section layouts
- Do NOT use rounded corners on inputs (keep sharp geometry)

## Must Update
- `.planning/STATE.md` — mark Phase 2 tasks complete

## Check If Affected
- `.planning/phases/02-contact-whatsapp-integration/PLAN.md`

## Git Commit Convention
Commit at step boundaries with prefix `MSM-002:`

## Amendments
---
