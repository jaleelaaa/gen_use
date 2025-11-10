# Chapter 6: Patron Groups

## Overview

Patron Groups are categories that organize library members based on their affiliation, status, or membership type. They serve as the foundation for circulation policies, determining borrowing privileges, loan periods, renewal rights, and fine structures for different patron populations.

**Key Features:**
- Define distinct patron categories
- Set circulation rules per group
- Configure loan periods and renewal policies
- Manage borrowing limits and holds
- Track member statistics by group
- Support for unlimited custom groups

---

## Understanding Patron Groups

### What Are Patron Groups?

Patron groups segment your user base into meaningful categories, each with its own set of circulation rules and privileges. Instead of configuring rules for individual patrons, you define them once per group.

**Purpose:**
- **Organizational** - Categorize patrons by affiliation
- **Operational** - Apply appropriate circulation rules
- **Statistical** - Track usage by user category
- **Fair Access** - Ensure equitable service levels

### Common Patron Group Examples

**Academic Libraries:**
- Undergraduate Student
- Graduate Student
- Doctoral Candidate
- Faculty
- Staff
- Alumni
- Visiting Scholar
- Community Borrower

**Public Libraries:**
- Adult
- Teen (13-17)
- Child (0-12)
- Senior (65+)
- Non-Resident
- Institutional (schools, businesses)
- Homebound

**Special Libraries:**
- Regular Member
- Associate Member
- Corporate Member
- Guest/Visitor
- Trial Member

---

## Accessing Patron Groups Management

**Navigation:**
1. Log in with administrative permissions
2. Click **"Patron Groups"** in Settings or Admin section
3. Patron Groups page loads with list of all groups

**Required Permissions:**
- `patron_groups.view` - View patron groups
- `patron_groups.create` - Create new groups
- `patron_groups.edit` - Modify existing groups
- `patron_groups.delete` - Remove groups

**Page Layout:**
- **Header** - Title and "New Patron Group" button
- **Statistics Summary** - Total groups and members overview
- **Groups Table** - List of all patron groups
- **Action Buttons** - Edit and delete per group

![Patron Groups Main Page](../screenshots/06-patron-groups-main.png)

**Figure 6.1: Patron Groups Module Main Interface**

---

## Viewing Patron Groups

### Patron Groups Table

The main table displays all defined patron groups with key information:

**Group Name:**
- Primary identifier
- Examples: "Undergraduate Student", "Faculty", "Adult"
- Should be descriptive and clear

**Description:**
- Brief explanation of who belongs to this group
- Examples: "Full-time undergraduate students", "Library faculty and staff"
- Helps staff assign correct group

**Loan Period:**
- Default number of days materials can be borrowed
- Examples: 14 days, 30 days, 90 days, Semester
- Can be overridden by item-specific rules

**Renewals Allowed:**
- Yes/No indicator (checkmark or X icon)
- Green checkmark: Renewals permitted
- Red X: No renewals allowed

**Member Count:**
- Number of active patrons in this group
- Real-time count
- Click to view list of members

**Actions:**
- **Edit** (pencil icon) - Modify group settings
- **Delete** (trash icon) - Remove group (if no members)

![Patron Groups List](../screenshots/06-patron-groups-list.png)

**Figure 6.2: Patron Groups List with Configuration Details**

### System vs. Custom Groups

**System Groups:**
- Pre-defined during installation
- Standard academic/public library categories
- Can be edited but not deleted
- Examples: Faculty, Staff, Undergraduate, Graduate

**Custom Groups:**
- Created by library administrators
- Tailored to institution's needs
- Can be fully edited or deleted
- Examples: "Special Collections Researchers", "Interlibrary Loan"

---

## Creating a New Patron Group

### Step-by-Step Guide

**Step 1: Open Create Form**
```
1. Click "New Patron Group" button (top right, with + icon)
2. Create Patron Group modal opens
3. Form appears with empty fields
```

**Step 2: Enter Basic Information**

**Group Name (Required):**
- Enter a clear, descriptive name
- Use title case for consistency
- Examples:
  - "High School Student"
  - "Community Member"
  - "Emeritus Faculty"
- Maximum 100 characters
- Must be unique

**Description (Optional but Recommended):**
- Provide details about who belongs to this group
- Include eligibility criteria
- Examples:
  - "Currently enrolled high school students from partner institutions"
  - "Non-affiliated community members with valid ID and local address"
  - "Retired faculty with emeritus status"
- Helps staff assign patrons correctly

**Step 3: Configure Circulation Rules**

**Loan Period (Required):**
- Enter number of days materials can be borrowed
- Common values:
  - **3 days** - Reserve materials, high-demand items
  - **7 days** - Popular books, media
  - **14 days** - Standard books (most common)
  - **21 days** - Extended borrowing
  - **30 days** - Faculty, staff, research materials
  - **60-90 days** - Theses, dissertations, archival materials
  - **Semester (120 days)** - Course-related materials
- Can be integer value (e.g., 14, 30, 90)

**Renewals Allowed (Required):**
- Check or uncheck the checkbox
- **Checked (Yes):** Patrons can renew items
  - Typical for: Faculty, Graduate Students, Staff
  - Allows extending loan if no one else wants it
- **Unchecked (No):** Renewals not permitted
  - Typical for: Reserve materials, High-demand items
  - Forces return for next patron

**Step 4: Advanced Settings (Optional)**

**Additional Configuration** (may appear depending on system version):
- **Maximum Checkouts** - Total items patron can borrow simultaneously
  - Undergrad: 10-15 items
  - Graduate: 20-30 items
  - Faculty: 50-100 items
- **Maximum Holds** - Number of requests/holds allowed
  - Standard: 5-10 holds
  - Power users: 15-20 holds
- **Maximum Renewals** - Times an item can be renewed
  - Typical: 2-3 renewals
  - Unlimited: 99 or leave blank
- **Fine Rate** - Overdue fine per day
  - Student: $0.25/day
  - Faculty: $0.50/day
  - Media: $1.00/day

**Step 5: Save the Group**
```
1. Review all entered information
2. Verify loan period is appropriate
3. Check renewal policy matches intention
4. Click "Create" or "Save" button
5. Modal closes
6. New patron group appears in the list
7. Success notification confirms creation
```

---

## Editing a Patron Group

### How to Edit

**Step 1: Locate the Group**
- Find the patron group in the table
- Review current settings

**Step 2: Open Edit Mode**
```
1. Click the edit icon (✏️) next to the group
2. Edit Patron Group modal opens
3. All current data pre-fills the form
```

**Step 3: Modify Settings**

**Editable Fields:**
- Group name
- Description
- Loan period
- Renewals allowed
- Any advanced settings

**Consider Impact:**
- Changes affect all members immediately
- Existing loans keep original due dates
- New loans use updated rules
- Inform patrons of significant changes

**Step 4: Save Changes**
```
1. Make desired modifications
2. Review changes carefully
3. Click "Update" or "Save Changes"
4. Modal closes
5. Updated group appears in list
6. All members now use new rules
```

### Common Edits

**Extending Loan Periods:**
```
Scenario: Summer break - extend undergraduate loan period from 14 to 30 days

Steps:
1. Edit "Undergraduate Student" group
2. Change Loan Period from "14" to "30"
3. Save changes
4. All new checkouts have 30-day period
5. Notify students of extended borrowing
```

**Disabling Renewals:**
```
Scenario: High-demand period - temporarily disable renewals for all

Steps:
1. Edit each relevant patron group
2. Uncheck "Renewals Allowed"
3. Save changes
4. Patrons must return items on original due date
5. Re-enable after demand period ends
```

---

## Deleting a Patron Group

### Deletion Process

**Step 1: Select Group**
- Identify the patron group to remove
- Verify it's no longer needed

**Step 2: Check for Members**
```
1. Look at "Member Count" column
2. If count is 0, can delete safely
3. If count > 0, must reassign members first
```

**Step 3: Initiate Deletion**
```
1. Click the trash icon (🗑️) next to the group
2. Confirmation dialog appears
3. Warning about implications displays
```

**Step 4: Confirm Deletion**
```
1. Read the warning carefully
2. Confirm no patrons are assigned
3. Click "Confirm" or "Yes, Delete"
4. Or click "Cancel" to abort
5. If confirmed, group is removed
6. List refreshes without that group
```

### Deletion Restrictions

**Cannot Delete If:**
- Group has active members (user count > 0)
- Group is a system default group
- Group is referenced in circulation rules
- Historical data references the group

**What Happens:**
- System displays error message
- Deletion is blocked
- Must resolve dependencies first

**To Delete Successfully:**
```
1. Reassign all members to different groups:
   - Edit each user individually, OR
   - Use bulk update feature (if available)
2. Verify member count is 0
3. Attempt deletion again
4. Group is removed
```

**Alternative to Deletion:**
- Edit group name to "DEPRECATED - [Old Name]"
- Set very restrictive rules (0 day loan, no renewals)
- Prevents accidental assignment
- Preserves historical data

---

## Patron Group Strategies

### Designing Your Group Structure

**Principles for Effective Groups:**

**1. Keep It Simple**
- Don't over-segment your user base
- 5-10 groups typical for most libraries
- More groups = more complexity

**2. Make Distinctions Meaningful**
- Different groups should have genuinely different needs
- Don't create groups that have identical rules

**3. Use Clear, Descriptive Names**
- Staff should instantly know which group to assign
- Avoid abbreviations or jargon
- "Graduate Student" > "Grad" > "GS"

**4. Align with Organizational Structure**
- Match university departments, school grades, etc.
- Easier for staff to assign correctly
- Patrons understand their category

### Sample Group Configurations

**Small College Library:**
```
Groups:
1. Faculty & Staff
   - Loan: 90 days, Renewals: Yes, Limit: 100 items
2. Graduate Student
   - Loan: 30 days, Renewals: Yes, Limit: 30 items
3. Undergraduate Student
   - Loan: 14 days, Renewals: Yes, Limit: 15 items
4. Alumni
   - Loan: 14 days, Renewals: No, Limit: 5 items
5. Community Borrower
   - Loan: 14 days, Renewals: No, Limit: 3 items
```

**Large Public Library:**
```
Groups:
1. Adult (18+)
   - Loan: 21 days, Renewals: Yes, Limit: 50 items
2. Teen (13-17)
   - Loan: 21 days, Renewals: Yes, Limit: 25 items
3. Child (0-12)
   - Loan: 21 days, Renewals: Yes, Limit: 25 items
4. Senior (65+)
   - Loan: 28 days, Renewals: Yes, Limit: 50 items
5. Non-Resident
   - Loan: 14 days, Renewals: No, Limit: 10 items
6. Educator
   - Loan: 60 days, Renewals: Yes, Limit: 100 items
```

**Corporate/Special Library:**
```
Groups:
1. Executive
   - Loan: 60 days, Renewals: Yes, Limit: Unlimited
2. Manager
   - Loan: 30 days, Renewals: Yes, Limit: 50 items
3. Staff
   - Loan: 14 days, Renewals: Yes, Limit: 20 items
4. Contractor
   - Loan: 7 days, Renewals: No, Limit: 5 items
5. Visitor
   - Loan: 3 days, Renewals: No, Limit: 2 items
```

---

## Circulation Rules by Group

### How Patron Groups Control Circulation

When a patron checks out an item, the system looks up their patron group and applies the corresponding rules:

**Standard Workflow:**
```
1. Patron presents item and library card
2. System identifies patron
3. System retrieves patron's group
4. System checks group rules:
   - Are they at checkout limit? (max items)
   - What loan period applies?
   - Are renewals allowed?
   - What fine rate if overdue?
5. If all checks pass, item is checked out
6. Due date calculated based on loan period
7. Patron receives receipt with due date
```

### Rule Priority and Overrides

**Hierarchy of Rules** (from most to least specific):
1. **Item-specific rule** - E.g., "This DVD is 3-day loan regardless"
2. **Location-specific rule** - E.g., "Reserve materials are 2-hour loan"
3. **Material type rule** - E.g., "All media is 7-day loan"
4. **Patron group rule** - E.g., "Faculty get 90-day loans"
5. **System default** - E.g., "14-day standard loan"

**Example:**
```
Patron: Graduate Student (group default: 30 days)
Item: DVD (material type override: 7 days)
Result: 7-day loan period applies (material type overrides group)
```

### Special Cases

**Course Reserves:**
- Typically override all patron group rules
- Very short loan periods (2 hours, 3 days)
- High-demand course materials
- See Chapter 10 for details

**Interlibrary Loan:**
- Borrowed from other libraries
- Due dates set by lending library
- May not allow renewals
- Group rules may not apply

**Reference Materials:**
- Usually non-circulating
- Patron group irrelevant
- May allow short in-library use

---

## Assigning Patrons to Groups

### Individual Assignment

**During User Creation:**
```
1. Create new user (Chapter 5)
2. Select user type: "Patron"
3. "Patron Group" dropdown appears
4. Select appropriate group
5. Save user
```

**Changing Existing Patron's Group:**
```
1. Navigate to Users module (Chapter 5)
2. Search for patron
3. Click edit icon
4. Change "Patron Group" dropdown
5. Save changes
6. New group rules apply immediately
```

### Bulk Assignment

**Scenario: Moving all freshmen to sophomore group**
```
1. Export list of all "Freshman" patron group members
2. Use bulk update tool (if available)
3. Update all to "Sophomore" group
4. Or use database script (consult IT)
5. Verify changes in system
```

---

## Monitoring Group Usage

### Viewing Group Statistics

**From Patron Groups Page:**
- **Member Count** - Shows current membership
- Click count to see list of all members
- Filterable and exportable

**From Reports Module (Chapter 12):**
- Circulation statistics by patron group
- Most active groups
- Overdue rates by group
- Fine collection by group

### Key Metrics to Track

**1. Group Size**
- Monitor growth/decline
- Adjust resources accordingly
- Plan for peak periods (e.g., fall semester)

**2. Circulation Activity**
- Checkouts per group
- Average loans per member
- Identify underutilized groups

**3. Overdue Rates**
- Which groups have highest overdue percentages
- May need education or rule adjustment
- Target interventions

**4. Fine Accumulation**
- Total fines by group
- May indicate loan period mismatch
- Consider extending periods if chronic

---

## Common Scenarios

### Scenario 1: Creating a New Group for Distance Learners

```
Task: Add "Distance Education" group with extended borrowing

Steps:
1. Click "New Patron Group"
2. Enter:
   - Group Name: Distance Education Student
   - Description: Students enrolled in online/distance programs
   - Loan Period: 60 (days)
   - Renewals Allowed: Yes (checked)
3. Click "Create"
4. Assign eligible patrons to new group
5. Communicate new privileges to distance learners
```

### Scenario 2: Adjusting Rules for Budget Constraints

```
Task: Reduce borrowing limits due to budget cuts

Steps:
1. Review current group checkout limits
2. Edit each group:
   - Faculty: 100 → 75 items
   - Graduate: 30 → 20 items
   - Undergraduate: 15 → 10 items
3. Save all changes
4. Notify community of new limits
5. Monitor impact over next month
```

### Scenario 3: Merging Two Similar Groups

```
Task: Combine "Alumni" and "Emeritus" groups (identical rules)

Steps:
1. Decide which group name to keep (e.g., "Alumni")
2. Reassign all "Emeritus" members to "Alumni" group
3. Verify all members transferred (count = 0 for Emeritus)
4. Delete "Emeritus" group
5. Update documentation/policies
```

---

## Troubleshooting

### Cannot Create Group - Name Already Exists

**Problem:** "Group name must be unique" error

**Solutions:**
- Check existing groups for duplicate
- Use different name or add qualifier
- Example: "Faculty" vs. "Adjunct Faculty"

### Cannot Delete Group - Has Members

**Problem:** Delete blocked due to active members

**Solutions:**
- View list of members (click count)
- Reassign each member to different group
- Verify count reaches 0
- Attempt deletion again

### Wrong Loan Period Applied

**Problem:** Patron receives incorrect due date

**Solutions:**
- Verify patron is assigned to correct group
- Check group's loan period setting
- Look for item-specific or material-type overrides
- Review circulation rules configuration
- May need admin/IT assistance

### Group Changes Not Taking Effect

**Problem:** Edited group but rules unchanged

**Solutions:**
- Verify changes were saved (check group list)
- Refresh browser page
- Log out and log back in
- Existing loans keep old due dates (not retroactive)
- New checkouts should use new rules
- Contact system administrator if persistent

---

## Best Practices

### Group Management

**1. Regular Review**
- Review group structure annually
- Are all groups still needed?
- Do loan periods match usage patterns?
- Update based on feedback and data

**2. Documentation**
- Maintain written circulation policy
- Document which patrons belong to which groups
- Include eligibility criteria
- Train staff on assignment rules

**3. Consistent Application**
- All staff assign groups uniformly
- Use group descriptions as guide
- Avoid creating exceptions (use groups instead)
- Audit patron assignments periodically

### Policy Development

**1. Equitable Access**
- Balance privileges with demand
- Don't over-privilege any group
- Ensure all patrons can access needed materials
- Consider disadvantaged populations

**2. Data-Driven Decisions**
- Use circulation statistics to set rules
- If group has high overdue rate, consider longer loan period
- If items in high demand, consider shorter periods
- Adjust based on actual usage, not assumptions

**3. Flexibility**
- Allow overrides for special circumstances
- Grant temporary extended privileges when appropriate
- Use judgment, not just rules
- Document exceptions

### Communication

**1. Inform Patrons**
- Clearly communicate borrowing privileges
- Display on website, at desk, in handbook
- Notify when rules change
- Provide rationale for restrictions

**2. Staff Training**
- Train all staff on group assignments
- Explain rationale for different rules
- Practice scenarios
- Refresh training annually

**3. Feedback Loop**
- Solicit patron feedback on rules
- Survey satisfaction with loan periods
- Adjust based on community needs
- Communicate changes proactively

---

## Integration with Other Modules

**Users (Chapter 5):**
- Patrons must be assigned to a group
- Group selection during user creation
- Group changes in user edit mode

**Circulation (Chapter 8):**
- Patron group controls loan periods
- Determines renewal eligibility
- Affects holds/requests priority

**Fees & Fines (Chapter 11):**
- Group may set fine rate
- Different groups, different penalty structures
- Fine waiver policies may vary by group

**Reports (Chapter 12):**
- Group-based statistical reports
- Circulation analysis by patron category
- Demographic usage patterns

---

## Related Chapters

**[Chapter 5: Users](#)** - Creating and managing patron accounts
**[Chapter 7: Roles & Permissions](#)** - Access control for staff
**[Chapter 8: Circulation](#)** - How patron groups affect borrowing
**[Chapter 11: Fees & Fines](#)** - Fine structures by group
**[Chapter 12: Reports](#)** - Patron group statistics

---

**Last Updated:** November 4, 2025
