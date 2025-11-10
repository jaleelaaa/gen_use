import { test, expect } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const SCREENSHOT_DIR = '../../docs/user-manual/screenshots';
const DOCS_DIR = '../../docs/user-manual/en';

test.describe('Generate User Manual Screenshots', () => {
  test.beforeEach(async ({ page }) => {
    // Ensure directories exist
    mkdirSync(SCREENSHOT_DIR, { recursive: true });
    mkdirSync(DOCS_DIR, { recursive: true });

    // Navigate to the application
    await page.goto('http://localhost:3000');
  });

  test('1. Login Page Documentation', async ({ page }) => {
    console.log('📸 Capturing Login Page...');

    // Take full page screenshot
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/01-login-page.png`,
      fullPage: true
    });

    // Document the login page
    const loginDoc = `
# 1. Login Page

![Login Page](../screenshots/01-login-page.png)

## Overview
The Login page is the entry point to the FOLIO Library Management System. Users must authenticate before accessing system features.

## Elements on Login Page

### 1. Application Logo and Title
- **FOLIO LMS** logo displayed at the top
- Represents the library management system branding

### 2. Login Form
The login form contains:

#### Username Field
- **Label:** "Username"
- **Type:** Text input
- **Required:** Yes
- **Description:** Enter your assigned username

#### Password Field
- **Label:** "Password"
- **Type:** Password input (masked)
- **Required:** Yes
- **Description:** Enter your password

### 3. Language Selector
- **Location:** Top right corner
- **Options:** English (EN) / Arabic (AR)
- **Function:** Switch between English and Arabic interface

### 4. Login Button
- **Label:** "Sign In"
- **Function:** Submit credentials and authenticate
- **Action:** Validates credentials and redirects to Dashboard

## Default User Accounts

| Role | Username | Password | Access Level |
|------|----------|----------|--------------|
| Administrator | \`admin\` | \`Admin@123\` | Full system access |
| Librarian | \`librarian\` | \`Librarian@123\` | Operational access |
| Circulation Staff | \`circulation\` | \`Circulation@123\` | Circulation only |
| Cataloger | \`cataloger\` | \`Cataloger@123\` | Inventory management |
| Patron | \`patron\` | \`Patron@123\` | Self-service access |

## How to Login

### Step 1: Enter Username
1. Click on the "Username" field
2. Type your username (e.g., \`admin\`)

### Step 2: Enter Password
1. Click on the "Password" field
2. Type your password (e.g., \`Admin@123\`)
3. **Note:** Password is masked for security

### Step 3: Click Sign In
1. Click the "Sign In" button
2. System will validate your credentials
3. If successful, you'll be redirected to the Dashboard

## Troubleshooting

### Invalid Credentials Error
- **Error:** "Invalid username or password"
- **Solution:** Check username and password spelling
- **Tip:** Passwords are case-sensitive

### Account Locked
- **Error:** "Account is locked"
- **Solution:** Contact your system administrator
- **Reason:** Too many failed login attempts

### System Not Responding
- **Issue:** Login button does nothing
- **Solution:** Check your internet connection
- **Action:** Refresh the page (F5)

## Security Features

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Session Management
- Sessions expire after 30 minutes of inactivity
- You'll be automatically logged out
- Save your work regularly

## Next Steps
After successful login, you'll be taken to the **Dashboard** (see Chapter 2).
`;

    writeFileSync(`${DOCS_DIR}/01-login.md`, loginDoc);
    console.log('✅ Login documentation created');

    // Now login for next screenshots
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'Admin@123');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    await page.waitForTimeout(2000);
  });

  test('2. Dashboard Documentation', async ({ page }) => {
    console.log('📸 Capturing Dashboard...');

    // Login first
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'Admin@123');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    await page.waitForTimeout(2000);

    // Take dashboard screenshot
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/02-dashboard-full.png`,
      fullPage: true
    });

    // Take sidebar screenshot
    const sidebar = page.locator('nav, aside, [class*="sidebar"]').first();
    await sidebar.screenshot({
      path: `${SCREENSHOT_DIR}/02-dashboard-sidebar.png`
    });

    // Document dashboard
    const dashboardDoc = `
# 2. Dashboard

![Dashboard Overview](../screenshots/02-dashboard-full.png)

## Overview
The Dashboard is your home page after logging in. It provides quick access to all system features and displays important statistics.

## Layout Components

### 1. Top Navigation Bar
**Location:** Fixed at the top of the screen

#### Left Side
- **FOLIO LMS Logo:** Click to return to Dashboard
- **Menu Icon (☰):** Toggle sidebar on mobile devices

#### Right Side
- **Language Switcher (🌐 EN):** Switch between English and Arabic
- **Notifications Icon (🔔):** View system notifications
- **User Profile (admin):** Access profile settings and logout

### 2. Sidebar Navigation
**Location:** Left side of the screen

![Sidebar](../screenshots/02-dashboard-sidebar.png)

#### Main Menu Items

##### 🏠 Dashboard
- **Icon:** Home icon
- **Function:** Return to main dashboard
- **Shortcut:** Click FOLIO LMS logo

##### 🔍 Search
- **Icon:** Magnifying glass
- **Function:** Global search across all resources
- **Searches:** Books, users, courses, etc.

##### 📚 Books
- **Icon:** Book icon
- **Function:** Quick access to book catalog
- **Shows:** Book instances only

##### 📦 Inventory
- **Icon:** Box icon
- **Function:** Manage library inventory
- **Sub-items:** Instances, Holdings, Items

##### 👥 Users
- **Icon:** People icon
- **Function:** Manage system users
- **Access:** Staff and patrons

##### 🛡️ Roles & Permissions
- **Icon:** Shield icon
- **Function:** Manage user roles and permissions
- **Access:** Administrator only

##### 👨‍🎓 Patron Groups
- **Icon:** User group icon
- **Function:** Manage patron categories
- **Examples:** Undergraduate, Graduate, Faculty

##### 🔄 Circulation
- **Icon:** Refresh icon
- **Function:** Check-out, check-in, renewals
- **Sub-items:** Loans, Requests

##### 🛒 Acquisitions
- **Icon:** Shopping cart icon
- **Function:** Manage purchases and vendors
- **Sub-items:** Vendors, Funds, Purchase Orders, Invoices

##### 📖 Courses
- **Icon:** Book with bookmark
- **Function:** Manage course reserves
- **Links:** Courses to library materials

##### 💰 Fees & Fines
- **Icon:** Dollar sign
- **Function:** Manage patron fees and fines
- **Actions:** View, pay, waive

##### 📊 Reports
- **Icon:** Chart icon
- **Function:** Generate system reports
- **Types:** Circulation, inventory, financial

##### 📋 Audit Logs
- **Icon:** List icon
- **Function:** View system audit trail
- **Tracks:** All user actions

### 3. Main Content Area

#### Quick Actions Panel
**Location:** Top of dashboard

Quick action buttons for common tasks:
- **+ Add New Book:** Create new book instance
- **Check Out Item:** Process a check-out
- **Check In Item:** Process a return
- **Add New User:** Create new user account

#### Statistics Cards
**Location:** Below quick actions

Displays real-time metrics:

##### Total Books Card
- **Icon:** 📚 Book icon
- **Metric:** Total number of book instances
- **Example:** "1,234 Books"

##### Active Loans Card
- **Icon:** 🔄 Circulation icon
- **Metric:** Currently checked-out items
- **Example:** "567 Active Loans"

##### Total Users Card
- **Icon:** 👥 Users icon
- **Metric:** Total registered users
- **Example:** "890 Users"

##### Overdue Items Card
- **Icon:** ⚠️ Warning icon
- **Metric:** Items past due date
- **Example:** "23 Overdue"
- **Alert:** Red background if > 0

#### Recent Activity Feed
**Location:** Bottom of dashboard

Shows recent system activities:
- Loan check-outs
- Loan returns
- New user registrations
- Fine payments
- Material acquisitions

### 4. Responsive Design

#### Desktop View (> 1024px)
- Sidebar always visible
- Full dashboard layout
- All statistics visible

#### Tablet View (768px - 1024px)
- Collapsible sidebar
- Two-column statistics
- Stacked cards

#### Mobile View (< 768px)
- Hidden sidebar (toggle with ☰)
- Single column layout
- Swipeable cards

## Common Dashboard Actions

### Viewing Statistics
1. Statistics update in real-time
2. Click any statistic card for detailed view
3. Hover for additional information

### Quick Navigation
**Method 1:** Use sidebar menu
**Method 2:** Use quick action buttons
**Method 3:** Use search (see Chapter 3)

### Checking Notifications
1. Click notification icon (🔔)
2. View unread notifications (red badge)
3. Click notification to view details
4. Mark as read or dismiss

### Changing Language
1. Click language switcher (🌐 EN)
2. Select Arabic (العربية)
3. Interface switches to RTL layout
4. All text translates to Arabic

### Logging Out
1. Click user profile (admin)
2. Select "Logout" from dropdown
3. Confirm logout
4. Redirects to login page

## Tips and Best Practices

### Tip 1: Bookmark Dashboard
Set dashboard as your browser home page for quick access.

### Tip 2: Monitor Overdue Items
Check overdue card daily to follow up with patrons.

### Tip 3: Use Quick Actions
Save time by using quick action buttons instead of navigating menus.

### Tip 4: Check Notifications Regularly
Important system alerts appear in notifications.

### Tip 5: Refresh for Latest Data
Press F5 to refresh statistics if they seem outdated.

## Next Steps
- **Chapter 3:** Learn how to use Global Search
- **Chapter 4:** Explore Books and Inventory management
`;

    writeFileSync(`${DOCS_DIR}/02-dashboard.md`, dashboardDoc);
    console.log('✅ Dashboard documentation created');
  });

  test('3. Search Functionality Documentation', async ({ page }) => {
    console.log('📸 Capturing Search functionality...');

    // Login
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'Admin@123');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');
    await page.waitForTimeout(1000);

    // Navigate to Search
    await page.click('text=Search');
    await page.waitForTimeout(1000);

    // Take search page screenshot
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/03-search-empty.png`,
      fullPage: true
    });

    // Perform a search
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search" i]').first();
    await searchInput.fill('Python');
    await page.waitForTimeout(500);

    await page.screenshot({
      path: `${SCREENSHOT_DIR}/03-search-typing.png`,
      fullPage: true
    });

    // Submit search
    await page.press('input[type="search"], input[placeholder*="Search" i]', 'Enter');
    await page.waitForTimeout(2000);

    await page.screenshot({
      path: `${SCREENSHOT_DIR}/03-search-results.png`,
      fullPage: true
    });

    // Document search
    const searchDoc = `
# 3. Search Functionality

![Search Page](../screenshots/03-search-empty.png)

## Overview
The Search feature allows you to quickly find books, users, courses, and other resources across the entire library system.

## Accessing Search

### Method 1: Sidebar Menu
1. Click **🔍 Search** in the sidebar
2. Search page opens

### Method 2: Keyboard Shortcut
- Press **Ctrl + K** (Windows/Linux)
- Press **Cmd + K** (Mac)
- Search dialog opens

## Search Interface Elements

### 1. Search Input Box
- **Location:** Top center of search page
- **Placeholder:** "Search for books, users, courses..."
- **Function:** Enter your search query

### 2. Search Filters
**Location:** Left sidebar or top bar

Available filters:
- **Resource Type:** Books, Users, Courses, etc.
- **Availability:** Available, Checked Out, On Hold
- **Location:** Library branches
- **Language:** Book language
- **Publication Year:** Date range

### 3. Results Display
**Location:** Main content area

Shows:
- **Result count:** "Found 24 results"
- **Result cards:** Each result in a card
- **Pagination:** Navigate through results

## How to Search

### Basic Search Example

![Entering Search Query](../screenshots/03-search-typing.png)

**Step 1: Enter Search Term**
1. Click the search input box
2. Type your search query
3. Example: "Python"

**Step 2: Submit Search**
- Press **Enter** key, or
- Click the **Search** button

**Step 3: View Results**

![Search Results](../screenshots/03-search-results.png)

Results are displayed as cards showing:
- **Title:** Book/resource title
- **Author:** Creator/author name
- **Type:** Book, User, Course, etc.
- **Status:** Available, Checked Out, etc.
- **Actions:** View, Edit, Check Out

### Advanced Search

#### Using Filters
1. Select resource type (e.g., "Books")
2. Set availability filter (e.g., "Available")
3. Add location filter if needed
4. Click "Apply Filters"
5. Results update automatically

#### Search Operators

##### Exact Phrase Search
- **Format:** Use quotes
- **Example:** \`"To Kill a Mockingbird"\`
- **Result:** Only exact matches

##### Boolean AND
- **Format:** Space between words
- **Example:** \`Python programming\`
- **Result:** Results containing both words

##### Boolean OR
- **Format:** Use OR (uppercase)
- **Example:** \`Python OR Java\`
- **Result:** Results containing either word

##### Wildcard Search
- **Format:** Use asterisk (*)
- **Example:** \`prog*\`
- **Result:** programming, program, progress, etc.

#### Field-Specific Search

##### Search by Title
- **Format:** \`title:Python\`
- **Example:** \`title:"Clean Code"\`

##### Search by Author
- **Format:** \`author:Martin\`
- **Example:** \`author:"Robert C. Martin"\`

##### Search by ISBN
- **Format:** \`isbn:9780134685991\`
- **Example:** \`isbn:978-0-13-468599-1\`

##### Search by Subject
- **Format:** \`subject:Programming\`
- **Example:** \`subject:"Computer Science"\`

## Search Result Actions

### Viewing Details
1. Click on any result card
2. Detail page opens
3. View full information

### Quick Actions on Results

#### For Books
- **View Details:** Click card
- **Check Out:** Click "Check Out" button
- **Place Hold:** Click "Request" button
- **Add to Cart:** Click cart icon

#### For Users
- **View Profile:** Click card
- **Edit User:** Click edit icon
- **View Loans:** Click "Loans" link

#### For Courses
- **View Course:** Click card
- **Add Reserve:** Click "Add Reserve"
- **View Materials:** Click "Materials"

## Sorting Results

### Sort Options
**Location:** Top right of results

Options:
- **Relevance:** Best matches first (default)
- **Title A-Z:** Alphabetical by title
- **Title Z-A:** Reverse alphabetical
- **Newest First:** By publication date
- **Oldest First:** By publication date
- **Author A-Z:** Alphabetical by author

### How to Sort
1. Click "Sort by" dropdown
2. Select sort option
3. Results reorder automatically

## Pagination

### Navigating Results
**Location:** Bottom of results

Controls:
- **First Page:** ⏮️ button
- **Previous:** ◀️ button
- **Page Numbers:** Click any page number
- **Next:** ▶️ button
- **Last Page:** ⏭️ button

### Results Per Page
**Default:** 20 results per page

Change it:
1. Click "Show" dropdown
2. Select 10, 20, 50, or 100
3. Results update

## Saving Searches

### Save Current Search
1. Click "Save Search" button
2. Enter search name
3. Click "Save"
4. Access from "Saved Searches"

### Using Saved Searches
1. Click "Saved Searches" dropdown
2. Select a saved search
3. Search executes automatically

## Export Results

### Export Options
**Location:** Top right of results

Formats:
- **CSV:** Spreadsheet format
- **Excel:** .xlsx file
- **PDF:** Printable list
- **Email:** Email results

### How to Export
1. Click "Export" button
2. Select format
3. Choose columns to include
4. Click "Download"

## Tips and Tricks

### Tip 1: Use Specific Keywords
More specific = better results
- Bad: "book"
- Good: "Python programming tutorial"

### Tip 2: Check Spelling
Search suggests corrections:
- Typed: "programing"
- Suggested: "programming"

### Tip 3: Use Filters Early
Apply filters before searching to narrow results.

### Tip 4: Browse vs. Search
- **Search:** When you know what you want
- **Browse:** When exploring (see Chapter 4)

### Tip 5: Save Common Searches
Save frequent searches for quick access.

## Troubleshooting

### No Results Found
**Problem:** "No results match your search"

**Solutions:**
1. Check spelling
2. Try fewer keywords
3. Remove filters
4. Use broader terms
5. Try synonyms

### Too Many Results
**Problem:** "Found 1,000+ results"

**Solutions:**
1. Add more specific keywords
2. Apply filters
3. Use field-specific search
4. Use exact phrase search

### Search is Slow
**Problem:** Search takes long time

**Solutions:**
1. Check internet connection
2. Use fewer wildcard characters
3. Apply filters first
4. Contact administrator if persists

## Next Steps
- **Chapter 4:** Learn about Books and Inventory management
- **Chapter 5:** Explore Circulation features
`;

    writeFileSync(`${DOCS_DIR}/03-search.md`, searchDoc);
    console.log('✅ Search documentation created');
  });
});
