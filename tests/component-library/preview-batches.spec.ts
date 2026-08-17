import { test, expect } from '@playwright/test'
import { catalogByCategory } from './helpers'

test.describe('component library preview batches', () => {
  test.describe.configure({ timeout: 120_000 })

  async function openCatalog(page: import('@playwright/test').Page) {
    await page.goto('/component-library')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
  }

  async function assertBatch(
    page: import('@playwright/test').Page,
    items: ReturnType<typeof catalogByCategory>,
  ) {
    for (const item of items) {
      await expect(page.getByTestId(`preview-${item.id}`)).toBeVisible()
      await expect(page.getByTestId(`preview-explanation-${item.id}`)).toContainText('Base:')
      await expect(page.getByTestId(`preview-tailwind-${item.id}`)).toContainText('Tailwind:')
    }
  }

  test('promotes every visualization variant with real SVG output', async ({ page }) => {
    const items = catalogByCategory('visualization')
    expect(items).toHaveLength(34)
    await openCatalog(page)
    await assertBatch(page, items)
    await expect(page.getByTestId('preview-area-chart-01').locator('svg')).toHaveCount(1, { timeout: 15_000 })
    await expect(page.getByTestId('preview-bar-chart-05').locator('svg')).toHaveCount(1)
    await expect(page.getByTestId('preview-pie-chart-04').locator('svg')).toHaveCount(1)
  })

  test('promotes every UI variant with preserved interactions', async ({ page }) => {
    const items = catalogByCategory('ui')
    expect(items).toHaveLength(152)
    await openCatalog(page)
    await assertBatch(page, items)
    await page.getByTestId('preview-dialog-01').getByRole('button').first().click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('promotes every input variant with real controls', async ({ page }) => {
    const items = catalogByCategory('input')
    expect(items).toHaveLength(121)
    await openCatalog(page)
    await assertBatch(page, items)
    await expect(page.getByTestId('preview-input-16').locator('input')).toHaveCount(1)
    await expect(page.getByTestId('preview-checkbox-01').getByRole('checkbox').first()).toBeVisible()
    await expect(page.getByTestId('preview-select-01').locator('button, [role="combobox"]').first()).toBeVisible()
  })
})
