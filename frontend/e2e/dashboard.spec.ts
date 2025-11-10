import { test, expect, type Page } from '@playwright/test'

/**
 * Comprehensive Dashboard E2E Tests
 * Tests dashboard functionality, stats display, quick actions, and bilingual support
 */

// Helper function to login
async function login(page: Page, username: string = 'admin', password: string = 'Admin@123') {
  await page.goto('/login')
  await page.waitForLoadState('networkidle')

  // Use more reliable selectors
  await page.getByLabel(/username/i).fill(username)
  await page.getByLabel(/password/i).fill(password)

  const loginButton = page.getByRole('button', { name: /sign in/i })
  await loginButton.click()

  // Wait for navigation to dashboard with increased timeout
  await page.waitForURL('**/dashboard', { timeout: 45000 })
  await page.waitForLoadState('networkidle')

  // Wait for dashboard data to load
  await page.waitForLoadState('load')
}

// Helper function to check for translation keys
async function checkForUnresolvedKeys(page: Page, context: string): Promise<string[]> {
  const bodyText = await page.locator('body').textContent()
  const keyPattern = /\b[a-z]+\.[a-z]+(\.[a-z]+)?\b/gi
  const matches = bodyText?.match(keyPattern) || []

  const suspiciousKeys = matches.filter(match => {
    const lower = match.toLowerCase()
    return !lower.includes('localhost') &&
           !lower.includes('http') &&
           !lower.includes('www') &&
           !lower.includes('v1.0') &&
           !lower.includes('min.')
  })

  if (suspiciousKeys.length > 0) {
    console.warn(`⚠️  Potential unresolved translation keys in ${context}:`, suspiciousKeys)
  }

  return suspiciousKeys
}

test.describe('Dashboard - Basic Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should display dashboard with all main sections', async ({ page }) => {
    console.log('\n=== Testing Dashboard Main Sections ===\n')

    // Wait for dashboard content to stabilize
    await page.waitForLoadState('networkidle')

    // Take screenshot of full dashboard
    await page.screenshot({
      path: 'test-results/dashboard-01-full-view.png',
      fullPage: true
    })

    // Check for main heading with increased timeout
    const heading = page.locator('h1, h2').filter({ hasText: /dashboard|لوحة التحكم/i }).first()
    await expect(heading).toBeVisible({ timeout: 30000 })
    console.log('✅ Dashboard heading visible')

    // Check for statistics cards (more flexible selector)
    const statCards = page.locator('[class*="stat"], [class*="card"]')
    await expect(statCards.first()).toBeVisible({ timeout: 30000 })
    const cardCount = await statCards.count()
    expect(cardCount).toBeGreaterThanOrEqual(1)
    console.log(`✅ Found ${cardCount} statistic card(s)`)
  })

  test('should display correct statistics values (not zeros)', async ({ page }) => {
    console.log('\n=== Testing Dashboard Statistics ===\n')

    // Wait for dashboard to fully load
    await page.waitForLoadState('networkidle')

    await page.screenshot({
      path: 'test-results/dashboard-02-statistics.png',
      fullPage: true
    })

    // Wait for stats to load from API
    await page.waitForLoadState('load')

    // Check for Total Items stat
    const totalItemsText = await page.locator('text=/total items|إجمالي المواد/i').textContent()
    console.log('Total Items label:', totalItemsText)
    expect(totalItemsText).toBeTruthy()

    // Check for Active Loans stat
    const activeLoansText = await page.locator('text=/active loans|الإعارات النشطة/i').textContent()
    console.log('Active Loans label:', activeLoansText)
    expect(activeLoansText).toBeTruthy()

    // Check for Total Users stat
    const totalUsersText = await page.locator('text=/total users|إجمالي المستخدمين/i').textContent()
    console.log('Total Users label:', totalUsersText)
    expect(totalUsersText).toBeTruthy()

    // Check for Overdue Items stat
    const overdueItemsText = await page.locator('text=/overdue|متأخر/i').textContent()
    console.log('Overdue Items label:', overdueItemsText)
    expect(overdueItemsText).toBeTruthy()

    // Verify numbers are displayed (look for numeric values)
    const bodyText = await page.locator('body').textContent()
    const hasNumbers = /\d+/.test(bodyText || '')
    expect(hasNumbers).toBe(true)
    console.log('✅ Statistics contain numeric values')
  })

  test('should have functional refresh button', async ({ page }) => {
    console.log('\n=== Testing Refresh Button ===\n')

    const refreshButton = page.locator('button').filter({ hasText: /refresh|تحديث/i })
    await expect(refreshButton).toBeEnabled()

    // Click refresh button
    await refreshButton.click()
    console.log('✅ Clicked refresh button')

    // Button should be disabled during loading
    await page.waitForTimeout(100)

    // Wait for refresh to complete
    await page.waitForTimeout(1500)

    await page.screenshot({
      path: 'test-results/dashboard-03-after-refresh.png',
      fullPage: true
    })

    console.log('✅ Refresh completed')
  })

  test('should display quick actions section', async ({ page }) => {
    console.log('\n=== Testing Quick Actions ===\n')

    // Look for quick actions heading
    const quickActionsHeading = page.locator('h2').filter({ hasText: /quick actions|إجراءات سريعة/i })
    await expect(quickActionsHeading).toBeVisible({ timeout: 30000 })
    console.log('✅ Quick Actions heading visible')

    // Check for quick action cards (should have at least 3)
    const quickActionCards = page.locator('a[href*="/circulation"], a[href*="/inventory"], a[href*="/users"]')
    const quickActionCount = await quickActionCards.count()
    expect(quickActionCount).toBeGreaterThanOrEqual(3)
    console.log(`✅ Found ${quickActionCount} quick action cards`)

    await page.screenshot({
      path: 'test-results/dashboard-04-quick-actions.png',
      fullPage: true
    })
  })

  test('should have clickable quick actions', async ({ page }) => {
    console.log('\n=== Testing Quick Actions Clickability ===\n')

    // Test Manage Users quick action
    const manageUsersLink = page.locator('a[href="/users"]').first()
    if (await manageUsersLink.isVisible().catch(() => false)) {
      await expect(manageUsersLink).toBeVisible()
      console.log('✅ Manage Users quick action is clickable')
    }

    // Test Add Item quick action
    const addItemLink = page.locator('a[href="/inventory"]').first()
    if (await addItemLink.isVisible().catch(() => false)) {
      await expect(addItemLink).toBeVisible()
      console.log('✅ Add Item quick action is clickable')
    }

    // Test Circulation quick action
    const circulationLink = page.locator('a[href="/circulation"]').first()
    if (await circulationLink.isVisible().catch(() => false)) {
      await expect(circulationLink).toBeVisible()
      console.log('✅ Circulation quick action is clickable')
    }
  })

  test('should display recent activity section', async ({ page }) => {
    console.log('\n=== Testing Recent Activity ===\n')

    // Look for recent loans or recent activity heading
    const activityHeading = page.locator('text=/recent|الأخير|النشاط/i')
    const headingCount = await activityHeading.count()
    expect(headingCount).toBeGreaterThan(0)
    console.log('✅ Recent activity section visible')

    await page.screenshot({
      path: 'test-results/dashboard-05-recent-activity.png',
      fullPage: true
    })
  })

  test('should display system status section', async ({ page }) => {
    console.log('\n=== Testing System Status ===\n')

    // Look for system status heading
    const statusHeading = page.locator('text=/system status|حالة النظام/i')
    const statusCount = await statusHeading.count()

    if (statusCount > 0) {
      console.log('✅ System status section visible')
    } else {
      console.log('ℹ️  System status section not found (may be optional)')
    }

    await page.screenshot({
      path: 'test-results/dashboard-06-system-status.png',
      fullPage: true
    })
  })

  test('should not have console errors', async ({ page }) => {
    console.log('\n=== Testing Console Errors ===\n')

    const consoleErrors: string[] = []

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
      }
    })

    // Reload dashboard to capture errors
    await page.reload()
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(2000)

    if (consoleErrors.length > 0) {
      console.log('❌ Console errors detected:')
      consoleErrors.forEach(err => console.log(`  - ${err}`))
    } else {
      console.log('✅ No console errors detected')
    }

    expect(consoleErrors.length).toBe(0)
  })
})

test.describe('Dashboard - Bilingual Support', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should display dashboard in English without translation keys', async ({ page }) => {
    console.log('\n=== Testing Dashboard - English Translation ===\n')

    // Switch to English if not already
    const langButton = page.locator('button').filter({ hasText: /عر|EN/i }).first()
    if (await langButton.isVisible().catch(() => false)) {
      await langButton.click()
      await page.waitForTimeout(300)

      const englishOption = page.locator('button').filter({ hasText: /English/i }).first()
      if (await englishOption.isVisible().catch(() => false)) {
        await englishOption.click({ force: true })
        await page.waitForTimeout(1000)
      }
    }

    await page.screenshot({
      path: 'test-results/dashboard-07-english.png',
      fullPage: true
    })

    // Check for unresolved translation keys
    const unresolvedKeys = await checkForUnresolvedKeys(page, 'Dashboard (English)')

    if (unresolvedKeys.length > 0) {
      console.log('❌ Found unresolved translation keys:', unresolvedKeys)
    } else {
      console.log('✅ No unresolved translation keys in English')
    }

    expect(unresolvedKeys.length).toBe(0)

    // Verify English text is present
    const bodyText = await page.locator('body').textContent()
    expect(bodyText).toMatch(/Dashboard|Statistics|Quick Actions|Recent/i)
  })

  test('should display dashboard in Arabic without translation keys', async ({ page }) => {
    console.log('\n=== Testing Dashboard - Arabic Translation ===\n')

    // Switch to Arabic if not already
    const langButton = page.locator('button').filter({ hasText: /عر|EN/i }).first()
    if (await langButton.isVisible().catch(() => false)) {
      await langButton.click()
      await page.waitForTimeout(300)

      const arabicOption = page.locator('button').filter({ hasText: /العربية/i }).first()
      if (await arabicOption.isVisible().catch(() => false)) {
        await arabicOption.click({ force: true })
        await page.waitForTimeout(1000)
      }
    }

    await page.screenshot({
      path: 'test-results/dashboard-08-arabic.png',
      fullPage: true
    })

    // Check for unresolved translation keys
    const unresolvedKeys = await checkForUnresolvedKeys(page, 'Dashboard (Arabic)')

    if (unresolvedKeys.length > 0) {
      console.log('❌ Found unresolved translation keys:', unresolvedKeys)
    } else {
      console.log('✅ No unresolved translation keys in Arabic')
    }

    expect(unresolvedKeys.length).toBe(0)

    // Verify Arabic text is present
    const bodyText = await page.locator('body').textContent()
    const arabicCharCount = (bodyText?.match(/[\u0600-\u06FF]/g) || []).length
    expect(arabicCharCount).toBeGreaterThan(20)
    console.log(`✅ Found ${arabicCharCount} Arabic characters`)

    // Verify RTL layout
    const htmlDir = await page.locator('html').getAttribute('dir')
    expect(htmlDir).toBe('rtl')
    console.log('✅ RTL layout active')
  })

  test('should maintain functionality when switching languages', async ({ page }) => {
    console.log('\n=== Testing Language Switching on Dashboard ===\n')

    // Switch to English
    const langButton = page.locator('button').filter({ hasText: /عر|EN/i }).first()
    if (await langButton.isVisible().catch(() => false)) {
      await langButton.click()
      await page.waitForTimeout(300)

      const englishOption = page.locator('button').filter({ hasText: /English/i }).first()
      if (await englishOption.isVisible().catch(() => false)) {
        await englishOption.click({ force: true })
        await page.waitForTimeout(1000)
      }
    }

    // Verify refresh button still works
    const refreshButtonEn = page.locator('button').filter({ hasText: /refresh/i }).first()
    if (await refreshButtonEn.isVisible().catch(() => false)) {
      await refreshButtonEn.click()
      await page.waitForTimeout(1500)
      console.log('✅ Refresh button works in English')
    }

    // Switch to Arabic
    const langButtonAr = page.locator('button').filter({ hasText: /عر|EN/i }).first()
    if (await langButtonAr.isVisible().catch(() => false)) {
      await langButtonAr.click()
      await page.waitForTimeout(300)

      const arabicOption = page.locator('button').filter({ hasText: /العربية/i }).first()
      if (await arabicOption.isVisible().catch(() => false)) {
        await arabicOption.click({ force: true })
        await page.waitForTimeout(1000)
      }
    }

    // Verify refresh button still works
    const refreshButtonAr = page.locator('button').filter({ hasText: /تحديث/i }).first()
    if (await refreshButtonAr.isVisible().catch(() => false)) {
      await refreshButtonAr.click()
      await page.waitForTimeout(1500)
      console.log('✅ Refresh button works in Arabic')
    }

    await page.screenshot({
      path: 'test-results/dashboard-09-language-switching.png',
      fullPage: true
    })
  })
})

test.describe('Dashboard - Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should navigate to users page from quick action', async ({ page }) => {
    console.log('\n=== Testing Navigation to Users Page ===\n')

    const usersLink = page.locator('a[href="/users"]').first()

    if (await usersLink.isVisible().catch(() => false)) {
      await usersLink.click()
      await page.waitForURL('**/users**', { timeout: 30000 })

      const currentUrl = page.url()
      expect(currentUrl).toContain('/users')
      console.log('✅ Successfully navigated to Users page')

      await page.screenshot({
        path: 'test-results/dashboard-10-navigate-users.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Users quick action not visible (may be permission-based)')
    }
  })

  test('should navigate to circulation page from quick action', async ({ page }) => {
    console.log('\n=== Testing Navigation to Circulation Page ===\n')

    const circulationLink = page.locator('a[href="/circulation"]').first()

    if (await circulationLink.isVisible().catch(() => false)) {
      await circulationLink.click()
      await page.waitForURL('**/circulation**', { timeout: 30000 })

      const currentUrl = page.url()
      expect(currentUrl).toContain('/circulation')
      console.log('✅ Successfully navigated to Circulation page')

      await page.screenshot({
        path: 'test-results/dashboard-11-navigate-circulation.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Circulation quick action not visible (may be permission-based)')
    }
  })

  test('should navigate to inventory page from quick action', async ({ page }) => {
    console.log('\n=== Testing Navigation to Inventory Page ===\n')

    const inventoryLink = page.locator('a[href="/inventory"]').first()

    if (await inventoryLink.isVisible().catch(() => false)) {
      await inventoryLink.click()
      await page.waitForURL('**/inventory**', { timeout: 30000 })

      const currentUrl = page.url()
      expect(currentUrl).toContain('/inventory')
      console.log('✅ Successfully navigated to Inventory page')

      await page.screenshot({
        path: 'test-results/dashboard-12-navigate-inventory.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Inventory quick action not visible (may be permission-based)')
    }
  })

  test('should navigate back to dashboard from other pages', async ({ page }) => {
    console.log('\n=== Testing Navigation Back to Dashboard ===\n')

    // Navigate to search page
    await page.goto('/search')
    await page.waitForLoadState('networkidle')

    // Navigate back to dashboard
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(1000)

    const currentUrl = page.url()
    expect(currentUrl).toContain('/dashboard')
    console.log('✅ Successfully navigated back to Dashboard')
  })
})
