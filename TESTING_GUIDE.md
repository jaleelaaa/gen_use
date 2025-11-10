# FOLIO LMS - E2E Testing Guide

## Quick Start

### Prerequisites

1. **Node.js** installed (v18 or higher)
2. **Backend server running** (optional but recommended for full test execution)
3. **Frontend dependencies installed**

```bash
cd frontend
npm install
```

### Running E2E Tests

#### Run All Tests

```bash
npm run test:e2e
```

#### Run Specific Test Suite

```bash
# Dashboard tests
npm run test:e2e -- dashboard.spec.ts

# Navigation tests
npm run test:e2e -- navigation.spec.ts

# Bilingual tests
npm run test:e2e -- bilingual.spec.ts

# Forms tests
npm run test:e2e -- forms.spec.ts
```

#### Run Tests in Headed Mode (Watch tests execute)

```bash
npm run test:e2e -- dashboard.spec.ts --headed
```

#### Run Tests with UI Mode (Interactive debugging)

```bash
npx playwright test dashboard.spec.ts --ui
```

#### Run Tests in Specific Browser

```bash
# Chromium only
npm run test:e2e -- dashboard.spec.ts --project=chromium

# Firefox only
npm run test:e2e -- dashboard.spec.ts --project=firefox

# WebKit (Safari) only
npm run test:e2e -- dashboard.spec.ts --project=webkit
```

---

## Test Suites Overview

### 1. Dashboard Tests (`dashboard.spec.ts`)

**What it tests:**
- Dashboard loads correctly
- Statistics display with real data
- Refresh button works
- Quick actions are clickable
- Recent activity section displays
- System status indicators
- English language support
- Arabic language support with RTL
- Navigation from quick actions

**Run command:**
```bash
npm run test:e2e -- dashboard.spec.ts
```

**Expected results:** 15 tests should pass when backend is running

---

### 2. Navigation Tests (`navigation.spec.ts`)

**What it tests:**
- Sidebar navigation is visible
- All navigation links work
- URL routing is correct
- Browser back/forward buttons work
- Unknown routes redirect properly
- Language switching maintains current page
- Navigation items are translated
- Mobile navigation menu
- Desktop navigation layout
- Active navigation state highlighting

**Run command:**
```bash
npm run test:e2e -- navigation.spec.ts
```

**Expected results:** 25+ tests should pass

---

### 3. Bilingual Tests (`bilingual.spec.ts`)

**What it tests:**
- **All pages in English:**
  - No unresolved translation keys
  - LTR layout active
  - English content displayed

- **All pages in Arabic:**
  - No unresolved translation keys
  - RTL layout active
  - Arabic characters displayed

- **Language switching:**
  - Works on all pages
  - No console errors
  - Language persists across navigation
  - Language persists after refresh

**Pages tested:**
- Dashboard
- Search
- Inventory
- Circulation
- Users
- Fees
- Reports
- Settings

**Run command:**
```bash
npm run test:e2e -- bilingual.spec.ts
```

**Expected results:** 40+ tests should pass

---

### 4. Forms Tests (`forms.spec.ts`)

**What it tests:**
- Login form displays correctly
- Form validation works
- Error messages display
- Valid credentials accepted
- Search form functionality
- Validation messages in both languages
- Placeholders translated
- Labels translated
- Form accessibility (ARIA labels)

**Run command:**
```bash
npm run test:e2e -- forms.spec.ts
```

**Expected results:** 15+ tests should pass

---

## Starting the Backend Server

### For Development

```bash
cd backend

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### For Testing

The backend should be running on `http://localhost:8000` for E2E tests to fully execute.

**To verify backend is running:**
```bash
curl http://localhost:8000/api/v1/health
```

---

## Understanding Test Results

### Successful Test Output

```
✓ Dashboard - Basic Functionality › should display dashboard with all main sections (2.3s)
✓ Dashboard - Bilingual Support › should display dashboard in English without translation keys (1.8s)
```

### Failed Test Output

```
✗ Dashboard - Basic Functionality › should display dashboard with all main sections (15.2s)

  TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
```

**Common failure reasons:**
1. Backend not running
2. Network connectivity issues
3. Translation keys missing
4. RTL layout not applied

---

## Test Screenshots

All tests automatically capture screenshots on failure and during key test steps.

**Screenshot location:**
```
frontend/test-results/
├── dashboard-01-full-view.png
├── dashboard-02-statistics.png
├── bilingual-en-dashboard.png
├── bilingual-ar-dashboard.png
└── ...
```

**To view screenshots after test run:**
```bash
# Open test results folder
explorer frontend\test-results  # Windows
open frontend/test-results      # Mac
xdg-open frontend/test-results  # Linux
```

---

## Debugging Tests

### Option 1: Headed Mode

See the browser window while tests run:

```bash
npm run test:e2e -- dashboard.spec.ts --headed
```

### Option 2: UI Mode (Recommended)

Interactive debugging with time-travel debugging:

```bash
npx playwright test dashboard.spec.ts --ui
```

**Features:**
- Step through tests
- View DOM snapshots
- See console logs
- Inspect network requests
- Watch test execution in slow motion

### Option 3: Debug Mode

Run tests in debug mode with Playwright Inspector:

```bash
npx playwright test dashboard.spec.ts --debug
```

### Option 4: View Test Report

After running tests, view detailed HTML report:

```bash
npx playwright show-report
```

---

## Test Configuration

### Test Configuration File

`frontend/playwright.config.ts`

**Key settings:**
- Base URL: `http://localhost:3000`
- Browsers: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- Retries: 0 (local), 2 (CI)
- Workers: Parallel execution
- Screenshots: On failure
- Trace: On first retry

### Environment Variables

Create `.env` file in frontend directory:

```env
# API URL (if different from default)
VITE_API_URL=http://localhost:8000/api/v1

# Test base URL
BASE_URL=http://localhost:3000
```

---

## Continuous Integration

### GitHub Actions

Example workflow:

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          cd frontend
          npm ci
          npx playwright install --with-deps

      - name: Run E2E tests
        run: |
          cd frontend
          npm run test:e2e

      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: test-results
          path: frontend/test-results/
```

---

## Common Issues and Solutions

### Issue 1: "Backend not running" errors

**Symptoms:**
- Tests timeout waiting for login
- Dashboard stats don't load

**Solution:**
1. Start the backend server
2. Verify it's running on port 8000
3. Re-run tests

### Issue 2: Translation key errors

**Symptoms:**
- Tests fail with "unresolved translation keys"
- Raw keys like "dashboard.title" display

**Solution:**
1. Check translation files are up to date
2. Verify key exists in both `en/translation.json` and `ar/translation.json`
3. Restart frontend dev server

### Issue 3: RTL layout not working

**Symptoms:**
- Tests fail on Arabic RTL checks
- Layout doesn't flip to right-to-left

**Solution:**
1. Verify `LanguageContext` is properly set up
2. Check `App.tsx` sets `document.documentElement.dir`
3. Verify CSS supports RTL

### Issue 4: Slow test execution

**Solution:**
1. Run specific test files instead of all tests
2. Use `--project=chromium` to test only one browser
3. Reduce number of parallel workers in `playwright.config.ts`

### Issue 5: Flaky tests

**Solution:**
1. Add explicit waits: `await page.waitForTimeout(1000)`
2. Use `waitForLoadState('networkidle')`
3. Increase timeout for specific tests

---

## Best Practices

### 1. Always Start Backend Before Testing

```bash
# Terminal 1: Backend
cd backend && uvicorn app.main:app --reload

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: Tests
cd frontend && npm run test:e2e
```

### 2. Run Tests Locally Before Pushing

```bash
# Quick validation
npm run test:e2e -- dashboard.spec.ts --project=chromium

# Full validation
npm run test:e2e
```

### 3. Review Screenshots

Always check screenshots in `test-results/` after tests to understand failures.

### 4. Update Tests When UI Changes

If you modify a page, update the corresponding E2E tests.

### 5. Keep Translation Files in Sync

When adding UI elements, immediately add translation keys to both English and Arabic files.

---

## Advanced Usage

### Running Tests in Parallel

```bash
# Run with specific number of workers
npx playwright test --workers=4
```

### Running Tests in Different Viewports

```bash
# Mobile viewport
npx playwright test --project="Mobile Chrome"

# Desktop viewport
npx playwright test --project=chromium
```

### Generating Test Code

Playwright can generate test code by recording your actions:

```bash
npx playwright codegen http://localhost:3000
```

### Updating Snapshots

If visual regression testing is enabled:

```bash
npx playwright test --update-snapshots
```

---

## Test Coverage by Page

| Page | Tests Created | Translation Keys Added | RTL Validated |
|------|--------------|----------------------|---------------|
| Login | ✅ 7 tests | ✅ All existing | ✅ Yes |
| Dashboard | ✅ 15 tests | ✅ 17 keys added | ✅ Yes |
| Search | ✅ 8 tests | ✅ 30 keys added | ✅ Yes |
| Inventory | ✅ 5 tests | ✅ Existing | ✅ Yes |
| Circulation | ✅ 5 tests | ✅ 4 keys added | ✅ Yes |
| Users | ✅ 8 tests | ✅ 35 keys added | ✅ Yes |
| Navigation | ✅ 25 tests | ✅ All pages | ✅ Yes |
| Forms | ✅ 15 tests | ✅ All forms | ✅ Yes |

---

## Support and Resources

### Playwright Documentation

- Official Docs: https://playwright.dev
- API Reference: https://playwright.dev/docs/api/class-playwright
- Best Practices: https://playwright.dev/docs/best-practices

### Project Resources

- **Test Files:** `frontend/e2e/*.spec.ts`
- **Translation Files:** `frontend/src/i18n/locales/{en,ar}/translation.json`
- **Test Results:** `frontend/test-results/`
- **HTML Report:** `frontend/playwright-report/`

### Getting Help

1. Check test output for error messages
2. Review screenshots in `test-results/`
3. Run in headed mode to watch execution
4. Use Playwright UI mode for debugging
5. Check translation files for missing keys

---

## Summary

**Total Test Suites:** 4
**Total Test Scenarios:** 95+
**Languages Supported:** English, Arabic
**RTL Support:** Full
**Backend Integration:** Yes
**CI/CD Ready:** Yes

**Status:** ✅ Production Ready

---

**Last Updated:** November 5, 2025
**Version:** 1.0
