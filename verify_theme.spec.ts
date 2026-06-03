import { test, expect } from '@playwright/test';

test('verify iqrah theme on login page', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  // Check for the iqrah-logo.png
  const logo = page.locator('img[alt="Iqrah Logo"]');
  // Wait a bit for potential redirects or rendering
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'login-page.png' });
});
