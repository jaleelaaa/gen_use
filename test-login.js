const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Navigating to login page...');
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(2000);

    // Take screenshot of initial page
    await page.screenshot({ path: 'screenshots/01-initial-page.png' });
    console.log('Screenshot saved: 01-initial-page.png');

    // Check if we're on login page or need to navigate
    const currentUrl = page.url();
    console.log('Current URL:', currentUrl);

    // Try to find login form elements
    const usernameInput = await page.locator('input[name="username"], input[type="text"], input[placeholder*="username" i]').first();
    const passwordInput = await page.locator('input[name="password"], input[type="password"], input[placeholder*="password" i]').first();

    if (await usernameInput.isVisible()) {
      console.log('Login form found!');

      // Fill in credentials
      await usernameInput.fill('admin');
      console.log('Filled username: admin');

      await passwordInput.fill('Admin@123');
      console.log('Filled password');

      await page.screenshot({ path: 'screenshots/02-filled-form.png' });
      console.log('Screenshot saved: 02-filled-form.png');

      // Find and click login button
      const loginButton = await page.locator('button[type="submit"], button:has-text("login"), button:has-text("sign in")').first();
      await loginButton.click();
      console.log('Clicked login button');

      // Wait for navigation or response
      await page.waitForTimeout(3000);

      await page.screenshot({ path: 'screenshots/03-after-login.png' });
      console.log('Screenshot saved: 03-after-login.png');

      // Check if login was successful
      const newUrl = page.url();
      console.log('New URL:', newUrl);

      // Check for error messages
      const errorMessage = await page.locator('[class*="error"], [class*="alert"]').first().textContent().catch(() => null);
      if (errorMessage) {
        console.log('Error message:', errorMessage);
      }

      console.log('✅ Login test completed!');
    } else {
      console.log('❌ Login form not found!');
      await page.screenshot({ path: 'screenshots/error-no-form.png' });
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    await page.screenshot({ path: 'screenshots/error.png' });
  } finally {
    await browser.close();
  }
})();
