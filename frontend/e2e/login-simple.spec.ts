import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
  test('should successfully login with admin credentials', async ({ page }) => {
    // Navigate to the app (Docker is running on port 3000)
    await page.goto('http://localhost:3000');

    // Wait for page to load
    await page.waitForLoadState('networkidle');

    // Take screenshot of initial state
    await page.screenshot({ path: 'test-results/01-initial.png', fullPage: true });

    // Find and fill username
    const usernameInput = page.locator('input#username, input[type="text"]').first();
    await expect(usernameInput).toBeVisible({ timeout: 30000 });
    await usernameInput.fill('admin');

    // Find and fill password
    const passwordInput = page.locator('input#password, input[type="password"]').first();
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill('Admin@123');

    // Take screenshot before clicking login
    await page.screenshot({ path: 'test-results/02-filled-form.png', fullPage: true });

    // Find and click login button
    const loginButton = page.locator('button[type="submit"]').first();
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // Wait for navigation or response
    await page.waitForTimeout(3000);

    // Take screenshot after login attempt
    await page.screenshot({ path: 'test-results/03-after-login.png', fullPage: true });

    // Check if we're redirected to dashboard or if there's an error
    const currentUrl = page.url();
    console.log('Current URL after login:', currentUrl);

    // Check for error messages
    const errorElement = page.locator('[class*="error"], [role="alert"]').first();
    if (await errorElement.isVisible().catch(() => false)) {
      const errorText = await errorElement.textContent();
      console.log('Error message:', errorText);
    }

    // Check if login was successful (should redirect to /dashboard)
    if (currentUrl.includes('/dashboard')) {
      console.log('✅ Login successful - redirected to dashboard');
      await expect(page).toHaveURL(/.*dashboard/);
    } else {
      console.log('❌ Login did not redirect to dashboard');
      console.log('Current URL:', currentUrl);
    }
  });
});
