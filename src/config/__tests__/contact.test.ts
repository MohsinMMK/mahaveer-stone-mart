import { describe, it, expect } from 'vitest'
import {
  contactLinks,
  businessAddress,
  businessDetails,
  realProducts,
  getWhatsAppLink,
} from '../contact'

describe('contact config', () => {
  it('has placeholder phone numbers', () => {
    expect(contactLinks.call).toBe('tel:+910000000000')
    expect(contactLinks.whatsapp).toContain('910000000000')
  })

  it('has real business address', () => {
    expect(businessAddress.full).toContain('Attapur')
    expect(businessAddress.full).toContain('Hyderabad')
    expect(businessAddress.pincode).toBe('500048')
  })

  it('has valid GST number', () => {
    expect(businessDetails.gst).toMatch(/^\d{2}[A-Z]{5}\d{4}[A-Z]\d[A-Z]\w$/)
  })

  it('has correct establishment year', () => {
    expect(businessDetails.established).toBe(2017)
  })

  it('has real products with prices', () => {
    expect(realProducts.length).toBeGreaterThanOrEqual(3)
    realProducts.forEach((product) => {
      expect(product.pricePerSqft).toBeGreaterThan(0)
      expect(product.name).toBeTruthy()
      expect(product.thickness).toBeTruthy()
    })
  })

  it('generates correct WhatsApp links', () => {
    const link = getWhatsAppLink('Test message')
    expect(link).toContain('wa.me')
    expect(link).toContain(encodeURIComponent('Test message'))
  })

  it('generates stone-specific WhatsApp messages', () => {
    const message = 'Hi, interested in Classic White Granite'
    const link = getWhatsAppLink(message)
    expect(link).toContain('Classic%20White%20Granite')
  })
})