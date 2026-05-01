# TESTING.md — Testing Status & Strategy

## Current State
**No tests exist.** Zero test coverage.

| Type | Status | Files |
|------|--------|-------|
| Unit tests | ❌ None | — |
| Integration tests | ❌ None | — |
| E2E tests | ❌ None | — |
| Visual regression | ❌ None | — |
| Accessibility audit | ❌ None | — |
| Performance audit | ❌ None | — |

## Manual QA Checklist (from AGENTS.md)
- [x] Mobile width ~390px — verified during mobile optimization
- [x] Desktop width ~1440px — verified
- [x] Hero headline and CTA buttons do not overflow — verified
- [x] Gallery cards and long text wrap cleanly — verified
- [x] Focus states remain visible — verified

## Recommended Testing Strategy

### Unit Tests (Jest + React Testing Library)
- Component rendering: `Header`, `Hero`, `SectionIntro`
- Mobile menu toggle behavior
- Form validation logic (Phase 2 callback form)
- Calculator math (Phase 3 sqft / cost computation)

### Integration Tests
- Navigation flow: hamburger → menu item → scroll to section
- WhatsApp link generation with pre-filled messages
- Quote builder accumulation and summary

### E2E Tests (Playwright)
- Homepage loads at multiple viewport sizes
- All anchor links scroll to correct sections
- Mobile menu opens/closes correctly
- CTA buttons navigate to correct external URLs

### Accessibility Tests (axe-core)
- Color contrast ratios (WCAG AA)
- Keyboard navigation through all interactive elements
- Screen reader compatibility for mobile menu

### Performance Tests (Lighthouse CI)
- Performance score ≥ 90
- Accessibility score ≥ 95
- Best Practices score ≥ 95
- SEO score ≥ 95

## Dependencies to Add (Phase 5)
- `vitest` — unit testing (Vite-native)
- `@testing-library/react` — component testing
- `@testing-library/jest-dom` — custom matchers
- `playwright` — E2E testing
- `@axe-core/react` — accessibility auditing
