import { test, expect } from '@playwright/test';

test.describe('Chapter 03 - Search Screenshots', () => {
  test.beforeEach(async ({ page }) => {
    // Login as admin
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'Admin@123');
    await page.click('button[type="submit"]');

    // Wait for dashboard to load
    await page.waitForURL('**/dashboard', { timeout: 30000 });
    await page.waitForTimeout(2000);
  });

  test('Capture search empty state', async ({ page }) => {
    // Navigate to search page or click search icon
    await page.goto('http://localhost:3000/search');
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: 'docs/user-manual/screenshots/03-search-empty.png',
      fullPage: true
    });
    console.log('Screenshot saved: 03-search-empty.png');
  });

  test('Capture search with typing', async ({ page }) => {
    await page.goto('http://localhost:3000/search');
    await page.waitForTimeout(1000);

    // Type in search box
    const searchInput = await page.locator('input[type="text"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('library');
    await page.waitForTimeout(1000);

    await page.screenshot({
      path: 'docs/user-manual/screenshots/03-search-typing.png',
      fullPage: true
    });
    console.log('Screenshot saved: 03-search-typing.png');
  });

  test('Capture search results', async ({ page }) => {
    await page.goto('http://localhost:3000/search');
    await page.waitForTimeout(1000);

    // Search for a term
    const searchInput = await page.locator('input[type="text"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('book');

    // Click search button or press Enter
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: 'docs/user-manual/screenshots/03-search-results.png',
      fullPage: true
    });
    console.log('Screenshot saved: 03-search-results.png');
  });

  test('Capture search with filters', async ({ page }) => {
    await page.goto('http://localhost:3000/search');
    await page.waitForTimeout(1000);

    // Search for a term
    const searchInput = await page.locator('input[type="text"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('library');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    // Try to open filters if available
    try {
      const filterButton = await page.locator('button:has-text("Filter"), button:has-text("Filters")').first();
      if (await filterButton.isVisible({ timeout: 2000 })) {
        await filterButton.click();
        await page.waitForTimeout(1000);
      }
    } catch (e) {
      console.log('No filter button found, capturing current view');
    }

    await page.screenshot({
      path: 'docs/user-manual/screenshots/03-search-filters.png',
      fullPage: true
    });
    console.log('Screenshot saved: 03-search-filters.png');
  });
});
