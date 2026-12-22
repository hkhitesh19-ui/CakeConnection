# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storefront.spec.ts >> CakeConnection Critical Storefront & Admin Flows >> /admin/cakes enforces Admin Auth gate cleanly
- Location: tests\e2e\storefront.spec.ts:46:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - heading "404" [level=1] [ref=e5]
    - paragraph [ref=e6]: Page Not Found
    - paragraph [ref=e7]: The page you're looking for doesn't exist or has been moved.
    - generic [ref=e8]:
      - button "Go Home" [ref=e9] [cursor=pointer]
      - link [ref=e13] [cursor=pointer]:
        - /url: /cakes
        - button "Browse Cakes" [ref=e14]
  - link "Chat on WhatsApp":
    - /url: https://wa.me/917203824012?text=Hi!%20I%27d%20like%20to%20place%20an%20order.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('CakeConnection Critical Storefront & Admin Flows', () => {
  4  |   test('Homepage loads with AI Cake Concierge & 200 status', async ({ page }) => {
  5  |     const response = await page.goto('/');
  6  |     expect(response?.status()).toBe(200);
  7  |     await expect(page).toHaveTitle(/Cake\s*Connection/i);
  8  |     await expect(page.getByText(/AI Cake Concierge/i)).toBeVisible();
  9  |   });
  10 | 
  11 |   test('/homepage2 loads in CakeConnection Rose theme without errors', async ({ page }) => {
  12 |     const errors: string[] = [];
  13 |     page.on('pageerror', (err) => errors.push(err.message));
  14 | 
  15 |     const response = await page.goto('/homepage2');
  16 |     expect(response?.status()).toBe(200);
  17 | 
  18 |     const skipBtn = page.getByRole('button', { name: /Skip Intro/i });
  19 |     if (await skipBtn.isVisible().catch(() => false)) {
  20 |       await skipBtn.click();
  21 |     }
  22 | 
  23 |     await expect(page.getByText(/Every celebration/i)).toBeVisible();
  24 |     await expect(page.locator('#specials').getByText(/Today's Specials/i)).toBeVisible();
  25 |     expect(errors).toEqual([]);
  26 |   });
  27 | 
  28 |   test('/api/products returns live catalog and excludes deleted cakes', async ({ request }) => {
  29 |     const res = await request.get('/api/products?category=cakes');
  30 |     expect(res.status()).toBe(200);
  31 |     const json = await res.json();
  32 |     expect(json.success).toBe(true);
  33 |     expect(Array.isArray(json.data)).toBe(true);
  34 |     expect(json.data.length).toBeGreaterThan(0);
  35 | 
  36 |     const names = json.data.map((p: { name: string }) => p.name.toLowerCase());
  37 |     expect(names).not.toContain('minion theme birthday cake');
  38 |     expect(names).not.toContain('beautiful blackforest cake');
  39 |   });
  40 | 
  41 |   test('/cakes?delivery=same-day filters and renders cake cards', async ({ page }) => {
  42 |     await page.goto('/cakes?delivery=same-day');
  43 |     await expect(page.getByText(/Same Day Delivery/i).first()).toBeVisible();
  44 |   });
  45 | 
  46 |   test('/admin/cakes enforces Admin Auth gate cleanly', async ({ page }) => {
  47 |     const res = await page.goto('/admin/cakes');
> 48 |     expect(res?.status()).toBe(200);
     |                           ^ Error: expect(received).toBe(expected) // Object.is equality
  49 |     await expect(page.getByText(/Admin/i).first()).toBeVisible();
  50 |   });
  51 | });
  52 | 
```