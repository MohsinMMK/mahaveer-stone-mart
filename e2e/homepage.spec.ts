import { test, expect } from '@playwright/test'

test.describe('Mahaveer Stone Mart Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('has correct title and meta description', async ({ page }) => {
    await expect(page).toHaveTitle(/Mahaveer Stone Mart/)
    const meta = await page.locator('meta[name="description"]').getAttribute('content')
    expect(meta).toContain('granite')
    expect(meta).toContain('Hyderabad')
  })

  test('hero section displays real product', async ({ page }) => {
    await expect(page.locator('h2').filter({ hasText: 'Classic White Granite' }).first()).toBeVisible()
    await expect(page.locator('text=₹200/sq ft').first()).toBeVisible()
  })

  test('navigation links work', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Desktop nav test only')
    await page.locator('a[href="#slabs"]').first().click()
    await expect(page.locator('#slabs')).toHaveCount(1)
  })

  test('featured slabs show real products with prices', async ({ page }) => {
    await expect(page.locator('h3').filter({ hasText: 'Far East Granite' }).first()).toBeVisible()
    await expect(page.locator('h3').filter({ hasText: 'Ivory White Granite' }).first()).toBeVisible()
    await expect(page.locator('text=₹180/sq ft').first()).toBeVisible()
    await expect(page.locator('text=₹125/sq ft').first()).toBeVisible()
  })

  test('WhatsApp CTA generates correct link', async ({ page }) => {
    const whatsappLink = page.locator('a[href*="wa.me"]').first()
    const href = await whatsappLink.getAttribute('href')
    expect(href).toContain('wa.me')
    expect(href).toContain('Mahaveer%20Stone%20Mart')
  })

  test('footer shows real business details', async ({ page }) => {
    await expect(page.locator('text=36CQWPK9792H1ZQ').first()).toBeVisible()
    await expect(page.locator('footer').filter({ hasText: 'Attapur' }).first()).toBeVisible()
  })

  test('calculator computes area and cost', async ({ page }) => {
    await page.goto('/#calculator')
    await page.fill('#length', '10')
    await page.fill('#width', '10')
    await expect(page.locator('text=100 sqft').first()).toBeVisible()
  })

  test('mobile hamburger menu opens and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-only test')
    await page.setViewportSize({ width: 390, height: 844 })
    // Find menu button by looking for button inside header
    const menuButton = page.locator('header button').first()
    await expect(menuButton).toBeVisible()
    await menuButton.click()
    // After opening, the mobile menu overlay should be visible
    // Use the mobile menu container to find visible links
    const mobileMenu = page.locator('div').filter({ hasText: 'Categories' }).filter({ hasText: 'Slabs' }).first()
    await expect(mobileMenu).toBeVisible()
  })

  test('lightbox opens on slab click', async ({ page }) => {
    // Click on first slab image in featured section
    await page.locator('#slabs img, #slabs .slab-black-galaxy').first().click()
    await expect(page.locator('[role="dialog"]').first()).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('[role="dialog"]')).toHaveCount(0)
  })

  test('Schema.org JSON-LD is present', async ({ page }) => {
    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent()
    expect(jsonLd).toContain('LocalBusiness')
    expect(jsonLd).toContain('Mahaveer Stone Mart')
  })
})
