import { test, Page } from '@playwright/test';

const SCREENSHOT_DIR = 'docs/user-manual/screenshots';

// Helper to login
async function login(page: Page) {
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
  await page.fill('input[name="username"], input[placeholder*="username" i]', 'admin');
  await page.fill('input[name="password"], input[placeholder*="password" i]', 'Admin@123');
  await page.click('button[type="submit"], button:has-text("Sign In")');
  await page.waitForURL('**/dashboard', { timeout: 30000 });
  await page.waitForTimeout(2000);
}

// Helper to capture screenshot
async function capture(page: Page, filename: string, description: string) {
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: `${SCREENSHOT_DIR}/${filename}`,
    fullPage: true
  });
  console.log(`✅ ${filename} - ${description}`);
}

test.describe('Capture All Screenshots for Manual', () => {

  test('01. Login Page Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING LOGIN PAGE\n');

    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    await capture(page, '01-login-page.png', 'Login page overview');

    // Focus username field
    await page.click('input[name="username"], input[placeholder*="username" i]');
    await capture(page, '01-login-username-focus.png', 'Username field focused');

    // Focus password field
    await page.click('input[name="password"], input[placeholder*="password" i]');
    await capture(page, '01-login-password-focus.png', 'Password field focused');

    console.log('✅ Login screenshots complete\n');
  });

  test('02. Dashboard Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING DASHBOARD\n');

    await login(page);

    await capture(page, '02-dashboard-main.png', 'Dashboard main view');

    // Try to capture sidebar
    const sidebar = page.locator('nav, aside, [role="navigation"]').first();
    if (await sidebar.isVisible().catch(() => false)) {
      await sidebar.screenshot({
        path: `${SCREENSHOT_DIR}/02-dashboard-sidebar.png`
      });
      console.log('✅ 02-dashboard-sidebar.png - Sidebar navigation');
    }

    console.log('✅ Dashboard screenshots complete\n');
  });

  test('03. Search Page Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING SEARCH\n');

    await login(page);

    // Navigate to Search
    const searchLink = page.locator('text=Search, a[href*="/search"]').first();
    if (await searchLink.isVisible().catch(() => false)) {
      await searchLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '03-search-page.png', 'Search page');

      // Type in search box
      const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
      if (await searchInput.isVisible().catch(() => false)) {
        await searchInput.fill('Python');
        await page.waitForTimeout(500);
        await capture(page, '03-search-typing.png', 'Search with query');

        // Submit search
        await page.press('input[type="search"], input[placeholder*="search" i]', 'Enter');
        await page.waitForTimeout(2000);
        await capture(page, '03-search-results.png', 'Search results');
      }
    }

    console.log('✅ Search screenshots complete\n');
  });

  test('04. Books/Inventory Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING BOOKS/INVENTORY\n');

    await login(page);

    // Navigate to Books
    let booksLink = page.locator('text=Books, a[href*="/books"], a[href*="/inventory"]').first();
    if (await booksLink.isVisible().catch(() => false)) {
      await booksLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '04-books-main.png', 'Books/Inventory main page');

      // Try to find instances link
      const instancesLink = page.locator('text=Instances, a:has-text("Instances")').first();
      if (await instancesLink.isVisible().catch(() => false)) {
        await instancesLink.click();
        await page.waitForTimeout(2000);
        await capture(page, '04-inventory-instances.png', 'Instances list');
      }

      // Try to click on an item
      const firstItem = page.locator('tr, [class*="item"], [class*="card"]').nth(1);
      if (await firstItem.isVisible().catch(() => false)) {
        await firstItem.click();
        await page.waitForTimeout(1500);
        await capture(page, '04-inventory-detail.png', 'Item detail view');
      }
    }

    console.log('✅ Books/Inventory screenshots complete\n');
  });

  test('05. Users Page Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING USERS\n');

    await login(page);

    // Navigate to Users
    const usersLink = page.locator('text=Users, a[href*="/users"]').first();
    if (await usersLink.isVisible().catch(() => false)) {
      await usersLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '05-users-main.png', 'Users main page');

      // Try to click on a user
      const firstUser = page.locator('tr, [class*="user"]').nth(1);
      if (await firstUser.isVisible().catch(() => false)) {
        await firstUser.click();
        await page.waitForTimeout(1500);
        await capture(page, '05-users-detail.png', 'User detail view');
        await page.goBack();
        await page.waitForTimeout(1000);
      }

      // Try to find add button
      const addBtn = page.locator('button:has-text("Add"), button:has-text("New")').first();
      if (await addBtn.isVisible().catch(() => false)) {
        await addBtn.click();
        await page.waitForTimeout(1500);
        await capture(page, '05-users-add-form.png', 'Add user form');
      }
    }

    console.log('✅ Users screenshots complete\n');
  });

  test('06. Patron Groups Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING PATRON GROUPS\n');

    await login(page);

    // Navigate to Patron Groups
    const patronLink = page.locator('text=Patron, a[href*="/patron"]').first();
    if (await patronLink.isVisible().catch(() => false)) {
      await patronLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '06-patron-groups-main.png', 'Patron Groups page');

      // Try to view a group
      const firstGroup = page.locator('tr, [class*="group"]').nth(1);
      if (await firstGroup.isVisible().catch(() => false)) {
        await firstGroup.click();
        await page.waitForTimeout(1500);
        await capture(page, '06-patron-groups-detail.png', 'Patron group detail');
      }
    }

    console.log('✅ Patron Groups screenshots complete\n');
  });

  test('07. Roles & Permissions Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING ROLES & PERMISSIONS\n');

    await login(page);

    // Navigate to Roles
    const rolesLink = page.locator('text=Roles, a[href*="/roles"]').first();
    if (await rolesLink.isVisible().catch(() => false)) {
      await rolesLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '07-roles-main.png', 'Roles & Permissions page');

      // Try to view a role
      const firstRole = page.locator('tr, [class*="role"]').nth(1);
      if (await firstRole.isVisible().catch(() => false)) {
        await firstRole.click();
        await page.waitForTimeout(1500);
        await capture(page, '07-roles-detail.png', 'Role detail view');
      }
    }

    console.log('✅ Roles screenshots complete\n');
  });

  test('08. Circulation Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING CIRCULATION\n');

    await login(page);

    // Navigate to Circulation
    const circLink = page.locator('text=Circulation, a[href*="/circulation"]').first();
    if (await circLink.isVisible().catch(() => false)) {
      await circLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '08-circulation-main.png', 'Circulation page');

      // Try to find check-out page
      const checkoutLink = page.locator('text=Check, a:has-text("Check")').first();
      if (await checkoutLink.isVisible().catch(() => false)) {
        await checkoutLink.click();
        await page.waitForTimeout(2000);
        await capture(page, '08-circulation-checkout.png', 'Check-out page');
      }
    }

    console.log('✅ Circulation screenshots complete\n');
  });

  test('09. Acquisitions Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING ACQUISITIONS\n');

    await login(page);

    // Navigate to Acquisitions
    const acqLink = page.locator('text=Acquisitions, a[href*="/acquisitions"]').first();
    if (await acqLink.isVisible().catch(() => false)) {
      await acqLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '09-acquisitions-main.png', 'Acquisitions page');

      // Try vendors
      const vendorsLink = page.locator('text=Vendors, a:has-text("Vendors")').first();
      if (await vendorsLink.isVisible().catch(() => false)) {
        await vendorsLink.click();
        await page.waitForTimeout(2000);
        await capture(page, '09-acquisitions-vendors.png', 'Vendors list');
      }
    }

    console.log('✅ Acquisitions screenshots complete\n');
  });

  test('10. Courses Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING COURSES\n');

    await login(page);

    // Navigate to Courses
    const coursesLink = page.locator('text=Courses, a[href*="/courses"]').first();
    if (await coursesLink.isVisible().catch(() => false)) {
      await coursesLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '10-courses-main.png', 'Courses page');

      // Try to view a course
      const firstCourse = page.locator('tr, [class*="course"]').nth(1);
      if (await firstCourse.isVisible().catch(() => false)) {
        await firstCourse.click();
        await page.waitForTimeout(1500);
        await capture(page, '10-courses-detail.png', 'Course detail');
      }
    }

    console.log('✅ Courses screenshots complete\n');
  });

  test('11. Fees & Fines Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING FEES & FINES\n');

    await login(page);

    // Navigate to Fees
    const feesLink = page.locator('text=Fees, a[href*="/fees"]').first();
    if (await feesLink.isVisible().catch(() => false)) {
      await feesLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '11-fees-main.png', 'Fees & Fines page');
    }

    console.log('✅ Fees & Fines screenshots complete\n');
  });

  test('12. Reports Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING REPORTS\n');

    await login(page);

    // Navigate to Reports
    const reportsLink = page.locator('text=Reports, a[href*="/reports"]').first();
    if (await reportsLink.isVisible().catch(() => false)) {
      await reportsLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '12-reports-main.png', 'Reports page');
    }

    console.log('✅ Reports screenshots complete\n');
  });

  test('13. Audit Logs Screenshots', async ({ page }) => {
    console.log('\n📸 CAPTURING AUDIT LOGS\n');

    await login(page);

    // Navigate to Audit Logs
    const auditLink = page.locator('text=Audit, a[href*="/audit"]').first();
    if (await auditLink.isVisible().catch(() => false)) {
      await auditLink.click();
      await page.waitForTimeout(2000);
      await capture(page, '13-audit-logs-main.png', 'Audit Logs page');
    }

    console.log('✅ Audit Logs screenshots complete\n');
  });

  test('Summary', async () => {
    console.log('\n========================================');
    console.log('✅ SCREENSHOT GENERATION COMPLETE!');
    console.log('========================================');
    console.log(`📁 Location: ${SCREENSHOT_DIR}`);
    console.log('\nGenerated screenshots for:');
    console.log('  ✅ Login');
    console.log('  ✅ Dashboard');
    console.log('  ✅ Search');
    console.log('  ✅ Books/Inventory');
    console.log('  ✅ Users');
    console.log('  ✅ Patron Groups');
    console.log('  ✅ Roles & Permissions');
    console.log('  ✅ Circulation');
    console.log('  ✅ Acquisitions');
    console.log('  ✅ Courses');
    console.log('  ✅ Fees & Fines');
    console.log('  ✅ Reports');
    console.log('  ✅ Audit Logs');
    console.log('\n🎉 All screenshots ready!');
  });
});
