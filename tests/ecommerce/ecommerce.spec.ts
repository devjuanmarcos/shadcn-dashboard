import { expect, test } from '@playwright/test';

test.describe('eCommerce dashboard', () => {
  test('renders the complete dashboard composition at desktop width', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/dashboards/ecommerce');
    await page.waitForSelector('text=Customer Segmentation', { state: 'visible', timeout: 15000 });

    await expect(page.getByText('Customer Segmentation')).toBeVisible();
    await expect(page.getByText('Order Overview')).toBeVisible();
    await expect(page.getByText('Recent Sales Orders')).toBeVisible();
    await expect(page.getByText('LuxeSoft Memory Foam Pillow Set')).toBeVisible();
    await expect(page.locator('[data-slot="chart"]')).toHaveCount(4);
    await expect(page.locator('.ecommerce-activity [data-slot="chart"]')).toBeVisible();
    await expect(page.locator('.ecommerce-segment [data-slot="chart"]')).toBeVisible();
    await expect(page.getByText('Latest Products')).toBeVisible();
    await expect(page.getByText('Total Assets')).toBeVisible();
    await expect(page.locator('.ecommerce-product-cell img')).toHaveCount(5);
    await expect(page.getByText('1-4 of 4')).toBeVisible();
    await expect(page.getByRole('checkbox')).toHaveCount(0);
  });

  test('keeps the period select and order table controls interactive', async ({ page }) => {
    await page.goto('/dashboards/ecommerce');
    const period = page.locator('[data-slot="select-trigger"]');
    await period.click();
    await expect(page.getByText('Last 90 Days')).toBeVisible();
    await page.getByText('Last 90 Days').click();
    await expect(period).toContainText('Last 90 Days');

    await expect(page.getByRole('checkbox')).toHaveCount(0);
  });

  test('exposes interactive tooltips on the reused chart compositions', async ({ page }) => {
    await page.goto('/dashboards/ecommerce');
    const activityBars = page.locator('.ecommerce-activity .recharts-rectangle');
    await expect(activityBars).toHaveCount(7);
    await activityBars.nth(5).hover();
    await expect(page.getByText('Activity', { exact: true })).toBeVisible();

    const segmentationSectors = page.locator('.ecommerce-segment .recharts-radial-bar-sector');
    await expect(segmentationSectors).toHaveCount(48);
  });

  test('keeps the lower promotion carousel interactive', async ({ page }) => {
    await page.goto('/dashboards/ecommerce');
    const image = page.locator('.ecommerce-promo img');
    const firstSource = await image.getAttribute('src');
    await page.getByRole('button', { name: 'Show promotion 2' }).click();
    await expect(image).not.toHaveAttribute('src', firstSource ?? '');
    await expect(page.getByText('Get Premium')).toBeVisible();
  });
});
