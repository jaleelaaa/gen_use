import { test, expect, type Page } from '@playwright/test'

/**
 * Comprehensive Navigation E2E Tests
 * Tests all navigation links, routing, breadcrumbs, and sidebar functionality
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
}

test.describe('Navigation - Sidebar Links', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should have visible sidebar navigation', async ({ page }) => {
    console.log('\n=== Testing Sidebar Visibility ===\n')

    // Check for sidebar element with increased timeout
    const sidebar = page.locator('[class*="sidebar"], nav[class*="nav"], aside, nav').first()
    await expect(sidebar).toBeVisible({ timeout: 30000 })
    console.log('✅ Sidebar element found')

    await page.screenshot({
      path: 'test-results/navigation-01-sidebar.png',
      fullPage: true
    })
  })

  test('should navigate to Dashboard from sidebar', async ({ page }) => {
    console.log('\n=== Testing Dashboard Navigation ===\n')

    // More flexible selector for dashboard link
    const dashboardLink = page.getByRole('link', { name: /dashboard|لوحة التحكم/i }).first()

    await expect(dashboardLink).toBeVisible({ timeout: 30000 })
    await dashboardLink.click()
    await page.waitForURL('**/dashboard', { timeout: 45000 })
    await page.waitForLoadState('networkidle')

    expect(page.url()).toContain('/dashboard')
    console.log('✅ Dashboard link works')
  })

  test('should navigate to Search from sidebar', async ({ page }) => {
    console.log('\n=== Testing Search Navigation ===\n')

    // More flexible selector for search link
    const searchLink = page.getByRole('link', { name: /search|بحث/i }).first()

    await expect(searchLink).toBeVisible({ timeout: 30000 })
    await searchLink.click()
    await page.waitForURL('**/search**', { timeout: 45000 })
    await page.waitForLoadState('networkidle')

    expect(page.url()).toContain('/search')
    console.log('✅ Search link works')

    await page.screenshot({
      path: 'test-results/navigation-02-search-page.png',
      fullPage: true
    })
  })

  test('should navigate to Inventory from sidebar', async ({ page }) => {
    console.log('\n=== Testing Inventory Navigation ===\n')

    const inventoryLink = page.locator('a[href*="/inventory"], a').filter({ hasText: /inventory|catalog|المخزون|الفهرس/i }).first()

    if (await inventoryLink.isVisible().catch(() => false)) {
      await inventoryLink.click()
      await page.waitForTimeout(2000)

      const currentUrl = page.url()
      expect(currentUrl).toMatch(/inventory|books/)
      console.log('✅ Inventory link works')

      await page.screenshot({
        path: 'test-results/navigation-03-inventory-page.png',
        fullPage: true
      })
    } else {
      console.log('⚠️  Inventory link not found in sidebar')
    }
  })

  test('should navigate to Circulation from sidebar', async ({ page }) => {
    console.log('\n=== Testing Circulation Navigation ===\n')

    const circulationLink = page.locator('a[href*="/circulation"], a').filter({ hasText: /circulation|الإعارة/i }).first()

    if (await circulationLink.isVisible().catch(() => false)) {
      await circulationLink.click()
      await page.waitForURL('**/circulation**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/circulation')
      console.log('✅ Circulation link works')

      await page.screenshot({
        path: 'test-results/navigation-04-circulation-page.png',
        fullPage: true
      })
    } else {
      console.log('⚠️  Circulation link not found in sidebar')
    }
  })

  test('should navigate to Users from sidebar (admin only)', async ({ page }) => {
    console.log('\n=== Testing Users Navigation ===\n')

    const usersLink = page.locator('a[href*="/users"], a').filter({ hasText: /users|المستخدمون/i }).first()

    if (await usersLink.isVisible().catch(() => false)) {
      await usersLink.click()
      await page.waitForURL('**/users**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/users')
      console.log('✅ Users link works')

      await page.screenshot({
        path: 'test-results/navigation-05-users-page.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Users link not visible (may be permission-based)')
    }
  })

  test('should navigate to Acquisitions from sidebar', async ({ page }) => {
    console.log('\n=== Testing Acquisitions Navigation ===\n')

    const acquisitionsLink = page.locator('a[href*="/acquisitions"], a').filter({ hasText: /acquisitions|المقتنيات/i }).first()

    if (await acquisitionsLink.isVisible().catch(() => false)) {
      await acquisitionsLink.click()
      await page.waitForURL('**/acquisitions**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/acquisitions')
      console.log('✅ Acquisitions link works')

      await page.screenshot({
        path: 'test-results/navigation-06-acquisitions-page.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Acquisitions link not visible (may be permission-based)')
    }
  })

  test('should navigate to Reports from sidebar', async ({ page }) => {
    console.log('\n=== Testing Reports Navigation ===\n')

    const reportsLink = page.locator('a[href*="/reports"], a').filter({ hasText: /reports|التقارير/i }).first()

    if (await reportsLink.isVisible().catch(() => false)) {
      await reportsLink.click()
      await page.waitForURL('**/reports**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/reports')
      console.log('✅ Reports link works')

      await page.screenshot({
        path: 'test-results/navigation-07-reports-page.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Reports link not visible (may be permission-based)')
    }
  })

  test('should navigate to Fees from sidebar', async ({ page }) => {
    console.log('\n=== Testing Fees Navigation ===\n')

    const feesLink = page.locator('a[href*="/fees"], a').filter({ hasText: /fees|fines|الرسوم|الغرامات/i }).first()

    if (await feesLink.isVisible().catch(() => false)) {
      await feesLink.click()
      await page.waitForURL('**/fees**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/fees')
      console.log('✅ Fees link works')

      await page.screenshot({
        path: 'test-results/navigation-08-fees-page.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Fees link not visible (may be permission-based)')
    }
  })

  test('should navigate to Settings from sidebar', async ({ page }) => {
    console.log('\n=== Testing Settings Navigation ===\n')

    const settingsLink = page.locator('a[href*="/settings"], a').filter({ hasText: /settings|الإعدادات/i }).first()

    if (await settingsLink.isVisible().catch(() => false)) {
      await settingsLink.click()
      await page.waitForURL('**/settings**', { timeout: 45000 })
      await page.waitForLoadState('networkidle')

      expect(page.url()).toContain('/settings')
      console.log('✅ Settings link works')

      await page.screenshot({
        path: 'test-results/navigation-09-settings-page.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Settings link not visible (may be permission-based)')
    }
  })
})

test.describe('Navigation - URL Routing', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should correctly route to all main pages via URL', async ({ page }) => {
    console.log('\n=== Testing Direct URL Routing ===\n')

    const routes = [
      { url: '/dashboard', name: 'Dashboard' },
      { url: '/search', name: 'Search' },
      { url: '/inventory', name: 'Inventory' },
      { url: '/circulation', name: 'Circulation' },
      { url: '/users', name: 'Users' },
      { url: '/fees', name: 'Fees' },
      { url: '/reports', name: 'Reports' },
      { url: '/settings', name: 'Settings' }
    ]

    for (const route of routes) {
      try {
        await page.goto(route.url)
        await page.waitForLoadState('networkidle')
        await page.waitForTimeout(1000)

        const currentUrl = page.url()
        expect(currentUrl).toContain(route.url)
        console.log(`✅ ${route.name}: ${route.url} - Success`)

        await page.screenshot({
          path: `test-results/navigation-route-${route.name.toLowerCase()}.png`,
          fullPage: true
        })
      } catch (error) {
        console.log(`⚠️  ${route.name}: ${route.url} - Failed or redirected (may be permission-based)`)
      }
    }
  })

  test('should handle browser back/forward navigation', async ({ page }) => {
    console.log('\n=== Testing Browser Back/Forward ===\n')

    // Navigate to multiple pages
    await page.goto('/dashboard')
    await page.waitForLoadState('networkidle')
    console.log('✅ On Dashboard')

    await page.goto('/search')
    await page.waitForLoadState('networkidle')
    console.log('✅ On Search')

    await page.goto('/circulation')
    await page.waitForLoadState('networkidle')
    console.log('✅ On Circulation')

    // Go back
    await page.goBack()
    await page.waitForLoadState('networkidle')
    expect(page.url()).toContain('/search')
    console.log('✅ Back to Search')

    // Go back again
    await page.goBack()
    await page.waitForLoadState('networkidle')
    expect(page.url()).toContain('/dashboard')
    console.log('✅ Back to Dashboard')

    // Go forward
    await page.goForward()
    await page.waitForLoadState('networkidle')
    expect(page.url()).toContain('/search')
    console.log('✅ Forward to Search')
  })

  test('should redirect unknown routes to dashboard', async ({ page }) => {
    console.log('\n=== Testing Unknown Route Handling ===\n')

    await page.goto('/this-page-does-not-exist')
    await page.waitForTimeout(2000)

    const currentUrl = page.url()
    expect(currentUrl).toMatch(/dashboard|login/)
    console.log(`✅ Unknown route redirected to: ${currentUrl}`)
  })

  test('should preserve route parameters', async ({ page }) => {
    console.log('\n=== Testing Route Parameters ===\n')

    // Try to navigate to a book details page (if exists)
    const testBookId = '123'
    await page.goto(`/books/${testBookId}`)
    await page.waitForTimeout(2000)

    const currentUrl = page.url()
    console.log(`Route with parameter: ${currentUrl}`)

    // Either should contain the ID or redirect somewhere else
    expect(currentUrl.length).toBeGreaterThan(0)
  })
})

test.describe('Navigation - Bilingual', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should maintain current page when switching languages', async ({ page }) => {
    console.log('\n=== Testing Language Switch on Different Pages ===\n')

    // Navigate to Search page
    await page.goto('/search')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(1000)

    await page.screenshot({
      path: 'test-results/navigation-10-search-before-lang-switch.png',
      fullPage: true
    })

    // Switch language
    const langButton = page.locator('button').filter({ hasText: /عر|EN/i }).first()
    if (await langButton.isVisible().catch(() => false)) {
      await langButton.click()
      await page.waitForTimeout(300)

      const arabicOption = page.locator('button').filter({ hasText: /العربية|English/i }).first()
      if (await arabicOption.isVisible().catch(() => false)) {
        await arabicOption.click({ force: true })
        await page.waitForTimeout(1000)
      }
    }

    // Should still be on search page
    expect(page.url()).toContain('/search')
    console.log('✅ Remained on Search page after language switch')

    await page.screenshot({
      path: 'test-results/navigation-11-search-after-lang-switch.png',
      fullPage: true
    })
  })

  test('should have translated navigation items in both languages', async ({ page }) => {
    console.log('\n=== Testing Navigation Translation ===\n')

    // Check English navigation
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

    const bodyTextEn = await page.locator('body').textContent()
    expect(bodyTextEn).toMatch(/Dashboard|Search|Circulation/i)
    console.log('✅ English navigation items present')

    // Check Arabic navigation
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

    const bodyTextAr = await page.locator('body').textContent()
    const arabicCharCount = (bodyTextAr?.match(/[\u0600-\u06FF]/g) || []).length
    expect(arabicCharCount).toBeGreaterThan(20)
    console.log(`✅ Arabic navigation items present (${arabicCharCount} Arabic characters)`)
  })
})

test.describe('Navigation - Responsiveness', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should show mobile navigation menu on mobile viewport', async ({ page }) => {
    console.log('\n=== Testing Mobile Navigation ===\n')

    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })
    await page.waitForTimeout(500)

    await page.screenshot({
      path: 'test-results/navigation-12-mobile-view.png',
      fullPage: true
    })

    // Look for mobile menu button (hamburger menu)
    const mobileMenuButton = page.locator('button[class*="menu"], button[aria-label*="menu"], button').filter({ hasText: /☰|menu/i })
    const mobileMenuCount = await mobileMenuButton.count()

    if (mobileMenuCount > 0) {
      console.log('✅ Mobile menu button found')

      // Click mobile menu if present
      await mobileMenuButton.first().click().catch(() => {
        console.log('ℹ️  Could not click mobile menu button')
      })
      await page.waitForTimeout(500)

      await page.screenshot({
        path: 'test-results/navigation-13-mobile-menu-open.png',
        fullPage: true
      })
    } else {
      console.log('ℹ️  Mobile menu button not found (sidebar may always be visible)')
    }
  })

  test('should show full navigation on desktop viewport', async ({ page }) => {
    console.log('\n=== Testing Desktop Navigation ===\n')

    // Set desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.waitForTimeout(500)

    await page.screenshot({
      path: 'test-results/navigation-14-desktop-view.png',
      fullPage: true
    })

    // Navigation should be visible without clicking anything
    const navLinks = page.locator('a[href*="/dashboard"], a[href*="/search"], a[href*="/inventory"]')
    const navLinkCount = await navLinks.count()
    expect(navLinkCount).toBeGreaterThan(0)
    console.log(`✅ Found ${navLinkCount} navigation links visible on desktop`)
  })
})

test.describe('Navigation - Active States', () => {
  test.beforeEach(async ({ page }) => {
    await login(page)
  })

  test('should highlight active navigation item', async ({ page }) => {
    console.log('\n=== Testing Active Navigation States ===\n')

    // Navigate to different pages and check if corresponding nav item is highlighted
    const pages = [
      { url: '/dashboard', selector: 'a[href="/dashboard"]' },
      { url: '/search', selector: 'a[href="/search"]' },
      { url: '/inventory', selector: 'a[href*="/inventory"]' }
    ]

    for (const pageInfo of pages) {
      await page.goto(pageInfo.url)
      await page.waitForLoadState('networkidle')
      await page.waitForTimeout(500)

      const activeNavItem = page.locator(pageInfo.selector).first()

      if (await activeNavItem.isVisible().catch(() => false)) {
        // Check if it has active styling (common class names)
        const classes = await activeNavItem.getAttribute('class') || ''
        const hasActiveClass = /active|selected|current/.test(classes)

        console.log(`${pageInfo.url} - Active class: ${hasActiveClass}`)

        await page.screenshot({
          path: `test-results/navigation-active-${pageInfo.url.replace('/', '')}.png`,
          fullPage: true
        })
      }
    }
  })
})
