# Chapter 5: User Management

## Overview

The User Management module provides comprehensive control over all system users, including library staff and patrons. It supports multi-level access control through roles and permissions, patron group management, and detailed personal information tracking.

**Key Features:**
- Create and manage staff and patron accounts
- Assign roles and permissions for access control
- Organize patrons into groups (undergraduate, graduate, faculty, etc.)
- Track personal information, contact details, and addresses
- Generate unique barcodes for library cards
- Monitor user activity and status
- Support for custom fields and tags
- Advanced search and filtering

---

## Understanding User Types

### Staff vs. Patron

The system recognizes two primary user types:

**Staff (Internal Users):**
- Library employees and administrators
- Access to back-office functions
- Can be assigned multiple system roles
- Examples: Administrator, Librarian, Circulation Staff, Cataloger

**Patron (External Users):**
- Library members and borrowers
- Access to self-service features (catalog search, account management)
- Belong to patron groups
- Examples: Students, Faculty, Community Members, Visitors

**Key Differences:**
| Feature | Staff | Patron |
|---------|-------|--------|
| System Access | Full or limited based on role | Self-service only |
| Borrowing Privileges | Yes (typically) | Yes |
| Patron Group | No | Required |
| Multiple Roles | Yes | Limited |
| Admin Functions | Possible | No |

---

## Accessing User Management

**Navigation:**
1. Log in with appropriate permissions
2. Click **"Users"** in the main navigation menu
3. The Users page loads with a list of all users

**Required Permissions:**
- `users.view` - View user list
- `users.create` - Add new users
- `users.edit` - Modify existing users
- `users.delete` - Remove users

**Page Layout:**
- **Header** - Title and "New User" button
- **Search Bar** - Quick search by name, username, email, barcode
- **Filter Controls** - Filter by user type, status, patron group
- **Users Table** - List of all users with key information
- **Pagination** - Navigate through multiple pages

![Users Main Page](../screenshots/05-users-main.png)

**Figure 5.1: Users Module Main Interface**

---

## Viewing the User List

### User Table Columns

**Username:**
- Primary identifier for login
- Must be unique across the system
- Clicking opens user details

**Name:**
- Full name (First Middle Last)
- Or preferred name if specified
- Displayed for easy recognition

**Email:**
- Primary email address
- Used for notifications and communication

**User Type:**
- Badge showing "Staff" or "Patron"
- Color-coded for quick identification
- Staff: Blue badge, Patron: Green badge

**Status:**
- **Active** - User can access system (green indicator)
- **Inactive** - Account disabled (red indicator)

**Patron Group** (for patrons only):
- Membership category
- Examples: Undergraduate, Faculty, Staff, Visitor
- Determines circulation rules and limits

**Actions:**
- **View** (eye icon) - Open detailed view
- **Edit** (pencil icon) - Modify user information
- **Delete** (trash icon) - Remove user account

![Users List View](../screenshots/05-users-list.png)

**Figure 5.2: Users List with Search and Filter Options**

---

## Searching for Users

### Basic Search

**Step 1: Enter Search Term**
```
1. Click in the search box
2. Type search query:
   - Username: "jsmith"
   - Name: "John Smith"
   - Email: "john.smith@university.edu"
   - Barcode: "1234567890"
3. Press Enter or click Search button
```

**Step 2: Review Results**
- Matching users appear in the table
- Search is case-insensitive
- Partial matches are supported
- Results update in real-time

**Search Tips:**
- Use partial names ("Smi" finds "Smith", "Smithson", etc.)
- Barcode search is exact match
- Email search matches full or partial addresses
- Clear search to see all users again

### Advanced Filtering

**Accessing Filters:**
```
1. Click the "Filters" button (filter icon)
2. Filter panel expands
3. Select filter criteria
4. Results update automatically
```

**Available Filters:**

**1. User Type Filter:**
- Select "Staff" or "Patron"
- Shows only users of that type
- Useful for managing specific groups

**2. Status Filter:**
- Select "Active" or "Inactive"
- Find disabled accounts quickly
- Audit active user count

**3. Patron Group Filter (Patrons only):**
- Select specific patron group
- Shows all members of that group
- Examples: All undergraduate students, All faculty

**4. Role Filter (Staff only):**
- Filter by assigned role
- Find all users with specific permissions
- Examples: All administrators, All catalogers

**Clearing Filters:**
- Click "Clear Filters" or "Reset"
- Or manually deselect all filters
- Full user list reappears

---

## Viewing User Details

### Opening User Detail View

**Method 1: View Icon**
```
1. Find user in the table
2. Click the eye icon (👁) in Actions column
3. User detail modal opens
```

**Method 2: Click on Username**
```
1. Click directly on the username
2. Detail view opens
```

### User Detail Information

**Account Information:**
- **Username** - Login identifier
- **Email** - Primary contact email
- **Barcode** - Library card barcode
- **User Type** - Staff or Patron
- **Status** - Active or Inactive
- **Created Date** - Account creation timestamp
- **Last Updated** - Most recent modification

**Personal Information:**
- **First Name** - Given name
- **Middle Name** - Middle name (optional)
- **Last Name** - Family name / Surname
- **Preferred First Name** - Alternate first name (optional)
- **Email** - Personal email (may differ from account email)
- **Phone** - Primary phone number
- **Mobile Phone** - Cell phone number

**Patron-Specific Information (if applicable):**
- **Patron Group** - Membership category
- **Enrollment Date** - When joined the library
- **Expiration Date** - When membership expires
- **Fine Balance** - Outstanding fees owed

**Role and Permissions (Staff):**
- **Assigned Roles** - List of all roles
- **Effective Permissions** - All permissions from roles
- **Permission Summary** - High-level access overview

**Addresses:**
- Multiple addresses supported
- Home, Work, School, etc.
- Include full address fields
- Can designate primary address

**Additional Information:**
- **Tags** - Custom labels
- **Custom Fields** - Organization-specific data
- **Notes** - Internal staff notes

![User Detail View](../screenshots/05-users-detail.png)

**Figure 5.4: User Detail View with Complete Information**

---

## Creating a New User

### Step-by-Step Guide

**Step 1: Open Create Form**
```
1. Click "New User" button (top right, with + icon)
2. Create User modal opens
3. Form appears with empty fields
```

![Add User Form](../screenshots/05-users-add-form.png)

**Figure 5.3: Create New User Form**

**Step 2: Enter Required Information**

**Account Credentials (Required):**
- **Username** - Unique login identifier
  - 3-50 characters
  - Alphanumeric plus underscore/hyphen
  - Example: "jsmith" or "john.smith"

- **Email** - Valid email address
  - Must be unique
  - Used for notifications
  - Example: "john.smith@university.edu"

- **Password** - Secure password (for new accounts only)
  - Minimum 8 characters
  - Must include: uppercase, lowercase, number, special character
  - Example: "SecurePass@123"
  - Note: Not shown when editing existing users

**User Type (Required):**
- Select **"Staff"** or **"Patron"**
- Determines available options
- Cannot be changed after creation

**Step 3: Personal Information**

**Basic Details:**
```
- First Name: John
- Middle Name: Robert (optional)
- Last Name: Smith
- Preferred First Name: Johnny (optional)
```

**Contact Information:**
```
- Email: (can duplicate account email)
- Phone: +1-555-123-4567
- Mobile Phone: +1-555-987-6543
```

**Step 4: Type-Specific Configuration**

**For Patrons:**
```
1. Select Patron Group (required)
   - Undergraduate Student
   - Graduate Student
   - Faculty
   - Staff
   - Visitor
   - etc.

2. Enter Barcode (optional but recommended)
   - Unique identifier for library card
   - 10-14 digits typical
   - Example: 1234567890123
   - Leave blank to auto-generate

3. Set enrollment/expiration dates (optional)
```

**For Staff:**
```
1. Assign Role(s)
   - Check boxes next to applicable roles
   - Administrator (full access)
   - Librarian (most functions)
   - Circulation Staff (borrowing/returns)
   - Cataloger (inventory management)
   - Multiple roles allowed

2. Select primary role if multiple assigned
```

**Step 5: Addresses (Optional)**

**Adding an Address:**
```
1. Click "Add Address" button
2. Select address type:
   - Home
   - Work
   - School
   - Other
3. Enter address fields:
   - Address Line 1 (Street address)
   - Address Line 2 (Apt, Suite, etc.)
   - City
   - State/Province
   - Postal Code
   - Country
4. Check "Primary" if main address
5. Click "Save Address"
6. Repeat for additional addresses
```

**Step 6: Additional Options**

**Status:**
- **Active** - User can log in and use system (default)
- **Inactive** - Account disabled, no system access
- Use Inactive for suspended accounts or pending cleanup

**Tags:**
```
- Enter custom tags for organization
- Separate with commas or press Enter
- Examples: "VIP", "Special Collections", "Course Instructor"
- Helpful for filtering and reporting
```

**Custom Fields:**
```
- Add organization-specific data
- Key-value pairs
- Examples: Student ID, Department, Employee Number
```

**Step 7: Save the User**
```
1. Review all entered information
2. Verify username and email are correct
3. Confirm user type (cannot change later)
4. Click "Create User" or "Save" button
5. Modal closes
6. New user appears in the list
7. Success notification confirms creation
```

---

## Editing an Existing User

### How to Edit

**Step 1: Locate the User**
- Use search to find specific user
- Or browse through list/filters

**Step 2: Open Edit Mode**
```
1. Click the edit icon (✏️) in Actions column
2. Edit User modal opens
3. All current data pre-fills the form
```

**Step 3: Modify Information**

**Editable Fields:**
- Email address
- Barcode
- Active/Inactive status
- Personal information (name, phone, etc.)
- Patron group (for patrons)
- Role assignments (for staff)
- Addresses
- Tags and custom fields

**Non-Editable Fields:**
- Username (permanent identifier)
- User Type (Staff/Patron - set at creation)
- Creation date
- Historical data

**Password Changes:**
- Password field not shown in edit mode
- To reset password:
  - Use "Reset Password" button OR
  - Admin must set new password separately OR
  - User must use "Forgot Password" feature

**Step 4: Save Changes**
```
1. Make desired modifications
2. Review all changes carefully
3. Click "Update" or "Save Changes"
4. Modal closes
5. Updated user information appears in list
6. Changes take effect immediately
```

---

## Managing User Status

### Activating/Deactivating Accounts

**Why Deactivate:**
- Graduated or departed students/staff
- Suspended for policy violations
- Temporary leave of absence
- Cleanup of old accounts

**How to Deactivate:**
```
1. Edit the user
2. Uncheck "Active" checkbox or toggle to "Inactive"
3. Save changes
4. User can no longer log in
5. Status shows red "Inactive" badge
```

**Effects of Deactivation:**
- User cannot log in
- Existing sessions terminated
- Checked-out items remain on account
- Holds/requests canceled or maintained (configurable)
- Account history preserved
- Can be reactivated later

**How to Reactivate:**
```
1. Find the inactive user (use Status filter)
2. Edit the user
3. Check "Active" checkbox or toggle to "Active"
4. Save changes
5. User can immediately log in again
```

---

## Deleting a User

### Deletion Process

**Step 1: Select User**
- Locate the user to be deleted
- Ensure it's the correct account

**Step 2: Initiate Deletion**
```
1. Click the trash icon (🗑️) in Actions column
2. Confirmation dialog appears
3. Warning message displays
```

**Step 3: Confirm Deletion**
```
1. Read warnings carefully
2. Understand implications
3. Click "Confirm" or "Yes, Delete"
4. Or click "Cancel" to abort
5. If confirmed, user is removed
6. List refreshes without that user
```

### Deletion Restrictions

**Cannot Delete If:**
- User has active loans (checked-out items)
- Pending holds or requests exist
- Outstanding fees/fines owed
- User has historical transactions in current fiscal year
- User is the only administrator (safety measure)

**What Happens:**
- System displays specific error message
- Deletion is blocked
- Must resolve issues first

**To Delete Successfully:**
```
1. Check in all items (if staff permissions allow)
2. Cancel pending requests
3. Resolve fees/fines (pay or waive)
4. Then attempt deletion again
```

**Alternative to Deletion:**
- Deactivate account instead
- Preserves historical data
- Can be reactivated if needed
- Safer option in most cases

---

## Patron Groups

### What Are Patron Groups?

Patron groups categorize library members based on affiliation, membership type, or status. They control:
- Borrowing limits (how many items)
- Loan periods (how long)
- Renewal rules
- Fine rates
- Hold/request priorities
- Access to special collections

### Common Patron Groups

**Academic Library:**
- Undergraduate Student
- Graduate Student
- Doctoral Candidate
- Faculty
- Staff
- Alumni
- Visitor/Guest

**Public Library:**
- Adult
- Teen
- Child
- Senior
- Non-Resident
- Institutional

**Special Library:**
- Regular Member
- Associate Member
- Corporate Member
- Guest

### Assigning Patron Groups

**For New Patrons:**
```
1. During user creation, select user type "Patron"
2. "Patron Group" dropdown appears
3. Select appropriate group from list
4. Group is assigned to user
```

**For Existing Patrons:**
```
1. Edit the patron user
2. Change "Patron Group" dropdown
3. Save changes
4. New group rules apply immediately
```

**Note:** Patron group changes affect circulation rules. Ensure patron understands new limits.

---

## Roles and Permissions (Staff Users)

### Understanding Roles

Roles are collections of permissions that grant access to system features. Instead of assigning individual permissions, you assign roles.

**Default Roles:**
- **Administrator** - Full system access, all permissions
- **Librarian** - Most functions except system administration
- **Circulation Staff** - Borrowing, returns, patron management
- **Cataloger** - Inventory and metadata management

(See Chapter 7 for detailed role and permission management)

### Assigning Roles to Staff

**During User Creation:**
```
1. Select user type "Staff"
2. "Roles" section appears
3. Check boxes next to applicable roles
4. Multiple roles can be assigned
5. User receives combined permissions from all roles
```

**Editing Role Assignments:**
```
1. Edit the staff user
2. Check or uncheck role checkboxes
3. Save changes
4. Permissions update immediately
5. User may need to log out/in to see changes
```

**Best Practices:**
- Assign minimum necessary roles (principle of least privilege)
- Document why users have specific roles
- Review role assignments quarterly
- Remove roles when job duties change

---

## User Barcodes

### Purpose of Barcodes

Barcodes serve as physical library card identifiers:
- Printed on library cards
- Scanned during check-out/check-in
- Used at self-service kiosks
- Links physical card to user account

### Generating Barcodes

**Automatic Generation:**
- Leave barcode field blank during creation
- System auto-generates unique barcode
- Format follows library's configuration
- Typically 10-14 digits

**Manual Entry:**
```
1. Enter barcode in "Barcode" field
2. Must be unique across all users
3. Typically numeric, but alphanumeric allowed
4. Common formats:
   - 1234567890123 (13 digits)
   - LIB-2025-001234
   - UNIV-STU-98765432
```

**Barcode Requirements:**
- Must be unique
- Recommended: 10-14 characters
- No special characters except hyphen/underscore
- Matches physical card barcode

### Replacing Lost Cards

```
1. Edit the user
2. Change barcode to new value
3. Save changes
4. Issue new physical card with new barcode
5. Old barcode no longer works
6. Update patron's record/notes with replacement info
```

---

## Common User Management Workflows

### Scenario 1: Registering a New Student Patron

```
Task: Register incoming freshman student

Steps:
1. Click "New User"
2. Enter:
   - Username: jsmith2025
   - Email: john.smith@university.edu
   - Password: (secure initial password)
   - User Type: Patron
   - First Name: John
   - Last Name: Smith
   - Patron Group: Undergraduate Student
   - Barcode: (leave blank for auto-generation)
3. Click "Create User"
4. System generates barcode
5. Print library card with barcode
6. Provide card and login info to student
7. Student changes password on first login
```

### Scenario 2: Promoting a Staff Member

```
Task: Give a circulation staff member cataloging access

Steps:
1. Search for user by name or username
2. Click edit icon
3. In "Roles" section, check "Cataloger" role
4. (Keep "Circulation Staff" role checked)
5. Click "Update"
6. Inform staff member of new permissions
7. Provide cataloging training if needed
```

### Scenario 3: Handling a Graduated Student

```
Task: Convert graduated student to alumni patron

Steps:
1. Search for student user
2. Click edit icon
3. Change Patron Group from "Graduate Student" to "Alumni"
4. Update email if university email expires
5. Save changes
6. New circulation rules apply (typically reduced privileges)
7. Ensure all checked-out items are returned first
```

### Scenario 4: Bulk Import of New Users

```
Task: Add 100 new students from registration system

Steps:
1. Prepare CSV file with required fields:
   - username, email, first_name, last_name, patron_group, barcode
2. Navigate to Users page
3. Click "Import Users" button (if available)
4. Upload CSV file
5. Map CSV columns to user fields
6. Review preview/validation
7. Confirm import
8. System creates all users in batch
9. Review import log for any errors
10. Print library cards for new barcodes
```

---

## Troubleshooting

### Cannot Create User - Username Exists

**Problem:** "Username already exists" error

**Solutions:**
- Try a different username
- Search existing users to find duplicate
- Add numbers or initials to make unique
- Follow institutional username standard

### Cannot Create User - Email Exists

**Problem:** "Email already in use" error

**Solutions:**
- Verify email address is correct
- Search to find existing account with that email
- User may already have an account
- Use alternate email or contact admin to merge accounts

### User Cannot Log In

**Problem:** User reports login failure

**Solutions:**
- Verify username spelling
- Check that account is Active (not Inactive)
- Verify user type allows login (Patron vs Staff)
- Reset password if forgotten
- Check that roles/permissions are assigned (for staff)
- Review audit logs for login attempts

### Password Doesn't Meet Requirements

**Problem:** Password rejected during creation

**Solutions:**
- Minimum 8 characters required
- Must include uppercase letter (A-Z)
- Must include lowercase letter (a-z)
- Must include number (0-9)
- Must include special character (!@#$%^&*)
- Example valid password: "LibPass123!"

### Cannot Delete User

**Problem:** Delete button grayed out or error on deletion

**Solutions:**
- Check for active loans - return all items
- Cancel pending holds/requests
- Resolve outstanding fines/fees
- Check if user is last administrator
- Consider deactivating instead of deleting

---

## Best Practices

### Account Security

**1. Strong Password Policy**
- Enforce complexity requirements
- Require periodic password changes
- Never share passwords
- Use unique passwords per user

**2. Principle of Least Privilege**
- Grant minimum necessary permissions
- Don't make everyone an administrator
- Review permissions regularly
- Remove unnecessary role assignments

**3. Regular Audits**
- Review inactive accounts quarterly
- Check for unused accounts
- Verify role assignments are current
- Remove departed staff/graduated students promptly

### Data Quality

**1. Consistent Formatting**
- Use standard name format (First Last)
- Format phone numbers consistently
- Use institutional email when possible
- Follow barcode numbering scheme

**2. Complete Information**
- Fill all required fields
- Add contact information for patrons
- Include expiration dates
- Keep addresses current

**3. Regular Maintenance**
- Update patron groups annually (e.g., freshman → sophomore)
- Verify email addresses periodically
- Clean up duplicate accounts
- Archive old accounts rather than delete

### Operational Efficiency

**1. Standardized Workflows**
- Document user creation procedures
- Create templates for common user types
- Use bulk import for large batches
- Train staff on consistent processes

**2. Self-Service Where Possible**
- Allow patrons to update their own info
- Provide online registration forms
- Enable password reset functionality
- Reduce staff workload

**3. Integration with Other Systems**
- Sync with student information systems
- Connect to HR systems for staff
- Auto-provision accounts from external sources
- Reduce manual data entry

---

## Integration with Other Modules

**Circulation (Chapter 8):**
- Users borrow and return items
- Circulation history tracked per user
- Patron groups control borrowing rules

**Fees & Fines (Chapter 11):**
- Users accrue fines for overdue items
- Fee balance shown in user detail
- Patrons can view/pay fees online

**Audit Logs (Chapter 13):**
- User creation/modification logged
- Login attempts tracked
- Permission changes recorded

**Reports (Chapter 12):**
- User statistics reports
- Patron registration reports
- Active user counts

---

## Related Chapters

**[Chapter 6: Patron Groups](#)** - Managing patron categories and rules
**[Chapter 7: Roles & Permissions](#)** - Configuring access control
**[Chapter 8: Circulation](#)** - How users borrow materials
**[Chapter 11: Fees & Fines](#)** - Managing user fees
**[Chapter 13: Audit Logs](#)** - Tracking user activities

---

**Last Updated:** November 4, 2025
