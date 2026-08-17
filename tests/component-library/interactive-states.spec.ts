import { test, expect } from '@playwright/test'

test.describe.configure({ timeout: 90_000 })

test('catalog controls remain keyboard accessible', async ({ page }) => {
  await page.goto('/component-library')
  const search = page.getByPlaceholder('Buscar componente ou variante')
  await search.focus()
  await expect(search).toBeFocused()
  await page.keyboard.type('bar-chart')
  await expect(page.locator('section > div')).toHaveCount(7)
})

test('opens promoted dialog and exposes the second foundation batch', async ({ page }) => {
  await page.goto('/component-library')
  await expect(page.getByRole('heading', { name: 'Shadcn Dashboard Components' })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Tabs 03', { exact: true })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Calendar 01', { exact: true })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Pagination 01', { exact: true })).toBeVisible({ timeout: 15_000 })
  await page.locator('[data-slot="card"]').filter({ hasText: 'Foundation adaptada' }).getByRole('button', { name: 'Open Notification' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Dismiss' }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('renders the adapted chart batch with SVG output', async ({ page }) => {
  await page.goto('/component-library')
  await expect(page.getByRole('heading', { name: 'Shadcn Dashboard Components' })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Visualizações adaptadas', { exact: true })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Bar Chart 05 Pro', { exact: true })).toBeVisible({ timeout: 15_000 })
  await expect(page.getByText('Pie Chart 04 Pro', { exact: true })).toBeVisible({ timeout: 15_000 })
  const svgCount = await page.locator('svg').count()
  expect(svgCount).toBeGreaterThan(6)
})

test('renders the adapted composite batch', async ({ page }) => {
  await page.goto('/component-library')
  await expect(page.getByRole('heading', { name: 'Shadcn Dashboard Components' })).toBeVisible({ timeout: 15_000 })
  for (const label of ['Accordion 01', 'Alert 01', 'Carousel 01', 'Progress 01', 'Skeleton 02', 'Spinner 01', 'Sonner 03']) {
    await expect(page.getByText(label, { exact: true })).toBeVisible({ timeout: 15_000 })
  }
})

test('renders the adapted form batch', async ({ page }) => {
  await page.goto('/component-library')
  await expect(page.getByRole('heading', { name: 'Shadcn Dashboard Components' })).toBeVisible({ timeout: 15_000 })
  for (const label of ['Radio Group 03', 'Combobox 01', 'Date Picker 01', 'Input Mask 01', 'Input OTP 01', 'File Upload 01']) {
    await expect(page.getByText(label, { exact: true })).toBeVisible({ timeout: 15_000 })
  }
})
