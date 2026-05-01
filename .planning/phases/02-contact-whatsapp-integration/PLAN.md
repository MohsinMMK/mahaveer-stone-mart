# Phase 2 — Live Contact & WhatsApp Integration

## Goal
Wire every CTA to real contact channels and add a functional callback request form.

## Design System Lock

### Palette (strict)
| Token | Hex | Usage |
|-------|-----|-------|
| Charcoal | `#1B1B1D` | Modal background, footer |
| Stone BG | `#F3F3F0` | Light sections |
| Gold | `#8A7D4B` | Labels, focus rings, secondary CTAs |
| Rust | `#A45D3D` | Primary CTAs, error text |
| White | `#FFFFFF` | Modal text, input text |

### Typography
- Modal title: `text-2xl sm:text-3xl`, `font-semibold`, `tracking-[-0.03em]`
- Labels: `text-xs`, `font-semibold`, `uppercase`, `tracking-[0.22em]`, `text-white/55`
- Input text: `text-base`, `text-white`
- Error text: `text-sm`, `text-[var(--rust)]`

### Spacing
- Modal padding: `p-6 sm:p-10`
- Input gaps: `gap-5`
- Form field internal: `gap-2` (label + input)

### Borders
- Modal: `border border-white/10`
- Inputs: `border border-white/20`, focus: `border-[var(--gold)]`
- No rounded corners on inputs — sharp geometry (Lamborghini influence)

---

## UI Components

### `ContactModal` Component (Request Callback)
```
Trigger:
  - Button or link that calls setIsOpen(true)
  - Could be added to FinalCta as "Request Callback" ghost button

Backdrop:
  - fixed inset-0 bg-[#1B1B1D]/90 z-[150]
  - Click outside modal to close
  - Escape key to close
  - Focus trap inside modal

Modal Card:
  - Centered: absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
  - Width: w-[calc(100vw-40px)] max-w-md
  - Background: bg-[var(--charcoal)]
  - Border: border border-white/10
  - Padding: p-6 sm:p-10

Header:
  - Title: "Request a Callback"
  - Subtitle: "We'll call you within 24 hours"
  - Close button: top-4 right-4, X icon, text-white/50 hover:text-white

Form Fields:
  ┌─────────────────────────────────┐
  │  YOUR NAME                      │ ← label
  │  ┌───────────────────────────┐  │
  │  │                           │  │ ← input
  │  └───────────────────────────┘  │
  │  YOUR PHONE NUMBER              │
  │  ┌───────────────────────────┐  │
  │  │                           │  │
  │  └───────────────────────────┘  │
  │  PREFERRED TIME                 │
  │  ┌───────────────────────────┐  │
  │  │ Morning / Afternoon / Eve │  │ ← select
  │  └───────────────────────────┘  │
  │                                 │
  │  [  Request Callback  ]         │ ← button
  └─────────────────────────────────┘

Input Styling:
  - Background: bg-white/5
  - Border: border border-white/20
  - Text: text-white placeholder:text-white/30
  - Focus: outline-none border-[var(--gold)]
  - Padding: px-4 py-3
  - Sharp corners: rounded-none

Select Styling:
  - Same as input
  - Custom dropdown arrow via background SVG or lucide ChevronDown
  - Options: bg-[var(--charcoal)] text-white

Error State:
  - Border: border-[var(--rust)]
  - Message below: text-sm text-[var(--rust)] mt-1

Submit Button:
  - Style: btn btn-gold w-full
  - Loading state: spinner (optional) + "Sending..."
  - Disabled state: opacity-50 cursor-not-allowed

Success State:
  - Gold Check icon (lucide CheckCircle) centered, size 48px
  - Title: "Request Received"
  - Message: "We'll call you soon."
  - Auto-close after 3 seconds or manual close button
```

### Updated Footer with Google Maps
```
Current Footer (3-column):
  ┌─────────────────┬─────────────┬──────────┐
  │ Brand + desc    │ Quick links │ Contact  │
  └─────────────────┴─────────────┴──────────┘

Updated Footer (4-column or stacked):
  ┌─────────────────┬─────────────┬──────────┬──────────────┐
  │ Brand + desc    │ Quick links │ Contact  │  [Map iframe]│
  └─────────────────┴─────────────┴──────────┴──────────────┘

Map:
  - Embedded Google Maps iframe
  - Width: 100%, height: 200px
  - Border: border border-white/10
  - Mobile: full-width below other columns
```

### WhatsApp Deep Link Format
```
https://wa.me/{phone}?text=Hi%20Mahaveer%20Stone%20Mart%2C%20I'm%20interested%20in...
```
- Pre-filled message should reference the page context (e.g., "I'm interested in Black Galaxy")
- URL-encode the message text

### Copy-to-Clipboard Button
```
Trigger: "Copy Address" next to showroom address
Feedback: Brief "Copied!" text in gold, 2-second duration
Icon: lucide Copy → Check on success
```

---

## Tasks
- [ ] Collect real business details (BLOCKER: user must provide)
- [ ] Update `contactLinks` object with real data
- [ ] Build `ContactModal` component with form validation
- [ ] Implement WhatsApp deep links with context-aware messages
- [ ] Add Google Maps embed to footer
- [ ] Add click-to-call (`tel:`) behavior
- [ ] Add copy-to-clipboard for address
- [ ] Implement form validation (name required, phone 10 digits)
- [ ] Add success/error states with design system colors
- [ ] Test all contact flows on mobile and desktop

## Verification
- [ ] WhatsApp CTA opens correct chat with pre-filled message
- [ ] Phone CTA initiates call on mobile
- [ ] Callback modal opens/closes smoothly
- [ ] Form validates empty fields and invalid phone numbers
- [ ] Success message displays after submission
- [ ] Google Maps renders correctly in footer
- [ ] Copy address works with visual feedback
- [ ] All contact methods work at 390px and 1440px
- [ ] Build passes `npm run build` and `npm run lint`
