import { describe, it, expect, vi, beforeEach } from 'vitest'
import { trackEvent } from '../trackEvent'

describe('trackEvent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.gtag = vi.fn()
    window.dataLayer = []
  })

  it('calls gtag with event name and params when gtag exists', () => {
    trackEvent('whatsapp_click', { location: 'header' })
    expect(window.gtag).toHaveBeenCalledWith('event', 'whatsapp_click', { location: 'header' })
  })

  it('calls gtag with only event name when no params provided', () => {
    trackEvent('menu_open')
    expect(window.gtag).toHaveBeenCalledWith('event', 'menu_open', undefined)
  })

  it('does not throw when gtag is undefined', () => {
    window.gtag = undefined
    expect(() => trackEvent('test_event')).not.toThrow()
  })

  it('does not throw in SSR environment (window undefined)', () => {
    const originalWindow = globalThis.window
    // @ts-expect-error testing SSR
    globalThis.window = undefined
    expect(() => trackEvent('test_event')).not.toThrow()
    globalThis.window = originalWindow
  })
})