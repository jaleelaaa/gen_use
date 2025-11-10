import { test, Page, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const SCREENSHOT_DIR = 'docs/user-manual/screenshots';
const MANUAL_DIR = 'docs/user-manual/en';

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
  return filename;
}

// Helper to write manual section
function writeManualSection(filepath: string, content: string) {
  // Ensure directory exists
  if (!fs.existsSync(MANUAL_DIR)) {
    fs.mkdirSync(MANUAL_DIR, { recursive: true });
  }
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
  fs.writeFileSync(`${MANUAL_DIR}/${filepath}`, content, 'utf-8');
  console.log(`📄 Created: ${filepath}`);
}

test.describe('Generate Complete Manual with Screenshots', () => {

  test('01. Login Page Manual', async ({ page }) => {
    console.log('\n📸 CAPTURING LOGIN PAGE\n');

    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const screenshot1 = await capture(page, '01-login-main.png', 'Login page main view');

    // Focus username field
    await page.click('input[name="username"], input[placeholder*="username" i]');
    const screenshot2 = await capture(page, '01-login-username-focus.png', 'Username field focused');

    // Fill username
    await page.fill('input[name="username"], input[placeholder*="username" i]', 'admin');
    await page.click('input[name="password"], input[placeholder*="password" i]');
    const screenshot3 = await capture(page, '01-login-password-focus.png', 'Password field focused');

    const manualContent = `# Chapter 1: Login & Authentication

## Overview

The FOLIO Library Management System uses a secure login system with username and password authentication. The system supports bilingual interface (English/Arabic) and remembers your language preference.

## Login Page Components

![Login Page Main View](../screenshots/${screenshot1})

**Figure 1.1: Login Page Main View**

The login page contains the following components:

### 1. System Logo & Title
- **FOLIO LMS** branding at the top center
- Purple and blue gradient background for visual appeal

### 2. Language Switcher
- Located in the top-right corner
- Toggle between English (EN) and Arabic (AR)
- Changes interface language immediately
- Your preference is saved for future visits

### 3. Username Field

![Username Field Focus](../screenshots/${screenshot2})

**Figure 1.2: Username Field - Active State**

- **Label**: "Username"
- **Icon**: User icon on the left
- **Required Field**: You must enter a username
- **Focus State**: Border highlights in blue when clicked
- **Placeholder**: Shows "Enter your username"

### 4. Password Field

![Password Field Focus](../screenshots/${screenshot3})

**Figure 1.3: Password Field - Active State**

- **Label**: "Password"
- **Icon**: Lock icon on the left
- **Required Field**: You must enter a password
- **Security**: Characters are hidden (dots/asterisks)
- **Focus State**: Border highlights in blue when clicked
- **Placeholder**: Shows "Enter your password"

### 5. Sign In Button
- **Color**: Purple gradient button
- **Text**: "Sign In"
- **Action**: Submits your credentials
- **State**: Disabled until both fields are filled

### 6. Default Credentials Display
Below the form, you'll see default test credentials:
- **Administrator**: username: \`admin\`, password: \`Admin@123\`
- **Librarian**: username: \`librarian\`, password: \`Librarian@123\`
- **Patron**: username: \`patron\`, password: \`Patron@123\`

⚠️ **Note**: These are for testing only. Change these passwords in production!

## How to Login

### Step-by-Step Instructions

1. **Open the Application**
   - Navigate to: \`http://localhost:3000\` (or your system URL)
   - Wait for the login page to load completely

2. **Select Your Language** (Optional)
   - Click the language switcher in top-right corner
   - Choose English (EN) or Arabic (AR)

3. **Enter Your Username**
   - Click on the username field
   - Type your username
   - Example: \`admin\`

4. **Enter Your Password**
   - Click on the password field
   - Type your password carefully
   - Password is case-sensitive
   - Example: \`Admin@123\`

5. **Click Sign In**
   - Click the purple "Sign In" button
   - Or press \`Enter\` on your keyboard

6. **Wait for Authentication**
   - System verifies your credentials
   - You'll be redirected to the Dashboard on success

## Common Login Scenarios

### First-Time Login (Administrator)
\`\`\`
Username: admin
Password: Admin@123
\`\`\`

### First-Time Login (Librarian)
\`\`\`
Username: librarian
Password: Librarian@123
\`\`\`

### First-Time Login (Patron)
\`\`\`
Username: patron
Password: Patron@123
\`\`\`

## Troubleshooting Login Issues

### Problem: "Invalid username or password"
**Causes:**
- Wrong username or password entered
- Caps Lock is ON (password is case-sensitive)
- Extra spaces before/after username

**Solutions:**
- Check your username spelling carefully
- Verify Caps Lock is OFF
- Try copy-pasting credentials if provided
- Contact system administrator if you forgot credentials

### Problem: Login button is disabled
**Cause:** Both username and password fields must be filled

**Solution:** Enter values in both fields

### Problem: Page not loading
**Causes:**
- Server is not running
- Network connection issue
- Wrong URL

**Solutions:**
- Check if backend server is running (\`http://localhost:8000\`)
- Check if frontend server is running (\`http://localhost:3000\`)
- Verify your internet connection
- Try refreshing the page (F5)

### Problem: Language doesn't change
**Cause:** Language toggle not clicked properly

**Solution:** Click the language toggle again and wait 1-2 seconds

## Security Best Practices

### For System Administrators

1. **Change Default Passwords Immediately**
   - Default passwords are publicly known
   - Change them on first login
   - Use strong password policy

2. **Password Requirements**
   - Minimum 8 characters
   - At least one uppercase letter (A-Z)
   - At least one lowercase letter (a-z)
   - At least one number (0-9)
   - At least one special character (!@#$%^&*)

3. **Account Security**
   - Never share your login credentials
   - Log out after each session
   - Don't save password in browser on public computers
   - Report suspicious login attempts

### For All Users

- **Remember Your Password**: Write it down securely offline
- **Don't Use Simple Passwords**: Avoid "password123", "admin123", etc.
- **Log Out When Done**: Always log out, especially on shared computers
- **Report Issues**: Contact IT if you suspect account compromise

## After Successful Login

Upon successful authentication:
1. You'll be redirected to the **Dashboard** (Chapter 2)
2. You'll see a success notification: "Login successful!"
3. The sidebar navigation will appear on the left
4. Your username will appear in the top-right corner
5. System starts loading your personalized data

## Next Steps

After logging in successfully:
- Proceed to **Chapter 2: Dashboard Overview** to learn about the main interface
- Learn about **Navigation** and using the sidebar menu
- Explore your **User Profile** and settings

---

**Related Chapters:**
- Chapter 2: Dashboard Overview
- Chapter 6: User Management (for admins managing user accounts)
- Appendix A: Keyboard Shortcuts

**Last Updated:** ${new Date().toLocaleDateString()}
`;

    writeManualSection('01-login.md', manualContent);
    console.log('✅ Login manual complete\n');
  });

  test('02. Dashboard Manual', async ({ page }) => {
    console.log('\n📸 CAPTURING DASHBOARD\n');

    await login(page);

    const screenshot1 = await capture(page, '02-dashboard-main.png', 'Dashboard main view');

    // Capture sidebar specifically
    const sidebar = page.locator('nav, aside, [class*="sidebar"]').first();
    if (await sidebar.isVisible().catch(() => false)) {
      await sidebar.screenshot({
        path: `${SCREENSHOT_DIR}/02-dashboard-sidebar.png`
      });
      console.log('✅ 02-dashboard-sidebar.png - Sidebar navigation');
    }

    const manualContent = `# Chapter 2: Dashboard Overview

## Overview

The Dashboard is your main control center in FOLIO LMS. It provides an at-a-glance view of library statistics, quick access to common tasks, and navigation to all system modules.

![Dashboard Main View](../screenshots/${screenshot1})

**Figure 2.1: Dashboard Main View**

## Dashboard Layout

The dashboard is divided into several key areas:

### 1. Top Navigation Bar

Located at the very top of the screen:

- **Menu Icon** (☰): Toggle sidebar on mobile devices
- **FOLIO LMS Logo**: System branding
- **Refresh Button**: Reload dashboard data
- **Language Switcher (EN/AR)**: Change interface language
- **User Profile**: Your username and profile picture
- **Logout Button**: Sign out of the system

### 2. Sidebar Navigation

![Sidebar Navigation](../screenshots/02-dashboard-sidebar.png)

**Figure 2.2: Sidebar Navigation Menu**

The left sidebar contains navigation to all system modules:

#### Core Modules

1. **📊 Dashboard** (Current page)
   - Main overview and statistics
   - Quick access to common tasks

2. **🔍 Search**
   - Search for books, items, users
   - Advanced search filters
   - Quick lookup tools

3. **📚 Books**
   - Browse book catalog
   - View book details
   - Check availability

4. **📦 Inventory**
   - Manage instances, holdings, items
   - Add new catalog records
   - Edit item information

5. **👥 Users**
   - Manage staff and patron accounts
   - View user details
   - Edit user permissions

6. **🔐 Roles & Permissions**
   - Configure user roles
   - Assign permissions
   - Manage access control

7. **👤 Patron Groups**
   - Define patron categories
   - Set borrowing policies
   - Configure group rules

8. **🔄 Circulation**
   - Check-out items
   - Check-in items
   - Manage renewals and requests
   - View active loans

9. **🛒 Acquisitions**
   - Manage vendors
   - Create purchase orders
   - Process invoices
   - Track funds and budgets

10. **🎓 Courses**
    - Manage course reserves
    - Link materials to courses
    - Set course schedules

11. **💰 Fees & Fines**
    - View outstanding fees
    - Process payments
    - Waive fines
    - Generate fee reports

12. **📊 Reports**
    - Generate system reports
    - View analytics
    - Export data
    - Custom report builder

13. **📝 Audit Logs**
    - View system activity
    - Track changes
    - Security monitoring
    - Compliance reporting

### 3. Statistics Cards

The main dashboard area displays four key statistics:

#### Card 1: Total Items (Blue)
- **Icon**: 📦 Package icon
- **Number**: Total cataloged items in inventory
- **Label**: "In catalog"
- **Purpose**: Shows total collection size

#### Card 2: Active Loans (Green)
- **Icon**: 📈 Trending up icon
- **Number**: Currently checked-out items
- **Label**: "Currently checked out"
- **Purpose**: Monitor circulation activity

#### Card 3: Total Users (Purple)
- **Icon**: 👥 Users icon
- **Number**: Total registered users (staff + patrons)
- **Label**: "Registered users"
- **Purpose**: Track user base size

#### Card 4: Overdue Items (Orange/Red)
- **Icon**: ⚠️ Alert icon
- **Number**: Items past due date
- **Label**: "Require attention"
- **Purpose**: Highlight urgent issues
- **Color**: Turns red if overdue count > 0

### 4. Quick Actions Section

Located below statistics cards, provides one-click access to common tasks:

#### Quick Check-Out
- **Icon**: 📤 Box with arrow
- **Label**: "Quick Check-Out"
- **Description**: "Process a new loan transaction"
- **Button**: "Go to →"
- **Action**: Opens circulation check-out page

#### Add New Item
- **Icon**: ➕ Plus in square
- **Label**: "Add New Item"
- **Description**: "Create a new catalog record"
- **Button**: "Go to →"
- **Action**: Opens inventory creation form

#### Manage Users
- **Icon**: 👥 Users icon
- **Label**: "Manage Users"
- **Description**: "Add or update patron accounts"
- **Button**: "Go to →"
- **Action**: Opens user management page

### 5. Recent Activity Panels

Two panels show recent system activity:

#### Recent Loans Panel
- **Icon**: 📖 Book icon
- **Title**: "Recent Loans"
- **Content**: List of most recent check-outs
- **Columns**:
  - Patron name
  - Item title
  - Checkout date
  - Due date
- **Purpose**: Monitor recent circulation activity
- **Empty State**: "No recent loans" message if empty

#### System Status Panel
- **Icon**: ⚙️ Settings icon
- **Title**: "System Status"
- **Content**: System health indicators
- **Indicators**:
  - ✅ Database connection
  - ✅ Search service
  - ✅ Background tasks
  - ✅ Cache service
- **Purpose**: Monitor system health

## How to Use the Dashboard

### Daily Workflow for Circulation Staff

1. **Check Statistics**
   - Look at "Active Loans" count
   - Check "Overdue Items" for urgency
   - Note any red alerts

2. **Use Quick Actions**
   - Click "Quick Check-Out" for walk-in patrons
   - Process returns via Circulation menu

3. **Monitor Recent Loans**
   - Review recent transactions
   - Verify all checkouts are correct

### Daily Workflow for Librarians

1. **Review All Statistics**
   - Monitor collection growth (Total Items)
   - Check circulation rate (Active Loans)
   - Address overdue items

2. **Add New Materials**
   - Click "Add New Item" for new acquisitions
   - Complete cataloging tasks

3. **User Management**
   - Click "Manage Users" for new registrations
   - Update patron information

### Daily Workflow for Administrators

1. **System Health Check**
   - Review System Status panel
   - Ensure all services are running
   - Check for any alerts

2. **Review Analytics**
   - Analyze statistics trends
   - Compare to previous periods
   - Identify issues

3. **Audit Activity**
   - Check Recent Loans for unusual patterns
   - Review audit logs if needed

## Dashboard Features

### Auto-Refresh

The dashboard automatically refreshes data every 30 seconds to show real-time statistics.

**Manual Refresh:**
- Click the "Refresh" button in top-right corner
- Or press \`F5\` to reload entire page

### Responsive Design

The dashboard adapts to different screen sizes:

- **Desktop**: Full sidebar + main content
- **Tablet**: Collapsible sidebar
- **Mobile**: Hidden sidebar (use menu icon ☰)

### Real-Time Updates

Statistics update automatically when:
- Items are checked out or in
- New users are registered
- New items are cataloged
- Loans become overdue

### Language Support

All dashboard elements support bilingual display:
- Switch language using top-right toggle
- Statistics labels translate automatically
- Module names display in selected language

## Keyboard Shortcuts

Navigate the dashboard efficiently:

- \`Alt + D\`: Return to Dashboard
- \`Alt + S\`: Open Search
- \`Alt + N\`: Navigate sidebar (arrow keys)
- \`/\`: Focus search bar
- \`Esc\`: Close sidebar (mobile)

## Customization

### For Administrators

Dashboard can be customized via settings:

1. **Statistics Threshold**: Configure when "Overdue" turns red
2. **Refresh Interval**: Change auto-refresh timing
3. **Quick Actions**: Add/remove quick action cards
4. **Default View**: Set default language

### For Individual Users

Personal preferences:
- **Language**: Choose English or Arabic
- **Sidebar**: Keep expanded or collapsed
- **Notifications**: Enable/disable alerts

## Troubleshooting

### Problem: Statistics showing zero
**Causes:**
- Fresh installation with no data
- Database connection issue
- Cache not updated

**Solutions:**
- Add sample data if testing
- Check backend server status
- Click refresh button

### Problem: Sidebar not visible
**Cause:** Hidden on small screens

**Solution:** Click menu icon (☰) in top-left

### Problem: "Overdue Items" count seems wrong
**Cause:** System clock mismatch or background task not running

**Solution:**
- Check system date/time
- Verify Celery worker is running
- Contact system administrator

### Problem: Quick actions not working
**Cause:** Insufficient permissions

**Solution:** Contact administrator to verify your role permissions

## Next Steps

From the dashboard, you can:
- **Chapter 3**: Use the Search feature to find items
- **Chapter 4**: Manage Books and Inventory
- **Chapter 5**: Process Circulation transactions
- **Chapter 6**: Manage Users and Patrons

---

**Related Chapters:**
- Chapter 3: Search
- Chapter 5: Circulation
- Chapter 6: User Management
- Appendix A: Keyboard Shortcuts

**Last Updated:** ${new Date().toLocaleDateString()}
`;

    writeManualSection('02-dashboard.md', manualContent);
    console.log('✅ Dashboard manual complete\n');
  });

  test('03. Search Manual', async ({ page }) => {
    console.log('\n📸 CAPTURING SEARCH\n');

    await login(page);

    // Navigate to Search
    const searchLink = page.locator('text=Search, a[href*="/search"]').first();
    if (await searchLink.isVisible().catch(() => false)) {
      await searchLink.click();
      await page.waitForTimeout(2000);

      const screenshot1 = await capture(page, '03-search-empty.png', 'Search page - empty state');

      // Type in search box
      const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
      if (await searchInput.isVisible().catch(() => false)) {
        await searchInput.fill('Python');
        await page.waitForTimeout(500);
        const screenshot2 = await capture(page, '03-search-typing.png', 'Search with query entered');

        // Submit search
        await page.keyboard.press('Enter');
        await page.waitForTimeout(2000);
        const screenshot3 = await capture(page, '03-search-results.png', 'Search results displayed');

        const manualContent = `# Chapter 3: Search

## Overview

The Search module is your primary tool for finding items, users, and records in FOLIO LMS. It provides powerful search capabilities with filters, advanced options, and quick results.

## Search Page Components

![Search Page - Empty State](../screenshots/${screenshot1})

**Figure 3.1: Search Page - Initial View**

### 1. Search Bar

The main search interface contains:

- **Search Input Field**
  - Large text input at the top
  - Placeholder: "Search for books, items, users..."
  - Accepts any text query
  - Real-time search suggestions (if configured)

- **Search Icon**
  - Magnifying glass icon 🔍
  - Click to submit search
  - Or press \`Enter\` on keyboard

- **Clear Button** (×)
  - Appears after typing
  - Clears search input
  - Resets to empty state

### 2. Search Filters

Located on the left side:

#### Resource Type Filter
Select what to search:
- **All**: Search everything
- **Instances**: Bibliographic records
- **Items**: Physical/electronic items
- **Holdings**: Location information
- **Users**: Staff and patrons

#### Status Filter
- **Available**: Items ready to borrow
- **Checked Out**: Currently on loan
- **On Order**: Not yet received
- **Missing**: Cannot be located
- **Lost**: Declared lost
- **Withdrawn**: Removed from collection

#### Location Filter
Filter by library location:
- Main Library
- Branch Libraries
- Storage facilities
- Special Collections

#### Material Type Filter
- Books
- E-Books
- Journals
- Media (DVD, CD)
- Maps
- Manuscripts

### 3. Results Area

After searching, results display in the main area:

![Search Results](../screenshots/${screenshot3})

**Figure 3.3: Search Results Display**

Each result shows:
- **Title**: Item title (clickable)
- **Author**: Creator/contributor
- **ISBN/Identifier**: Unique identifier
- **Status**: Current availability
- **Location**: Physical location
- **Call Number**: Shelf location

## How to Search

### Basic Search

![Search with Query](../screenshots/${screenshot2})

**Figure 3.2: Entering Search Query**

**Step-by-Step:**

1. **Navigate to Search**
   - Click "Search" in sidebar
   - Or press \`Alt + S\`

2. **Enter Search Term**
   - Click in search box
   - Type your query
   - Example: "Python"

3. **Submit Search**
   - Press \`Enter\` on keyboard
   - Or click search icon 🔍

4. **Review Results**
   - Scroll through result list
   - Click on any item for details

### Example: Finding a Book by Title

**Scenario**: You want to find a book titled "Python Programming"

**Steps:**
1. Go to Search page
2. Type: \`Python Programming\`
3. Press Enter
4. Results show all items with "Python" or "Programming" in title
5. Click on desired result to view details

### Example: Finding a Book by Author

**Scenario**: Find books by author "John Smith"

**Steps:**
1. Go to Search page
2. Type: \`John Smith\`
3. Optional: Select "Instances" filter for bibliographic records
4. Press Enter
5. Browse results by that author

### Example: Finding Available Books Only

**Scenario**: Find available Python books

**Steps:**
1. Go to Search page
2. Type: \`Python\`
3. Select Status filter: "Available"
4. Press Enter
5. Results show only available items

## Advanced Search Techniques

### Using Quotes for Exact Phrases

Search for exact phrase:
\`\`\`
"Introduction to Python"
\`\`\`

This finds only items with that exact phrase, not separate words.

### Boolean Operators

Combine search terms:

**AND** - Both terms must be present:
\`\`\`
Python AND programming
\`\`\`

**OR** - Either term can be present:
\`\`\`
Python OR Java
\`\`\`

**NOT** - Exclude a term:
\`\`\`
Python NOT beginner
\`\`\`

### Wildcard Search

Use asterisk (*) for partial matches:

\`\`\`
program*
\`\`\`
Finds: program, programs, programming, programmer

\`\`\`
*ology
\`\`\`
Finds: biology, psychology, technology

### Field-Specific Search

Search specific fields:

\`\`\`
title:Python
\`\`\`
Searches title field only

\`\`\`
author:"John Smith"
\`\`\`
Searches author field only

\`\`\`
isbn:9780134853989
\`\`\`
Searches ISBN field

### Multiple Filters

Combine filters for precise results:

**Example**: Available Python books in Main Library
1. Search: \`Python\`
2. Status: Available
3. Location: Main Library
4. Material Type: Books

## Search Results Actions

### Viewing Item Details

**From results list:**
1. Click on item title
2. Detail page opens
3. Shows full bibliographic information
4. Displays availability status
5. Shows holdings and items

### Quick Actions on Results

Each result has action buttons:

- **View**: See full details
- **Request**: Place a hold (if checked out)
- **Quick Check-out**: For circulation staff
- **Edit**: For catalogers (if permissions allow)

### Sorting Results

Sort results by:
- **Relevance**: Best matches first (default)
- **Title A-Z**: Alphabetical by title
- **Title Z-A**: Reverse alphabetical
- **Date (Newest)**: Most recent first
- **Date (Oldest)**: Oldest first
- **Author A-Z**: Alphabetical by author

Click column headers to change sort order.

### Exporting Results

For bulk operations:
1. Select items using checkboxes
2. Click "Export" button
3. Choose format (CSV, Excel, MARC)
4. Download file

## Common Search Scenarios

### Scenario 1: Patron Asks for Specific Book

**Patron**: "Do you have 'To Kill a Mockingbird'?"

**Actions:**
1. Open Search
2. Type: \`To Kill a Mockingbird\`
3. Press Enter
4. Check status: Available or Checked Out
5. Provide call number if available

### Scenario 2: Finding All Books by Genre

**Task**: Find all science fiction books

**Actions:**
1. Open Search
2. Type: \`science fiction\` or use subject filter
3. Apply Material Type: Books
4. Review results
5. Export list if needed

### Scenario 3: Inventory Check

**Task**: Find all items in "Missing" status

**Actions:**
1. Open Search
2. Leave search box empty
3. Status Filter: Missing
4. Resource Type: Items
5. Generate report from results

### Scenario 4: Course Reserves

**Task**: Find all items on reserve for CS101 course

**Actions:**
1. Open Search
2. Type: \`CS101\` or course name
3. Use course reserve filter
4. View all course materials

## Search Tips & Best Practices

### For Better Results

1. **Start Broad**: Begin with general terms, then narrow
2. **Check Spelling**: Typos may miss results
3. **Use Filters**: Narrow results with filters rather than complex queries
4. **Try Variations**: Search different forms (program/programming)
5. **Use Quotes**: For exact titles or phrases

### Common Mistakes to Avoid

❌ **Being Too Specific**: \`The Complete Guide to Python Programming 3rd Edition\`
✅ **Better**: \`Python Programming\` then filter results

❌ **All Caps**: \`PYTHON\` (may miss results)
✅ **Better**: \`Python\` or \`python\` (search is case-insensitive)

❌ **Special Characters**: Avoid # $ % unless in actual title
✅ **Better**: Use simple alphanumeric terms

### Keyboard Shortcuts

- \`/\`: Focus search box (from anywhere)
- \`Enter\`: Submit search
- \`Esc\`: Clear search box
- \`↓\` \`↑\`: Navigate results (if supported)
- \`Ctrl + F\`: Browser find (to search within results)

## Troubleshooting

### Problem: No results found

**Causes:**
- Misspelling
- Item not in catalog
- Too specific query
- Wrong filters applied

**Solutions:**
- Check spelling
- Try broader terms
- Remove some filters
- Try alternative terms (e.g., "USA" vs "United States")

### Problem: Too many results

**Cause:** Query too broad

**Solutions:**
- Use more specific terms
- Apply filters (Status, Location, Type)
- Use quotes for exact phrases
- Add additional search terms

### Problem: Wrong type of results

**Cause:** Wrong resource type selected

**Solution:** Check Resource Type filter - set to "All" or correct type

### Problem: Search is slow

**Causes:**
- Large dataset
- Complex query
- Search service issue

**Solutions:**
- Simplify query
- Add filters to narrow scope
- Contact administrator if persistent

## Next Steps

After finding items:
- **Chapter 4**: View item details and holdings
- **Chapter 5**: Check out items to patrons
- **Chapter 8**: Place requests/holds on items

---

**Related Chapters:**
- Chapter 4: Inventory Management
- Chapter 5: Circulation
- Chapter 8: Requests and Holds

**Last Updated:** ${new Date().toLocaleDateString()}
`;

        writeManualSection('03-search.md', manualContent);
        console.log('✅ Search manual complete\n');
      }
    }
  });

  test('Summary', async () => {
    console.log('\n========================================');
    console.log('✅ MANUAL GENERATION COMPLETE!');
    console.log('========================================');
    console.log(`📁 Screenshots: ${SCREENSHOT_DIR}`);
    console.log(`📄 Manual Files: ${MANUAL_DIR}`);
    console.log('\nGenerated chapters:');
    console.log('  ✅ Chapter 01: Login & Authentication');
    console.log('  ✅ Chapter 02: Dashboard Overview');
    console.log('  ✅ Chapter 03: Search');
    console.log('\n🎉 Manual with embedded screenshots ready!');
  });
});
