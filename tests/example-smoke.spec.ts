import { test, expect } from '@playwright/test';

test('TC-001 — Verify Example.com homepage title', async ({ page }) => {
  await page.goto('https://example.com', { waitUntil: 'domcontentloaded' });

  // Expected: page title contains "Example Domain"
  await expect(page).toHaveTitle(/Example Domain/);
});
