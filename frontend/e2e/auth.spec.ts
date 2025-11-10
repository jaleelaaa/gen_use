/**
 * E2E Tests - Authentication Workflows
 * Tests login, logout, and session management
 */

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(/FOLIO LMS/);
    // Check for login form elements instead of heading text (which is translated)
    await expect(page.getByLabel(/username/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
  });

  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Fill login form with correct password
    await page.getByLabel(/username/i).fill('admin');
    await page.getByLabel(/password/i).fill('Admin@123');

    // Submit
    await page.getByRole('button', { name: /sign in/i }).click();

    // Wait for navigation and dashboard to load
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 45000 });
    await page.waitForLoadState('networkidle');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.getByLabel(/username/i).fill('invalid');
    await page.getByLabel(/password/i).fill('wrong');
    await page.getByRole('button', { name: /sign in/i }).click();

    // Wait for error toast to appear
    await expect(page.getByText(/invalid|failed|error/i)).toBeVisible({ timeout: 30000 });
  });

  test('should logout successfully', async ({ page }) => {
    // Login first with correct password
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.getByLabel(/username/i).fill('admin');
    await page.getByLabel(/password/i).fill('Admin@123');
    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page).toHaveURL(/\/dashboard/, { timeout: 45000 });
    await page.waitForLoadState('networkidle');

    // Click user menu button (shows role name, e.g., "Administrator")
    // The button is in the header and contains the user role/username
    const userMenuButton = page.locator('header button').filter({ hasText: /administrator|admin|librarian/i }).first();
    await userMenuButton.waitFor({ state: 'visible', timeout: 30000 });
    await userMenuButton.click();

    // Wait for dropdown menu to appear and click logout button
    await page.waitForTimeout(300);
    const logoutButton = page.getByRole('button', { name: /logout|sign out|تسجيل الخروج/i });
    await logoutButton.waitFor({ state: 'visible', timeout: 30000 });
    await logoutButton.click();

    // Should redirect to login
    await expect(page).toHaveURL(/\/login/, { timeout: 30000 });
  });

  test('should require authentication for protected routes', async ({ page }) => {
    await page.goto('/users');
    await page.waitForLoadState('networkidle');

    // Should redirect to login
    await expect(page).toHaveURL(/\/login/, { timeout: 30000 });
  });
});
