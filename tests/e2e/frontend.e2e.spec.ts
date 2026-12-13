import { test, expect, Page } from '@playwright/test'

test.describe('Frontend', () => {
  let page: Page

  test.beforeAll(async ({ browser }, testInfo) => {
    const context = await browser.newContext()
    page = await context.newPage()
  })

  test('can go on homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/LolaCMS/)

    const heading = page.locator('h1').first()

    await expect(heading).toHaveText("We don't just create. We keep your digital presence growing.")
  })

  test('lists plants', async ({ page }) => {
    await page.goto('http://localhost:3000/plants')

    await expect(page.locator('h1').first()).toHaveText('Plants')
    await expect(page.getByRole('heading', { name: 'Snake Plant' })).toBeVisible()
  })
})
