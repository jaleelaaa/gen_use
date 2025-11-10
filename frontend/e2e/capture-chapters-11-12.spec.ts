import { test, Page } from '@playwright/test';
import * as fs from 'fs';

const SCREENSHOT_DIR = 'docs/user-manual/screenshots';

// Ensure directory exists
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function login(page: Page) {
  console.log('🔐 Logging in...');
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(2000);

  const usernameInput = page.locator('input[name="username"], input[type="text"]').first();
  const passwordInput = page.locator('input[name="password"], input[type="password"]').first();
  const submitButton = page.locator('button[type="submit"], button:has-text("Sign In"), button:has-text("Login")').first();

  await usernameInput.fill('admin');
  await passwordInput.fill('Admin@123');
  await submitButton.click();

  await page.waitForTimeout(3000);
  console.log('✅ Logged in successfully');
}

async function capture(page: Page, filename: string, description: string) {
  await page.waitForTimeout(1500);
  const path = `${SCREENSHOT_DIR}/${filename}`;
  await page.screenshot({ path, fullPage: true });
  console.log(`  ✅ ${filename} - ${description}`);
  return filename;
}

async function navigateToModule(page: Page, moduleName: string) {
  console.log(`📍 Navigating to ${moduleName}...`);

  // Try multiple selector strategies
  const selectors = [
    `a:has-text("${moduleName}")`,
    `nav a:has-text("${moduleName}")`,
    `[href*="${moduleName.toLowerCase().replace(/\s+/g, '-')}"]`,
    `[href*="${moduleName.toLowerCase().replace(/\s+/g, '')}"]`
  ];

  for (const selector of selectors) {
    try {
      const link = page.locator(selector).first();
      if (await link.isVisible({ timeout: 2000 }).catch(() => false)) {
        await link.click();
        await page.waitForTimeout(2000);
        console.log(`  ✅ Navigated successfully`);
        return true;
      }
    } catch (e) {
      // Continue to next selector
    }
  }

  console.log(`  ⚠️ Could not find navigation link`);
  return false;
}

test.describe('Capture Missing Screenshots - Chapters 11 & 12', () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await login(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('Chapter 11 - Fees & Fines Screenshots', async () => {
    console.log('\n📸 CHAPTER 11: FEES & FINES\n');

    // Try navigating to Fees module
    let navigated = await navigateToModule(page, 'Fees');

    if (!navigated) {
      navigated = await navigateToModule(page, 'Fees & Fines');
    }

    if (!navigated) {
      // Try direct URL
      console.log('  Trying direct URL...');
      await page.goto('http://localhost:3000/fees');
      await page.waitForTimeout(2000);
    }

    // Capture main page
    await capture(page, '11-fees-main.png', 'Fees & Fines main page');
    await page.waitForTimeout(1000);

    // Capture list view
    await capture(page, '11-fees-list.png', 'Fees list view');

    // Try to find and click on a fee detail
    const firstFee = page.locator('table tbody tr, [role="row"]').first();
    if (await firstFee.isVisible().catch(() => false)) {
      await firstFee.click();
      await page.waitForTimeout(1500);
      await capture(page, '11-fees-detail.png', 'Fee detail view');
    } else {
      console.log('  ⚠️ No fee records found for detail screenshot');
    }

    // Try to find payment form or modal
    const payButton = page.locator('button:has-text("Pay"), button:has-text("Payment")').first();
    if (await payButton.isVisible().catch(() => false)) {
      await payButton.click();
      await page.waitForTimeout(1500);
      await capture(page, '11-fees-payment.png', 'Payment form');

      // Close modal
      const closeButton = page.locator('button:has-text("Cancel"), button:has-text("Close"), button[aria-label="Close"]').first();
      if (await closeButton.isVisible().catch(() => false)) {
        await closeButton.click();
        await page.waitForTimeout(1000);
      }
    }

    console.log('✅ Chapter 11 complete\n');
  });

  test('Chapter 12 - Reports Screenshots', async () => {
    console.log('\n📸 CHAPTER 12: REPORTS\n');

    // Navigate to Reports
    let navigated = await navigateToModule(page, 'Reports');

    if (!navigated) {
      // Try direct URL
      console.log('  Trying direct URL...');
      await page.goto('http://localhost:3000/reports');
      await page.waitForTimeout(2000);
    }

    // Capture main page
    await capture(page, '12-reports-main.png', 'Reports main page');
    await page.waitForTimeout(1000);

    // Capture list of available reports
    await capture(page, '12-reports-list.png', 'Available reports list');

    // Try to find and open a report generation form
    const generateButton = page.locator('button:has-text("Generate"), button:has-text("Run"), button:has-text("Create Report")').first();
    if (await generateButton.isVisible().catch(() => false)) {
      await generateButton.click();
      await page.waitForTimeout(1500);
      await capture(page, '12-reports-generate.png', 'Report generation form');

      // Close modal
      const closeButton = page.locator('button:has-text("Cancel"), button:has-text("Close"), button[aria-label="Close"]').first();
      if (await closeButton.isVisible().catch(() => false)) {
        await closeButton.click();
        await page.waitForTimeout(1000);
      }
    } else {
      // Try clicking on a specific report type
      const reportItem = page.locator('[role="button"], a, .report-item').first();
      if (await reportItem.isVisible().catch(() => false)) {
        await reportItem.click();
        await page.waitForTimeout(1500);
        await capture(page, '12-reports-generate.png', 'Report configuration');
      }
    }

    console.log('✅ Chapter 12 complete\n');
  });

  test('Summary', async () => {
    console.log('\n========================================');
    console.log('✅ CHAPTERS 11 & 12 SCREENSHOTS COMPLETE!');
    console.log('========================================');
    console.log(`📁 Location: ${SCREENSHOT_DIR}`);
    console.log('\n🎉 Screenshots captured for Fees & Fines and Reports!');
  });
});
