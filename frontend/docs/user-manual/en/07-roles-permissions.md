# Chapter 7: Roles & Permissions

## Overview

The Roles and Permissions module provides granular access control for the library management system through Role-Based Access Control (RBAC). It allows administrators to define what users can see and do by assigning them specific roles, each with its own set of permissions.

**Key Features:**
- Granular permission system (resource.action format)
- Pre-defined system roles for common positions
- Custom role creation for organizational needs
- Permission grouping by resource/module
- Multi-role assignment to users
- Real-time permission enforcement
- Audit trail of permission changes

---

## Understanding RBAC (Role-Based Access Control)

### Core Concepts

**Permission:**
- The atomic unit of access control
- Format: `resource.action` (e.g., `inventory.create`, `circulation.checkout`)
- Grants ability to perform ONE specific action on ONE resource
- Examples:
  - `users.view` - View user list
  - `users.create` - Create new users
  - `inventory.edit` - Modify catalog records
  - `reports.export` - Export report data

**Role:**
- A named collection of permissions
- Represents a job function or responsibility
- Examples: Administrator, Librarian, Circulation Staff, Cataloger
- A role can have 1 to 100+ permissions
- Roles are assigned to users

**User:**
- An individual staff member
- Can have one or multiple roles
- Effective permissions = union of all assigned role permissions
- Example: User with "Circulation Staff" + "Cataloger" roles has both sets of permissions

### Permission Hierarchy

**Format:** `resource.action`

**Resources (Modules):**
- `inventory` - Catalog and item management
- `circulation` - Check-out, check-in, renewals
- `users` - User account management
- `acquisitions` - Ordering and receiving
- `courses` - Course reserves
- `fees` - Fines and fee management
- `reports` - Reporting and analytics
- `audit` - System audit logs
- `system` - System configuration

**Actions (Operations):**
- `view` - Read/list resources
- `create` - Add new resources
- `edit` / `update` - Modify existing resources
- `delete` - Remove resources
- `export` - Export data
- Special actions: `checkout`, `checkin`, `renew`, `waive`, etc.

**Examples:**
```
inventory.view          - Can view catalog items
inventory.create        - Can add new items
circulation.checkout    - Can check out materials to patrons
circulation.renew       - Can renew loans
users.edit              - Can modify user accounts
fees.waive              - Can waive fines
reports.export          - Can export reports
system.admin            - Full system access
```

---

## Accessing Roles & Permissions Management

**Navigation:**
1. Log in as Administrator
2. Click **"Roles"** or **"Roles & Permissions"** in Settings/Admin section
3. Roles page loads with list of all roles

**Required Permissions:**
- `permissions.view` - View roles and permissions
- `permissions.create` - Create new roles
- `permissions.edit` - Modify roles
- `permissions.delete` - Delete roles
- `permissions.assign` - Assign roles to users

**Page Layout:**
- **Header** - Title and "New Role" button
- **Roles Table** - List of all defined roles
- **Permission Matrix** - Shows permissions by role
- **Action Buttons** - View, edit, delete per role

![Roles Main Page](../screenshots/07-roles-main.png)

**Figure 7.1: Roles & Permissions Module Main Interface**

---

## Viewing Roles

### Roles Table

![Roles List View](../screenshots/07-roles-list.png)

**Figure 7.2: Roles List with Permission Counts**

**Role Name:**
- Internal identifier (e.g., "administrator", "librarian")
- Lowercase, underscores allowed
- Cannot be changed after creation

**Display Name:**
- Human-readable name shown in UI
- Examples: "Administrator", "Circulation Staff"
- Can be edited

**Description:**
- Brief explanation of role's purpose
- Who should have this role
- What responsibilities it grants

**Permission Count:**
- Number of permissions assigned to role
- Click to view detailed list

**User Count:**
- Number of users with this role
- Click to see list of users

**Actions:**
- **View** (eye icon) - See permissions in detail
- **Edit** (pencil icon) - Modify role
- **Delete** (trash icon) - Remove role

### System vs. Custom Roles

**System Roles:**
- Pre-defined during installation
- Cannot be deleted (only edited)
- Examples:
  - **Administrator** - Full system access
  - **Librarian** - Most library functions
  - **Circulation Staff** - Patron services
  - **Cataloger** - Inventory management

**Custom Roles:**
- Created by administrators
- Tailored to organization's needs
- Can be fully edited or deleted
- Examples: "Interlibrary Loan Staff", "Reference Librarian", "Acquisitions Manager"

---

## Default System Roles

### Administrator
**Purpose:** Full system access for IT and library directors

**Key Permissions:**
- All permissions (typically 100+ permissions)
- System configuration
- User management
- Role/permission management
- All module functions

**Assign To:**
- Library Director
- IT Administrator
- System Manager

**Caution:** Very powerful role. Limit assignments.

---

### Librarian
**Purpose:** Professional librarians with broad access

**Key Permissions:**
- All inventory management
- All circulation functions
- User management (view, create, edit)
- Acquisitions and orders
- Reports and analytics
- Course reserves management

**Does NOT Have:**
- System administration
- Role/permission management
- Audit log access

**Assign To:**
- Professional librarians
- Department heads
- Senior library staff

---

### Circulation Staff
**Purpose:** Front-desk staff handling patron services

**Key Permissions:**
- Check out / Check in
- Renew loans
- Place and manage holds/requests
- View patron accounts
- Process fee payments
- View inventory (read-only)

**Does NOT Have:**
- Inventory editing
- User creation/deletion
- System configuration
- Report export

**Assign To:**
- Circulation desk staff
- Student workers (with training)
- Part-time staff

---

### Cataloger
**Purpose:** Technical services staff managing inventory

**Key Permissions:**
- All inventory management (create, edit, delete)
- View circulation data
- View user accounts (for cataloging context)
- Order management (view)

**Does NOT Have:**
- Circulation functions (checkout/checkin)
- User management
- Fee management
- System administration

**Assign To:**
- Cataloging librarians
- Technical services staff
- Metadata specialists

---

## Creating a New Role

### Step-by-Step Guide

**Step 1: Open Create Form**
```
1. Click "New Role" button (top right)
2. Create Role modal opens
3. Form with three sections appears
```

**Step 2: Basic Information**

**Role Name (Required):**
- Internal identifier
- Lowercase, underscores/hyphens only
- No spaces
- Examples: "reference_librarian", "acquisitions_staff"
- Cannot be changed later

**Display Name (Required):**
- Human-readable name
- Shown in UI and dropdowns
- Examples: "Reference Librarian", "Acquisitions Staff"
- Can use spaces and capitals

**Description (Optional but Recommended):**
- Explain role's purpose
- Who should have it
- What they can do
- Examples:
  - "Staff responsible for reference desk and research assistance"
  - "Team members who process purchase orders and invoices"

**Step 3: Select Permissions**

![Role Permissions View](../screenshots/07-roles-permissions.png)

**Figure 7.3: Role Permissions Selection Interface**

Permissions are grouped by resource/module:

**Inventory Permissions:**
- [ ] inventory.view - View catalog items
- [ ] inventory.create - Add new items
- [ ] inventory.edit - Modify items
- [ ] inventory.delete - Remove items

**Circulation Permissions:**
- [ ] circulation.view - View loans and requests
- [ ] circulation.checkout - Check out items
- [ ] circulation.checkin - Return items
- [ ] circulation.renew - Renew loans
- [ ] circulation.request - Place holds

**User Permissions:**
- [ ] users.view - View user list
- [ ] users.create - Create new users
- [ ] users.edit - Modify users
- [ ] users.delete - Delete users

**Fee Permissions:**
- [ ] fees.view - View fees and fines
- [ ] fees.create - Create fees
- [ ] fees.waive - Waive/forgive fees
- [ ] fees.pay - Process payments

**Reports Permissions:**
- [ ] reports.view - View reports
- [ ] reports.export - Export report data

**And so on for all modules...**

**Selection Tips:**
- Check all boxes for permissions you want to grant
- Use "Select All" for resource to grant all actions
- Think about job responsibilities
- Follow principle of least privilege

**Step 4: Review and Save**
```
1. Review role name and display name
2. Count selected permissions
3. Verify description is clear
4. Click "Create" or "Save"
5. Modal closes
6. New role appears in list
```

---

## Editing a Role

### How to Edit

**Step 1: Open Edit Mode**
```
1. Find role in the table
2. Click edit icon (✏️)
3. Edit Role modal opens
```

**Step 2: Modify Settings**

**Editable:**
- Display Name
- Description
- Permission assignments (check/uncheck)

**Not Editable:**
- Role Name (internal identifier is permanent)

**Step 3: Save Changes**
```
1. Make desired modifications
2. Review permission changes carefully
3. Click "Update" or "Save"
4. Changes apply immediately to all users with this role
```

### Common Edit Scenarios

**Adding Permissions:**
```
Scenario: Circulation staff need to edit patron info

Steps:
1. Edit "Circulation Staff" role
2. Scroll to "User Permissions" section
3. Check box for "users.edit"
4. Save
5. All circulation staff can now edit users
```

**Removing Permissions:**
```
Scenario: Catalogers should not delete items

Steps:
1. Edit "Cataloger" role
2. Find "inventory.delete" permission
3. Uncheck box
4. Save
5. Catalogers can no longer delete
```

**Renaming Role:**
```
Scenario: "Circulation Staff" → "Patron Services Staff"

Steps:
1. Edit role
2. Change Display Name to "Patron Services Staff"
3. (Role Name stays "circulation_staff")
4. Save
5. New name appears in UI everywhere
```

---

## Deleting a Role

### Deletion Process

**Step 1: Check for Users**
```
1. Look at "User Count" column
2. If count is 0, can delete
3. If count > 0, must reassign users first
```

**Step 2: Initiate Deletion**
```
1. Click trash icon (🗑️)
2. Confirmation dialog appears
3. Warning displays if users assigned
```

**Step 3: Confirm**
```
1. Read warning carefully
2. Click "Confirm" to delete
3. Role is removed permanently
```

**Cannot Delete:**
- System roles (Administrator, Librarian, etc.)
- Roles with assigned users
- Built-in roles

**To Delete Custom Role:**
```
1. Remove role from all users:
   - Navigate to Users module
   - Edit each user with this role
   - Uncheck the role
   - Save
2. Verify User Count = 0
3. Delete the role
```

---

## Assigning Roles to Users

### During User Creation
(See Chapter 5: Users)

```
1. Create new staff user
2. In "Roles" section, check appropriate role(s)
3. Multiple roles allowed
4. Save user
```

### Editing Existing User
```
1. Navigate to Users module
2. Search for user
3. Click edit icon
4. In "Roles" section:
   - Check to add roles
   - Uncheck to remove roles
5. Save
6. Permissions update immediately
```

### Multiple Role Assignment

Users can have multiple roles. Effective permissions are the UNION (combination) of all roles.

**Example:**
```
User: Jane Smith
Roles:
  - Circulation Staff (has checkout, checkin, renew permissions)
  - Cataloger (has inventory edit permissions)

Effective Permissions:
  - Can checkout, checkin, renew (from Circulation Staff)
  - Can edit inventory (from Cataloger)
  - Total = both sets combined
```

**Use Cases for Multiple Roles:**
- Small libraries where staff wear multiple hats
- Training periods (grant new role while keeping old)
- Temporary duty assignments

---

## Permission Reference

### Complete Permission List

**Inventory:**
```
inventory.view          - List and view items
inventory.create        - Add instances, holdings, items
inventory.edit          - Modify catalog records
inventory.delete        - Remove items
inventory.import        - Bulk import records
inventory.export        - Export catalog data
```

**Circulation:**
```
circulation.view        - View loans and requests
circulation.checkout    - Check out items
circulation.checkin     - Return items
circulation.renew       - Renew loans
circulation.request     - Place holds/requests
circulation.override    - Override circulation rules
```

**Users:**
```
users.view              - List and view users
users.create            - Create new users
users.edit              - Modify user accounts
users.delete            - Remove users
users.reset_password    - Reset user passwords
```

**Fees:**
```
fees.view               - View fees and fines
fees.create             - Create manual fees
fees.edit               - Modify fees
fees.delete             - Remove fees
fees.waive              - Waive/forgive fees
fees.pay                - Process payments
```

**Acquisitions:**
```
acquisitions.view       - View orders and invoices
acquisitions.create     - Create purchase orders
acquisitions.edit       - Modify orders
acquisitions.delete     - Remove orders
acquisitions.receive    - Receive orders
acquisitions.approve    - Approve purchases
```

**Courses:**
```
courses.view            - View courses and reserves
courses.create          - Create courses
courses.edit            - Modify courses
courses.delete          - Remove courses
courses.add_reserves    - Add items to reserves
```

**Reports:**
```
reports.view            - View all reports
reports.export          - Export report data
reports.schedule        - Schedule automated reports
```

**Patron Groups:**
```
patron_groups.view      - View patron groups
patron_groups.create    - Create groups
patron_groups.edit      - Modify groups
patron_groups.delete    - Remove groups
```

**Permissions Management:**
```
permissions.view        - View roles and permissions
permissions.create      - Create new roles
permissions.edit        - Modify roles
permissions.delete      - Delete roles
permissions.assign      - Assign roles to users
```

**System:**
```
system.admin            - Full system access
system.config           - System configuration
system.backup           - Backup and restore
system.integrations     - External system integration
```

**Audit:**
```
audit.view              - View audit logs
audit.export            - Export audit data
```

---

## Permission Strategies

### Principle of Least Privilege

Grant users the MINIMUM permissions needed to do their job:

**Benefits:**
- Reduces accidental damage
- Improves security
- Limits liability
- Easier to audit

**How to Apply:**
- Start with most restrictive role
- Add permissions as needed
- Don't grant "just in case" permissions
- Review regularly

### Role Design Best Practices

**1. Align with Job Functions**
- Create roles that match actual positions
- "Circulation Desk Staff" not "Mary's Role"
- Makes assignment obvious

**2. Keep Roles Focused**
- Each role should have clear purpose
- Don't create "jack of all trades" roles
- Use multiple role assignment if needed

**3. Avoid Role Explosion**
- Don't create too many similar roles
- "Reference Librarian" and "Children's Librarian" probably don't need separate roles
- Consolidate when possible

**4. Document Role Purpose**
- Clear descriptions help
- Include who should have role
- Explain permissions granted

**5. Regular Review**
- Audit role assignments quarterly
- Remove unused roles
- Update permissions as system evolves

---

## Common Scenarios

### Scenario 1: Creating an ILL Staff Role

```
Task: Create role for Interlibrary Loan staff

Steps:
1. Click "New Role"
2. Enter:
   - Role Name: interlibrary_loan_staff
   - Display Name: Interlibrary Loan Staff
   - Description: Staff who process ILL requests and manage lending
3. Select permissions:
   - circulation.view ✓
   - circulation.request ✓
   - circulation.override ✓ (for special ILL rules)
   - inventory.view ✓
   - users.view ✓
4. Click "Create"
5. Assign to ILL staff members
```

### Scenario 2: Temporary Permission Grant

```
Task: Cataloger needs to help at circulation desk temporarily

Steps:
1. Edit cataloger user account
2. Add "Circulation Staff" role (keep "Cataloger" role)
3. Save
4. User now has both sets of permissions
5. After temporary duty:
   - Edit user again
   - Remove "Circulation Staff" role
   - Keep only "Cataloger" role
```

### Scenario 3: Splitting an Over-Privileged Role

```
Task: "Staff" role has too many permissions; split into specialized roles

Steps:
1. Create new roles:
   - "Front Desk Staff" (circulation only)
   - "Technical Services Staff" (cataloging only)
2. Assign appropriate permissions to each
3. For each user with "Staff" role:
   - Determine their actual function
   - Assign appropriate new role
   - Remove old "Staff" role
4. Once all users reassigned, delete "Staff" role
```

---

## Troubleshooting

### User Cannot Access Feature

**Problem:** User reports "Permission denied"

**Solutions:**
1. Verify user has required permission:
   - Check user's assigned roles
   - Check each role's permissions
   - Look for the specific permission needed
2. If missing:
   - Add permission to user's role, OR
   - Assign additional role with that permission
3. User may need to log out and back in

### Too Many Permissions Dialog

**Problem:** User overwhelmed with options

**Solutions:**
- Review user's roles - may have too many
- Consider if some roles are redundant
- Remove unnecessary role assignments
- Create more focused custom roles

### Cannot Delete Role

**Problem:** Delete button disabled

**Solutions:**
- Check if system role (cannot delete)
- Check User Count - must be 0
- Reassign all users to other roles first
- Then delete the role

---

## Best Practices

### Security

**1. Limit Administrator Assignments**
- Only 2-3 administrators max
- Document who and why
- Review quarterly

**2. Audit Permission Changes**
- Log all role modifications
- Review audit logs regularly
- Investigate unexpected changes

**3. Regular Access Reviews**
- Quarterly review of role assignments
- Verify users still need their permissions
- Remove departed staff promptly

### Operations

**1. Document Custom Roles**
- Maintain written descriptions
- Include permission rationale
- Train staff on proper assignment

**2. Test New Roles**
- Create test user with new role
- Verify permissions work as expected
- Adjust before wide deployment

**3. Communicate Changes**
- Notify users when permissions change
- Explain why changes were made
- Provide training if new functions granted

---

## Integration with Other Modules

**Users (Chapter 5):**
- Roles assigned during user creation
- Staff users require at least one role
- Multiple roles per user allowed

**Audit Logs (Chapter 13):**
- Permission changes logged
- Role assignments tracked
- Access attempts recorded

**All Other Modules:**
- Permissions control feature visibility
- Actions blocked without proper permissions
- UI adapts to user's effective permissions

---

**Related Chapters:**
- [Chapter 5: Users](#) - Assigning roles to users
- [Chapter 6: Patron Groups](#) - Access control for patrons
- [Chapter 13: Audit Logs](#) - Tracking permission changes

---

**Last Updated:** November 4, 2025
