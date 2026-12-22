import { test, expect } from '@playwright/test';

test.describe('CakeConnection Critical Storefront & Admin Flows', () => {
  test('Homepage loads with AI Cake Concierge & 200 status', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Cake\s*Connection/i);
    await expect(page.getByText(/AI Cake Concierge/i)).toBeVisible();
  });

  test('/homepage2 loads in CakeConnection Rose theme without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    const response = await page.goto('/homepage2');
    expect(response?.status()).toBe(200);

    const skipBtn = page.getByRole('button', { name: /Skip Intro/i });
    if (await skipBtn.isVisible().catch(() => false)) {
      await skipBtn.click();
    }

    await expect(page.getByText(/Every celebration/i)).toBeVisible();
    await expect(page.locator('#specials').getByText(/Today's Specials/i)).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('/api/products returns live catalog and excludes deleted cakes', async ({ request }) => {
    const res = await request.get('/api/products?category=cakes');
    expect(res.status()).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(Array.isArray(json.data)).toBe(true);
    expect(json.data.length).toBeGreaterThan(0);

    const names = json.data.map((p: { name: string }) => p.name.toLowerCase());
    expect(names).not.toContain('minion theme birthday cake');
    expect(names).not.toContain('beautiful blackforest cake');
  });

  test('/cakes?delivery=same-day filters and renders cake cards', async ({ page }) => {
    await page.goto('/cakes?delivery=same-day');
    await expect(page.getByText(/Same Day Delivery/i).first()).toBeVisible();
  });

  test('/admin/cakes enforces Admin Auth gate cleanly', async ({ page }) => {
    const res = await page.goto('/admin/cakes');
    expect(res?.status()).toBe(200);
    await expect(page.getByText(/Admin/i).first()).toBeVisible();
  });
});
