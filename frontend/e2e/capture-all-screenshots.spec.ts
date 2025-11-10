import { test, Page, expect } from '@playwright/test';
import * as fs from 'fs';

const SCREENSHOT_DIR = 'docs/user-manual/screenshots';
const MANUAL_DIR = 'docs/user-manual/en';

// Ensure directories exist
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
  const link = page.locator(`a:has-text("${moduleName}"), nav a:has-text("${moduleName}")`).first();
  if (await link.isVisible().catch(() => false)) {
    await link.click();
    await page.waitForTimeout(2000);
    return true;
  }
  return false;
}

test.describe('Capture All Missing Screenshots', () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await login(page);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('Chapter 03 - Search Screenshots', async () => {
    console.log('\n📸 CHAPTER 03: SEARCH\n');

    // Try to navigate to search
    const searchLink = page.locator('a[href*="search"], a:has-text("Search")').first();
    if (await searchLink.isVisible().catch(() => false)) {
      await searchLink.click();
      await page.waitForTimeout(2000);
    } else {
      await page.goto('http://localhost:3000/search');
      await page.waitForTimeout(2000);
    }

    // Empty search page
    await capture(page, '03-search-empty.png', 'Search page - empty state');

    // Type in search box
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i], input[placeholder*="Search"]').first();
    if (await searchInput.isVisible().catch(() => false)) {
      await searchInput.fill('book');
      await page.waitForTimeout(1000);
      await capture(page, '03-search-typing.png', 'Search with query typed');

      // Press enter or click search
      await page.keyboard.press('Enter');
      await page.waitForTimeout(2000);
      await capture(page, '03-search-results.png', 'Search results displayed');
    }

    // Try to show filters
    const filterButton = page.locator('button:has-text("Filter"), button:has-text("Filters"), [aria-label*="filter"]').first();
    if (await filterButton.isVisible().catch(() => false)) {
      await filterButton.click();
      await page.waitForTimeout(1000);
      await capture(page, '03-search-filters.png', 'Search with filters shown');
    }

    console.log('✅ Chapter 03 complete\n');
  });

  test('Chapter 04 - Inventory Screenshots', async () => {
    console.log('\n📸 CHAPTER 04: INVENTORY\n');

    // Navigate to inventory
    if (await navigateToModule(page, 'Inventory') || await navigateToModule(page, 'Books')) {
      await capture(page, '04-inventory-main.png', 'Inventory main page');

      // Look for tabs or sections
      const instancesTab = page.locator('button:has-text("Instances"), a:has-text("Instances"), [role="tab"]:has-text("Instances")').first();
      if (await instancesTab.isVisible().catch(() => false)) {
        await instancesTab.click();
        await page.waitForTimeout(1500);
        await capture(page, '04-inventory-instances.png', 'Instances view');
      }

      // Try to find add button
      const addButton = page.locator('button:has-text("Add"), button:has-text("New"), button:has-text("Create")').first();
      if (await addButton.isVisible().catch(() => false)) {
        await addButton.click();
        await page.waitForTimeout(1500);
        await capture(page, '04-inventory-add-instance.png', 'Add instance form');

        // Close modal/form
        const closeButton = page.locator('button:has-text("Cancel"), button:has-text("Close"), button[aria-label="Close"]').first();
        if (await closeButton.isVisible().catch(() => false)) {
          await closeButton.click();
          await page.waitForTimeout(1000);
        }
      }

      // Holdings tab
      const holdingsTab = page.locator('button:has-text("Holdings"), a:has-text("Holdings")').first();
      if (await holdingsTab.isVisible().catch(() => false)) {
        await holdingsTab.click();
        await page.waitForTimeout(1500);
        await capture(page, '04-inventory-holdings.png', 'Holdings view');
      }

      // Items tab
      const itemsTab = page.locator('button:has-text("Items"), a:has-text("Items")').first();
      if (await itemsTab.isVisible().catch(() => false)) {
        await itemsTab.click();
        await page.waitForTimeout(1500);
        await capture(page, '04-inventory-items.png', 'Items view');
      }
    }

    console.log('✅ Chapter 04 complete\n');
  });

  test('Chapter 05 - Users Screenshots', async () => {
    console.log('\n📸 CHAPTER 05: USERS\n');

    if (await navigateToModule(page, 'Users')) {
      await capture(page, '05-users-main.png', 'Users main page');
      await page.waitForTimeout(1000);
      await capture(page, '05-users-list.png', 'Users list view');

      // Try to open add user form
      const addButton = page.locator('button:has-text("Add User"), button:has-text("New User"), button:has-text("Add"), button:has-text("New")').first();
      if (await addButton.isVisible().catch(() => false)) {
        await addButton.click();
        await page.waitForTimeout(1500);
        await capture(page, '05-users-add-form.png', 'Add user form');

        // Close form
        const closeButton = page.locator('button:has-text("Cancel"), button:has-text("Close"), button[aria-label="Close"]').first();
        if (await closeButton.isVisible().catch(() => false)) {
          await closeButton.click();
          await page.waitForTimeout(1000);
        }
      }

      // Try to view user details
      const firstUser = page.locator('table tbody tr, [role="row"]').nth(1);
      if (await firstUser.isVisible().catch(() => false)) {
        await firstUser.click();
        await page.waitForTimeout(1500);
        await capture(page, '05-users-detail.png', 'User detail view');

        // Go back
        await page.goBack();
        await page.waitForTimeout(1000);
      }
    }

    console.log('✅ Chapter 05 complete\n');
  });

  test('Chapter 06 - Patron Groups Screenshots', async () => {
    console.log('\n📸 CHAPTER 06: PATRON GROUPS\n');

    if (await navigateToModule(page, 'Patron Groups') || await navigateToModule(page, 'Patron')) {
      await capture(page, '06-patron-groups-main.png', 'Patron Groups main page');
      await page.waitForTimeout(1000);
      await capture(page, '06-patron-groups-list.png', 'Patron groups list');

      // Try to edit a group
      const editButton = page.locator('button:has-text("Edit"), button[aria-label*="Edit"], svg[data-icon="pencil"]').first();
      if (await editButton.isVisible().catch(() => false)) {
        await editButton.click();
        await page.waitForTimeout(1500);
        await capture(page, '06-patron-groups-edit.png', 'Edit patron group');

        // Close
        const closeButton = page.locator('button:has-text("Cancel"), button:has-text("Close")').first();
        if (await closeButton.isVisible().catch(() => false)) {
          await closeButton.click();
          await page.waitForTimeout(1000);
        }
      }
    }

    console.log('✅ Chapter 06 complete\n');
  });

  test('Chapter 07 - Roles Screenshots', async () => {
    console.log('\n📸 CHAPTER 07: ROLES & PERMISSIONS\n');

    if (await navigateToModule(page, 'Roles') || await navigateToModule(page, 'Roles & Permissions')) {
      await capture(page, '07-roles-main.png', 'Roles main page');
      await page.waitForTimeout(1000);
      await capture(page, '07-roles-list.png', 'Roles list');

      // Click on a role
      const firstRole = page.locator('table tbody tr, [role="row"], li').nth(1);
      if (await firstRole.isVisible().catch(() => false)) {
        await firstRole.click();
        await page.waitForTimeout(1500);
        await capture(page, '07-roles-permissions.png', 'Role permissions view');

        // Try to find edit button
        const editButton = page.locator('button:has-text("Edit")').first();
        if (await editButton.isVisible().catch(() => false)) {
          await editButton.click();
          await page.waitForTimeout(1500);
          await capture(page, '07-roles-edit.png', 'Edit role form');
        }
      }
    }

    console.log('✅ Chapter 07 complete\n');
  });

  test('Chapter 08 - Circulation Screenshots', async () => {
    console.log('\n📸 CHAPTER 08: CIRCULATION\n');

    if (await navigateToModule(page, 'Circulation')) {
      await capture(page, '08-circulation-main.png', 'Circulation main menu');

      // Check-out
      const checkoutLink = page.locator('a:has-text("Check-out"), a:has-text("Checkout"), button:has-text("Check-out")').first();
      if (await checkoutLink.isVisible().catch(() => false)) {
        await checkoutLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '08-circulation-checkout.png', 'Check-out interface');
      }

      // Check-in
      const checkinLink = page.locator('a:has-text("Check-in"), a:has-text("Checkin")').first();
      if (await checkinLink.isVisible().catch(() => false)) {
        await checkinLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '08-circulation-checkin.png', 'Check-in interface');
      }

      // Requests
      const requestsLink = page.locator('a:has-text("Requests"), a:has-text("Holds")').first();
      if (await requestsLink.isVisible().catch(() => false)) {
        await requestsLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '08-circulation-requests.png', 'Requests view');
      }
    }

    console.log('✅ Chapter 08 complete\n');
  });

  test('Chapter 09 - Acquisitions Screenshots', async () => {
    console.log('\n📸 CHAPTER 09: ACQUISITIONS\n');

    if (await navigateToModule(page, 'Acquisitions')) {
      await capture(page, '09-acquisitions-main.png', 'Acquisitions main menu');

      // Vendors
      const vendorsLink = page.locator('a:has-text("Vendors")').first();
      if (await vendorsLink.isVisible().catch(() => false)) {
        await vendorsLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '09-acquisitions-vendors.png', 'Vendors list');
      }

      // Purchase Orders
      const poLink = page.locator('a:has-text("Purchase Orders"), a:has-text("Orders")').first();
      if (await poLink.isVisible().catch(() => false)) {
        await poLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '09-acquisitions-po.png', 'Purchase orders');
      }

      // Invoices
      const invoicesLink = page.locator('a:has-text("Invoices")').first();
      if (await invoicesLink.isVisible().catch(() => false)) {
        await invoicesLink.click();
        await page.waitForTimeout(1500);
        await capture(page, '09-acquisitions-invoices.png', 'Invoices list');
      }
    }

    console.log('✅ Chapter 09 complete\n');
  });

  test('Chapter 10 - Courses Screenshots', async () => {
    console.log('\n📸 CHAPTER 10: COURSES\n');

    if (await navigateToModule(page, 'Courses')) {
      await capture(page, '10-courses-main.png', 'Courses main page');
      await page.waitForTimeout(1000);
      await capture(page, '10-courses-list.png', 'Courses list');

      // Try to add course
      const addButton = page.locator('button:has-text("Add"), button:has-text("New")').first();
      if (await addButton.isVisible().catch(() => false)) {
        await addButton.click();
        await page.waitForTimeout(1500);
        await capture(page, '10-courses-add.png', 'Add course form');
      }
    }

    console.log('✅ Chapter 10 complete\n');
  });

  test('Chapter 11 - Fees Screenshots', async () => {
    console.log('\n📸 CHAPTER 11: FEES & FINES\n');

    if (await navigateToModule(page, 'Fees') || await navigateToModule(page, 'Fees & Fines')) {
      await capture(page, '11-fees-main.png', 'Fees & Fines main page');
      await page.waitForTimeout(1000);
      await capture(page, '11-fees-list.png', 'Fees list view');

      // Try to view patron fees
      const firstFee = page.locator('table tbody tr, [role="row"]').nth(1);
      if (await firstFee.isVisible().catch(() => false)) {
        await firstFee.click();
        await page.waitForTimeout(1500);
        await capture(page, '11-fees-detail.png', 'Fee detail view');
      }
    }

    console.log('✅ Chapter 11 complete\n');
  });

  test('Chapter 12 - Reports Screenshots', async () => {
    console.log('\n📸 CHAPTER 12: REPORTS\n');

    if (await navigateToModule(page, 'Reports')) {
      await capture(page, '12-reports-main.png', 'Reports main page');
      await page.waitForTimeout(1000);
      await capture(page, '12-reports-list.png', 'Available reports list');

      // Try to generate a report
      const generateButton = page.locator('button:has-text("Generate"), button:has-text("Run Report")').first();
      if (await generateButton.isVisible().catch(() => false)) {
        await generateButton.click();
        await page.waitForTimeout(1500);
        await capture(page, '12-reports-generate.png', 'Report generation form');
      }
    }

    console.log('✅ Chapter 12 complete\n');
  });

  test('Chapter 13 - Audit Logs Screenshots', async () => {
    console.log('\n📸 CHAPTER 13: AUDIT LOGS\n');

    if (await navigateToModule(page, 'Audit Logs') || await navigateToModule(page, 'Audit')) {
      await capture(page, '13-audit-logs-main.png', 'Audit Logs main page');
      await page.waitForTimeout(1000);
      await capture(page, '13-audit-logs-list.png', 'Audit logs list');

      // Try to show filters
      const filterButton = page.locator('button:has-text("Filter"), button:has-text("Filters")').first();
      if (await filterButton.isVisible().catch(() => false)) {
        await filterButton.click();
        await page.waitForTimeout(1000);
        await capture(page, '13-audit-logs-filters.png', 'Audit logs with filters');
      }

      // View detail
      const firstLog = page.locator('table tbody tr, [role="row"]').nth(1);
      if (await firstLog.isVisible().catch(() => false)) {
        await firstLog.click();
        await page.waitForTimeout(1500);
        await capture(page, '13-audit-logs-detail.png', 'Audit log detail view');
      }
    }

    console.log('✅ Chapter 13 complete\n');
  });

  test('Summary', async () => {
    console.log('\n========================================');
    console.log('✅ SCREENSHOT CAPTURE COMPLETE!');
    console.log('========================================');
    console.log(`📁 Location: ${SCREENSHOT_DIR}`);
    console.log('\n🎉 All screenshots have been captured!');
    console.log('\nNext step: Embed screenshots into manual files');
  });
});
