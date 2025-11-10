# FOLIO LMS - Quick Start Guide

## Table of Contents
1. [Getting Started](#1-getting-started)
2. [Dashboard Overview](#2-dashboard-overview)
3. [Search](#3-search)
4. [Inventory Management](#4-inventory)
5. [Circulation](#5-circulation)
6. [User Management](#6-users)
7. [Roles & Permissions](#7-roles)
8. [Patron Groups](#8-patron-groups)
9. [Acquisitions](#9-acquisitions)
10. [Courses](#10-courses)
11. [Fees & Fines](#11-fees)
12. [Reports](#12-reports)
13. [Audit Logs](#13-audit-logs)

---

## 1. Getting Started

### Logging In
1. Navigate to `http://localhost:3000`
2. Enter username and password
3. Click "Sign In"

**Default Accounts:**
- Admin: `admin` / `Admin@123`
- Librarian: `librarian` / `Librarian@123`
- Patron: `patron` / `Patron@123`

### First Time Setup Checklist
- [ ] Login with admin account
- [ ] Review dashboard
- [ ] Check system roles
- [ ] Verify patron groups
- [ ] Test search functionality
- [ ] Create test book instance

---

## 2. Dashboard Overview

### Main Components
**Top Bar:**
- FOLIO LMS logo (home button)
- Language switcher (🌐)
- Notifications (🔔)
- User menu (admin ▼)

**Sidebar Menu:**
- 🏠 Dashboard
- 🔍 Search
- 📚 Books
- 📦 Inventory
- 👥 Users
- 🛡️ Roles & Permissions
- 👨‍🎓 Patron Groups
- 🔄 Circulation
- 🛒 Acquisitions
- 📖 Courses
- 💰 Fees & Fines
- 📊 Reports
- 📋 Audit Logs

**Quick Actions:**
- Add New Book
- Check Out Item
- Check In Item
- Add New User

**Statistics Cards:**
- Total Books
- Active Loans
- Total Users
- Overdue Items

---

## 3. Search

### Basic Search
1. Click 🔍 Search in sidebar
2. Enter search term
3. Press Enter
4. View results

### Advanced Search
**Operators:**
- `"exact phrase"` - Exact match
- `Python programming` - AND (both words)
- `Python OR Java` - Either word
- `prog*` - Wildcard

**Field-Specific:**
- `title:Python` - Search titles only
- `author:Martin` - Search authors
- `isbn:9780134685991` - Search ISBN
- `subject:Programming` - Search subjects

### Filters
- Resource type (Books, Users, Courses)
- Availability (Available, Checked Out)
- Location (Library branches)
- Language
- Publication year

---

## 4. Inventory

### Three-Level Hierarchy
```
Instance (Bibliographic Record)
  └── Holding (Specific Edition)
      └── Item (Physical Copy)
```

### Quick Add Book
1. Click Inventory → Instances
2. Click "+ Add New Instance"
3. Fill required fields:
   - Title *
   - Author *
   - ISBN
   - Publisher
   - Year
4. Click "Save & Add Holding"
5. Fill holding info:
   - Location *
   - Call Number *
6. Click "Save & Add Item"
7. Fill item info:
   - Barcode *
   - Status *
8. Click "Save"

### Barcode Management
- Use barcode scanner in barcode field
- Print labels: Select items → "Print Barcodes"
- Lookup: "Find by Barcode" → Scan/type

---

## 5. Circulation

### Check Out
1. Click Circulation → Check Out
2. Scan/enter patron barcode
3. Patron info displays
4. Scan/enter item barcode(s)
5. Review loan details
6. Click "Check Out"
7. Print receipt (optional)

**Keyboard Shortcuts:**
- F2: Focus on patron barcode
- F3: Focus on item barcode
- F4: Print receipt
- Esc: Clear current transaction

### Check In
1. Click Circulation → Check In
2. Scan/enter item barcode
3. Item returns automatically
4. Check for holds/alerts
5. Print slip if needed

**Return Statuses:**
- ✅ Returned - Normal return
- 📝 Hold - Item has hold request
- ⚠️ Damaged - Patron reported damage
- 🔧 Repair - Needs repair
- 📍 Transit - Going to another branch

### Renewals
**Method 1: At Circulation Desk**
1. Circulation → Renewals
2. Scan patron barcode
3. View active loans
4. Select items to renew
5. Click "Renew Selected"

**Method 2: Patron Self-Service**
1. Patron logs into OPAC
2. Views "My Loans"
3. Clicks "Renew" on eligible items

**Renewal Rules:**
- Max renewals: Depends on loan type
- Cannot renew if: Overdue, on hold, max renewals reached

### Managing Requests (Holds)
**Creating a Request:**
1. Search for item
2. Click "Request"
3. Select/scan patron
4. Choose pickup location
5. Set expiration date
6. Click "Place Request"

**Request Queue:**
- First come, first served
- Priority requests for faculty/staff
- Email notification when available

---

## 6. Users

### Adding a New User

**Staff Member:**
1. Users → "+ Add New User"
2. Fill personal info:
   - Username *
   - Email *
   - First Name *
   - Last Name *
   - Password *
3. Select User Type: "Staff"
4. Assign Role: Librarian, Cataloger, etc.
5. Click "Save"

**Patron:**
1. Users → "+ Add New User"
2. Fill personal info
3. Select User Type: "Patron"
4. Select Patron Group: Undergraduate, Graduate, Faculty
5. Add contact info:
   - Address
   - Phone
   - Emergency contact
6. Set borrowing limits (auto from patron group)
7. Click "Save"

### User Card/Barcode
- Auto-generated or manual
- Print patron card: User profile → "Print Card"
- Include: Name, barcode, expiration date, photo (optional)

### Managing User Status
**Active:** Can borrow materials
**Blocked:** Temporarily blocked (overdue fines, etc.)
**Expired:** Membership expired
**Suspended:** Administratively suspended

---

## 7. Roles & Permissions

### System Roles
**Administrator**
- Full system access
- All operations allowed

**Librarian**
- Operational access
- All library operations except system administration

**Circulation Desk Staff**
- Circulation operations only
- Check-out, check-in, renewals

**Cataloger**
- Inventory management
- Cataloging only

**Patron**
- Self-service access
- View own loans, place holds, renew items

### Creating Custom Role
1. Roles & Permissions → "+ Add New Role"
2. Enter role name
3. Enter description
4. Select permissions:
   - Inventory (create, read, update, delete)
   - Circulation (checkout, checkin, renew)
   - Users (view, create, edit, delete)
   - Etc.
5. Click "Save"

### Assigning Roles to Users
1. Go to Users
2. Edit user
3. Click "Roles" tab
4. Select role(s)
5. Click "Save"

---

## 8. Patron Groups

### System Patron Groups
**Undergraduate**
- Loan period: 14 days
- Max items: 5
- Max renewals: 2
- Fines: $0.25/day

**Graduate**
- Loan period: 30 days
- Max items: 10
- Max renewals: 3
- Fines: $0.25/day

**Faculty**
- Loan period: 90 days
- Max items: 20
- Max renewals: Unlimited
- Fines: $0.50/day

### Creating Custom Patron Group
1. Patron Groups → "+ Add New Group"
2. Enter group name
3. Set loan rules:
   - Default loan period
   - Max items allowed
   - Max renewals
4. Set fine rates:
   - Overdue fine per day
   - Max fine amount
   - Lost item charge
5. Click "Save"

---

## 9. Acquisitions

### Workflow
```
Vendor → Fund → Purchase Order → Invoice → Receipt → Cataloging
```

### Adding a Vendor
1. Acquisitions → Vendors
2. Click "+ Add Vendor"
3. Fill vendor info:
   - Vendor name *
   - Contact person
   - Email *
   - Phone
   - Address
   - Payment terms
4. Click "Save"

### Creating Purchase Order
1. Acquisitions → Purchase Orders
2. Click "+ New PO"
3. Select vendor
4. Select fund
5. Add line items:
   - Title
   - ISBN
   - Quantity
   - Unit price
6. Review total
7. Click "Save"
8. Click "Approve" to send to vendor

### Receiving Materials
1. Find PO
2. Click "Receive"
3. Scan/check items received
4. Mark as received
5. System creates invoice
6. Add to inventory

---

## 10. Courses

### Creating a Course
1. Courses → "+ Add Course"
2. Enter course info:
   - Course code * (e.g., CS101)
   - Course name * (e.g., "Intro to Programming")
   - Instructor
   - Department
   - Term * (e.g., "Fall 2024")
3. Click "Save"

### Adding Course Reserves
1. Open course
2. Click "+ Add Reserve"
3. Search for item
4. Select item
5. Set reserve type:
   - Regular reserve
   - Temporary reserve
6. Set circulation rules:
   - Loan period (usually shorter)
   - Location (Reserve desk)
   - Max renewals (usually 0)
7. Click "Save"

### Reserve Circulation
- Usually 2-hour or overnight loans
- High-demand items
- Must use at library or short checkout

---

## 11. Fees & Fines

### Types of Fees
**Overdue Fines**
- Calculated daily
- Based on patron group rate
- Max fine cap applies

**Lost Item Fees**
- Replacement cost
- Processing fee
- Overdue fines up to loss date

**Damage Fees**
- Assessed by staff
- Based on damage severity

### Managing Fines

**Viewing Patron Fines:**
1. Users → Select patron
2. Click "Fees & Fines" tab
3. View all open fines

**Accepting Payment:**
1. View patron fines
2. Select fine(s) to pay
3. Click "Pay"
4. Enter amount received
5. Select payment method:
   - Cash
   - Credit card
   - Check
   - Online
6. Click "Complete Payment"
7. Print receipt

**Waiving Fines:**
1. Select fine(s)
2. Click "Waive"
3. Enter waive reason
4. Requires appropriate permission
5. Click "Confirm Waive"

### Fine Policies
- Grace period: Usually 1-3 days
- Max fine: Varies by item type
- Billing threshold: When to send to collections

---

## 12. Reports

### Standard Reports

**Circulation Reports:**
- Loans by date range
- Renewals summary
- Overdue items list
- High-demand titles
- Never-borrowed items

**Inventory Reports:**
- Holdings by location
- Items by status
- Missing items
- Damaged items
- Weeding candidates

**Financial Reports:**
- Fines collected
- Outstanding fines
- Waived fines
- Acquisitions spending

**User Reports:**
- Active users
- Expired memberships
- User statistics by type

### Generating a Report
1. Reports → Select report type
2. Set parameters:
   - Date range
   - Location
   - Status
   - Format (PDF, Excel, CSV)
3. Click "Generate"
4. Wait for processing
5. Download or print

### Scheduling Reports
1. Create report
2. Click "Schedule"
3. Set frequency:
   - Daily
   - Weekly
   - Monthly
4. Set time
5. Add email recipients
6. Click "Save Schedule"

---

## 13. Audit Logs

### What's Logged
- User logins/logouts
- Item check-outs/check-ins
- Catalog changes (add/edit/delete)
- User modifications
- Permission changes
- Fine payments/waivers
- System configuration changes

### Viewing Audit Logs
1. Audit Logs (sidebar)
2. Set filters:
   - Date range
   - Action type (login, checkout, edit, etc.)
   - Resource type (user, item, instance)
   - User (who performed action)
3. Click "Search"
4. View results

### Audit Log Entry Details
Each entry shows:
- Timestamp
- User who performed action
- Action type
- Resource affected
- Before/after values (for edits)
- IP address
- Browser/device info

### Exporting Audit Logs
1. Filter logs as needed
2. Click "Export"
3. Select format (CSV, Excel, PDF)
4. Click "Download"
5. Use for compliance audits

---

## Common Workflows

### Daily Opening Procedures
1. Login to system
2. Check dashboard statistics
3. Review overdue items
4. Process returned items from book drop
5. Check hold shelf for expired holds
6. Review notifications

### Processing New Books
1. Receive books from vendor
2. Mark PO items as received
3. Create instance in catalog
4. Add holding (location, call number)
5. Add items (barcodes)
6. Apply labels
7. Shelve in appropriate location

### Closing a Patron Account
1. Ensure all items returned
2. Ensure all fines paid/waived
3. Change status to "Inactive"
4. Archive patron record
5. Delete patron card

### Handling Lost Items
1. Mark item as "Lost"
2. Charge patron for lost item fee
3. Remove from circulation
4. Update catalog status
5. If found later: Waive fee, return to circulation

---

## Keyboard Shortcuts

### Global
- `Ctrl+K`: Open search
- `F1`: Help
- `Esc`: Cancel/Close

### Circulation
- `F2`: Patron barcode focus
- `F3`: Item barcode focus
- `F4`: Print receipt
- `F5`: Refresh

### Inventory
- `Ctrl+N`: New instance
- `Ctrl+S`: Save
- `Ctrl+E`: Edit
- `Delete`: Delete (with confirmation)

---

## System Settings

### General Settings
**Location:** Settings → General
- Library name
- Address
- Contact info
- Operating hours
- Holidays

### Circulation Settings
**Location:** Settings → Circulation
- Loan periods by item type
- Grace periods
- Fine rates
- Max renewals
- Hold policies

### Notification Settings
**Location:** Settings → Notifications
- Overdue notices (1st, 2nd, 3rd)
- Hold available notices
- Due date reminders
- Lost item bills
- Email templates

---

## Troubleshooting

### Login Issues
**Problem:** Cannot login
**Solutions:**
- Check username/password spelling
- Ensure Caps Lock is off
- Reset password via "Forgot Password"
- Contact administrator

### Checkout Fails
**Problem:** Cannot check out item
**Reasons:**
- Patron has blocks (fines, expired card)
- Item is not available
- Item is on hold for another patron
- Patron reached max item limit

### Search Returns No Results
**Solutions:**
- Check spelling
- Try broader terms
- Remove filters
- Use wildcard (*)

### Slow Performance
**Solutions:**
- Check internet connection
- Clear browser cache
- Close unused tabs
- Contact IT if persists

---

## Best Practices

### Security
- ✅ Never share login credentials
- ✅ Lock screen when leaving desk
- ✅ Logout at end of shift
- ✅ Use strong passwords
- ✅ Report suspicious activity

### Data Quality
- ✅ Use consistent formats
- ✅ Complete all required fields
- ✅ Verify barcodes before saving
- ✅ Regular data cleanup
- ✅ Fix duplicates promptly

### Customer Service
- ✅ Greet patrons warmly
- ✅ Explain policies clearly
- ✅ Handle complaints professionally
- ✅ Protect patron privacy
- ✅ Follow up on issues

### Efficiency
- ✅ Use keyboard shortcuts
- ✅ Leverage bulk operations
- ✅ Save common searches
- ✅ Keep workspace organized
- ✅ Process returns promptly

---

## Getting Help

### In-System Help
- Press `F1` for context-sensitive help
- Click `?` icon for tooltips
- Check "Help" menu for guides

### Documentation
- User Manual: `docs/user-manual/`
- API Documentation: `http://localhost:8000/docs`
- Video Tutorials: [Coming soon]

### Support Contact
- Email: support@library.example.com
- Phone: +1-555-0100
- Hours: Monday-Friday 9 AM - 5 PM

### Community
- User Forum: https://forum.folio.org
- GitHub Issues: https://github.com/folio-org
- Mailing List: folio-discuss@lists.folio.org

---

**Version:** 1.0
**Last Updated:** November 4, 2025
**Next Review:** December 2025

---

## Quick Reference Card

### Most Common Tasks
| Task | Steps |
|------|-------|
| Check out | F2 → patron barcode → F3 → item barcode |
| Check in | F3 → item barcode |
| Find book | Ctrl+K → search term → Enter |
| Add book | Inventory → + New → Fill form → Save |
| View patron | Users → Search → Click name |
| Pay fine | User → Fees tab → Pay |
| Run report | Reports → Select → Generate |

### Default Passwords
All default passwords should be changed on first login!

### System URLs
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- API Docs: `http://localhost:8000/docs`

---

**End of Quick Start Guide**

For detailed information on any topic, refer to the complete User Manual chapters.
