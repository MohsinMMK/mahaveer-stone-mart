import { vi } from 'vitest'
import '@testing-library/jest-dom'

// Mock gtag for analytics tests
Object.defineProperty(window, 'gtag', {
  writable: true,
  value: vi.fn(),
})

Object.defineProperty(window, 'dataLayer', {
  writable: true,
  value: [],
})