# Chapter 2: Dashboard Overview

## Overview

The Dashboard is your main control center in FOLIO LMS. It provides an at-a-glance view of library statistics, quick access to common tasks, and navigation to all system modules.

![Dashboard Main View](../screenshots/02-dashboard-main.png)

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
- Or press `F5` to reload entire page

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

- `Alt + D`: Return to Dashboard
- `Alt + S`: Open Search
- `Alt + N`: Navigate sidebar (arrow keys)
- `/`: Focus search bar
- `Esc`: Close sidebar (mobile)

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

**Last Updated:** 6/11/2025
