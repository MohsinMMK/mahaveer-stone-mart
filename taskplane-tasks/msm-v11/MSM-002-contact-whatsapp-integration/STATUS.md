# MSM-002 — Live Contact & WhatsApp Integration

**Status:** ⏳ Not Started
**Review Level:** 2 (Plan + Code review)
**Size:** M

## Steps

### Step 1: Update contact config and WhatsApp links
**Status:** ⬜ Not Started
- [ ] Update contactLinks with real/structured data
- [ ] Implement wa.me deep links with pre-filled message
- [ ] Add tel: click-to-call
- [ ] Add context-aware WhatsApp messages per CTA

### Step 2: Build ContactModal component
**Status:** ⬜ Not Started
- [ ] Create src/components/ContactModal.tsx
- [ ] Backdrop: fixed inset-0 bg-[#1B1B1D]/90 z-[150]
- [ ] Modal card: centered, max-w-md, dark theme
- [ ] Form fields: Name, Phone, Preferred Time
- [ ] Input styling: dark theme, sharp corners, gold focus
- [ ] Validation: name required, phone 10 digits
- [ ] Error state with rust color
- [ ] Success state with gold CheckCircle
- [ ] Escape/click-outside to close
- [ ] Focus trap

### Step 3: Integrate modal into CTAs
**Status:** ⬜ Not Started
- [ ] Add "Request Callback" button to FinalCta
- [ ] Wire Header CTA to WhatsApp
- [ ] Wire slab card links to WhatsApp with stone context

### Step 4: Update Footer with Google Maps
**Status:** ⬜ Not Started
- [ ] Add Google Maps iframe embed
- [ ] Style: w-full h-[200px], border border-white/10
- [ ] Mobile: stacks below columns
- [ ] Add copy-to-clipboard for address

### Step 5: Testing & Verification
**Status:** ⬜ Not Started
- [ ] npm run build passes
- [ ] npm run lint passes
- [ ] WhatsApp links open correctly
- [ ] Phone CTA triggers tel:
- [ ] Modal validates and shows success
- [ ] Focus trap works
- [ ] Copy address works
- [ ] Works at 390px and 1440px

## Discoveries
| What | Where | Impact |
|------|-------|--------|
| | | |
