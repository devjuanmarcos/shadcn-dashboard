import { test, expect } from '@playwright/test'
import { loadCatalog } from './helpers'

const catalog = loadCatalog()

test.describe('component library catalog', () => {
  test.describe.configure({ timeout: 90_000 })

  test('renders the complete catalog', async ({ page }) => {
    await page.goto('/component-library')
    await expect(page.getByRole('heading', { name: 'Shadcn Dashboard Components' })).toBeVisible({ timeout: 15_000 })
    await expect(page.locator('section > div')).toHaveCount(307)
    await expect(page.getByText('Foundation adaptada', { exact: true })).toBeVisible()
    await expect(page.getByPlaceholder('example@shadcndashboard.com').first()).toBeVisible()
    await expect(page.locator('[data-slot="card"]').filter({ hasText: 'Foundation adaptada' }).getByRole('checkbox')).toHaveCount(3)
  })

  test('shows the enriched implementation metadata for each variant', async ({ page }) => {
    await page.goto('/component-library')
    const catalogSection = page.getByTestId('component-catalog')
    await expect(catalogSection).toBeVisible({ timeout: 15_000 })
    await expect(catalogSection.getByText('Default · Visualização', { exact: true }).first()).toBeVisible()
    await expect(catalogSection.getByText(/Arquivo: src\/components\/shadcn-dashboard-library\/variants\/area-chart\/area-chart-01\.tsx/).first()).toBeVisible()
    await expect(catalogSection.getByText(/Dependências: recharts, ui:chart/).first()).toBeVisible()
  })

  test('renders a real preview and technical metadata for every variant', async ({ page }) => {
    await page.goto('/component-library')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
    const previewHosts = page.locator('[data-preview-host="true"]')
    await expect(previewHosts).toHaveCount(307)
    await expect(page.locator('[data-testid^="preview-unimplemented-"]')).toHaveCount(0)
    await expect(page.getByText('Base: Shadcn')).toHaveCount(307)
    await expect(page.getByText(/Tailwind: completo|Tailwind: parcial/)).toHaveCount(307)
    await expect(page.getByTestId('component-catalog').getByText('Coletado', { exact: true })).toHaveCount(0)
  })

  test('isolates a crashing preview without breaking the catalog', async ({ page }) => {
    await page.goto('/component-library?isolation=1')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
    await expect(page.getByTestId('preview-error-isolation-crash')).toBeVisible()
    await expect(page.getByTestId('preview-error-isolation-crash')).toContainText('Falha ao renderizar')
    await expect(page.getByTestId('preview-error-isolation-crash')).not.toContainText('Coletado')
    await expect(page.getByTestId('preview-area-chart-01')).toBeVisible()
    await expect(page.locator('[data-preview-host="true"]')).toHaveCount(307, { timeout: 15_000 })
  })

  test('uses a two-column catalog layout on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/component-library')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
    const first = page.locator('[data-preview-host="true"]').nth(0)
    const third = page.locator('[data-preview-host="true"]').nth(2)
    const firstBox = await first.boundingBox()
    const thirdBox = await third.boundingBox()
    expect(firstBox).not.toBeNull()
    expect(thirdBox).not.toBeNull()
    expect(thirdBox?.y ?? 0).toBeGreaterThan(firstBox?.y ?? 0)
  })

  test('keeps a single column without horizontal overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/component-library')
    await page.getByPlaceholder('Buscar componente ou variante').fill('input-otp')
    await expect(page.locator('section > div')).toHaveCount(9)
    await expect(page.locator('body')).toHaveJSProperty('scrollWidth', 390)
  })

  test('filters the Pro catalog', async ({ page }) => {
    await page.goto('/component-library')
    await page.locator('select').nth(1).selectOption('Pro')
    await expect(page.locator('section > div')).toHaveCount(7)
  })

  test('exposes preview explanations for a representative sample', async ({ page }) => {
    await page.goto('/component-library')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
    const sample = catalog.slice(0, 8)
    for (const item of sample) {
      await expect(page.getByTestId(`preview-explanation-${item.id}`)).toContainText('Base:')
      await expect(page.getByTestId(`preview-tailwind-${item.id}`)).toContainText('Tailwind:')
    }
  })

  test('captures catalog evidence with real previews', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/component-library')
    await expect(page.getByTestId('component-catalog')).toBeVisible({ timeout: 15_000 })
    await page.getByTestId('component-catalog').scrollIntoViewIfNeeded()
    await page.screenshot({ path: 'artifacts/component-library-all-real-previews.png', fullPage: false })
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(page.locator('body')).toHaveJSProperty('scrollWidth', 390)
  })
})
