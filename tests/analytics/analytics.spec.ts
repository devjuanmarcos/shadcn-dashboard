import { test, expect } from '@playwright/test'

test.describe('analytics route', () => {
  test('keeps the analytics composition and official chart mounted', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/2')

    await expect(page.locator('.analytics-section-heading').filter({ hasText: 'Sales Overview' }).first()).toBeVisible({ timeout: 15_000 })
    await expect(page.locator('.analytics-section-heading').filter({ hasText: 'Sales Distribution' }).first()).toBeVisible()
    await expect(page.locator('.analytics-section-heading').filter({ hasText: 'Top Selling Products' }).first()).toBeVisible()
    await expect(page.getByLabel('Period')).toBeVisible()
    await expect(page.locator('.analytics-recharts svg')).toHaveCount(1)
    await expect(page.locator('.analytics-lower-grid')).toBeVisible()
  })

  test('keeps official table controls interactive', async ({ page }) => {
    await page.goto('/2')
    const table = page.locator('.analytics-products')

    await expect(table.getByText('High Demand', { exact: true }).first()).toBeVisible({ timeout: 15_000 })
    await expect(table.locator('[role="checkbox"]')).toHaveCount(5)

    const firstCheckbox = table.locator('[role="checkbox"]').nth(1)
    await firstCheckbox.click()
    await expect(firstCheckbox).toHaveAttribute('aria-checked', 'true')

    await table.getByRole('button', { name: /Item/ }).click()
    await expect(table.getByText('AeroBeat X9 Earbuds', { exact: true })).toBeVisible()

    await table.getByRole('button', { name: /Open .* actions/ }).first().click()
    await expect(page.getByRole('menuitem', { name: 'View details' })).toBeVisible()
  })
})
