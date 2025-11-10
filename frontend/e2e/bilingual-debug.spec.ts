import { test, expect } from '@playwright/test';

test.describe('Bilingual Debug and Investigation', () => {

  test('Investigate language switching on Dashboard', async ({ page }) => {
    console.log('\n=== BILINGUAL DEBUG TEST ===\n');

    // Navigate to app
    await page.goto('http://localhost:3000');

    // Login
    console.log('1. Logging in...');
    await page.fill('input#username', 'admin');
    await page.fill('input#password', 'Admin@123');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    await page.waitForTimeout(2000);

    // Take initial screenshot
    await page.screenshot({ path: 'test-results/debug-01-initial-dashboard.png', fullPage: true });
    console.log('✅ Screenshot saved: debug-01-initial-dashboard.png');

    // Check initial language
    const htmlLang = await page.getAttribute('html', 'lang');
    console.log('2. HTML lang attribute:', htmlLang);

    // Check if Quick Actions exists
    const quickActionsText = await page.locator('h2').filter({ hasText: 'Quick Actions' }).textContent().catch(() => null);
    console.log('3. Quick Actions found (English):', quickActionsText);

    // Find all h2 elements to see what's on the page
    const allH2 = await page.locator('h2').allTextContents();
    console.log('4. All H2 elements on page:', JSON.stringify(allH2));

    // Find language switcher
    console.log('5. Looking for language switcher...');
    const langButton = page.locator('button:has-text("EN"), button:has(svg)').first();
    const isLangButtonVisible = await langButton.isVisible().catch(() => false);
    console.log('   Language button visible:', isLangButtonVisible);

    if (isLangButtonVisible) {
      await page.screenshot({ path: 'test-results/debug-02-before-switch.png', fullPage: true });

      // Click language switcher
      console.log('6. Clicking language switcher...');
      await langButton.click();
      await page.waitForTimeout(1000);

      await page.screenshot({ path: 'test-results/debug-03-dropdown-open.png', fullPage: true });
      console.log('✅ Screenshot saved: debug-03-dropdown-open.png');

      // Click Arabic option
      console.log('7. Clicking Arabic option...');
      const arabicOption = page.locator('button:has-text("العربية"), div:has-text("العربية")').first();
      const isArabicVisible = await arabicOption.isVisible().catch(() => false);
      console.log('   Arabic option visible:', isArabicVisible);

      if (isArabicVisible) {
        await arabicOption.click();
        await page.waitForTimeout(2000);

        await page.screenshot({ path: 'test-results/debug-04-after-switch.png', fullPage: true });
        console.log('✅ Screenshot saved: debug-04-after-switch.png');

        // Check HTML lang after switch
        const htmlLangAfter = await page.getAttribute('html', 'lang');
        console.log('8. HTML lang after switch:', htmlLangAfter);

        // Check direction
        const direction = await page.getAttribute('html', 'dir');
        console.log('9. HTML dir attribute:', direction);

        // Find all h2 elements after switch
        const allH2After = await page.locator('h2').allTextContents();
        console.log('10. All H2 elements after switch:', JSON.stringify(allH2After));

        // Check for Arabic Quick Actions
        const arabicQuickActions = await page.locator('h2').filter({ hasText: 'إجراءات سريعة' }).textContent().catch(() => null);
        console.log('11. Arabic Quick Actions found:', arabicQuickActions);

        // Check page content
        const pageContent = await page.content();
        const hasArabicText = pageContent.includes('إجراءات سريعة');
        console.log('12. Page HTML contains Arabic text:', hasArabicText);

        // Get the actual text of the first h2
        const firstH2 = await page.locator('h2').first().textContent();
        console.log('13. First H2 text content:', firstH2);

        console.log('\n=== TEST COMPLETE ===\n');
      } else {
        console.log('❌ Arabic option not visible in dropdown!');
      }
    } else {
      console.log('❌ Language switcher button not found!');
    }
  });

  test('Check all pages for bilingual support', async ({ page }) => {
    console.log('\n=== CHECKING ALL PAGES ===\n');

    // Login
    await page.goto('http://localhost:3000');
    await page.fill('input#username', 'admin');
    await page.fill('input#password', 'Admin@123');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    await page.waitForTimeout(1000);

    const pages = [
      { path: '/roles', name: 'Roles', expectedEN: 'Roles', expectedAR: 'الأدوار' },
      { path: '/fees', name: 'Fees', expectedEN: 'Fees', expectedAR: 'الرسوم' },
      { path: '/reports', name: 'Reports', expectedEN: 'Reports', expectedAR: 'التقارير' },
    ];

    for (const pageInfo of pages) {
      console.log(`\n--- Testing: ${pageInfo.name} ---`);

      // Go to page
      await page.goto(`http://localhost:3000${pageInfo.path}`);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1500);

      // Screenshot in English
      await page.screenshot({
        path: `test-results/debug-${pageInfo.name.toLowerCase()}-en.png`,
        fullPage: true
      });
      console.log(`✅ English screenshot: debug-${pageInfo.name.toLowerCase()}-en.png`);

      // Get all text on page
      const pageTextEN = await page.locator('body').textContent();
      console.log(`  Contains expected EN text (${pageInfo.expectedEN}):`, pageTextEN?.includes(pageInfo.expectedEN));

      // Switch to Arabic
      const langButton = page.locator('button:has-text("EN")').first();
      if (await langButton.isVisible().catch(() => false)) {
        await langButton.click();
        await page.waitForTimeout(500);

        const arabicOption = page.locator('button:has-text("العربية")').first();
        if (await arabicOption.isVisible().catch(() => false)) {
          await arabicOption.click();
          await page.waitForTimeout(1500);

          // Screenshot in Arabic
          await page.screenshot({
            path: `test-results/debug-${pageInfo.name.toLowerCase()}-ar.png`,
            fullPage: true
          });
          console.log(`✅ Arabic screenshot: debug-${pageInfo.name.toLowerCase()}-ar.png`);

          // Get all text after switch
          const pageTextAR = await page.locator('body').textContent();
          console.log(`  Contains expected AR text (${pageInfo.expectedAR}):`, pageTextAR?.includes(pageInfo.expectedAR));

          // Switch back to English
          const langButtonAR = page.locator('button:has-text("عر")').first();
          if (await langButtonAR.isVisible().catch(() => false)) {
            await langButtonAR.click();
            await page.waitForTimeout(500);
            const englishOption = page.locator('button:has-text("English")').first();
            if (await englishOption.isVisible().catch(() => false)) {
              await englishOption.click();
              await page.waitForTimeout(500);
            }
          }
        }
      }
    }

    console.log('\n=== ALL PAGES CHECKED ===\n');
  });
});
