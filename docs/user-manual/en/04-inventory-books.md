# 4. Books and Inventory Management

## Overview
The Inventory module is the heart of the library system, managing all physical and digital materials. It uses a three-level hierarchy: **Instances → Holdings → Items**.

## Understanding the Three-Level Hierarchy

### Level 1: Instance (Bibliographic Record)
- **What it is:** The intellectual content (the "work" or "title")
- **Example:** "To Kill a Mockingbird" by Harper Lee
- **Contains:** Title, author, ISBN, subject, description
- **Think of it as:** The book itself as an idea

### Level 2: Holding
- **What it is:** A specific edition owned by the library
- **Example:** 2006 HarperCollins paperback edition
- **Contains:** Publisher, edition, location, call number
- **Think of it as:** A specific version on your shelf

### Level 3: Item
- **What it is:** Individual physical copy
- **Example:** Copy #1 with barcode 30001234567
- **Contains:** Barcode, status, due date, condition
- **Think of it as:** The actual book you can touch

###Example Structure
```
Instance: "Clean Code" by Robert C. Martin
  ├── Holding 1: 2008 1st Edition (Main Library)
  │   ├── Item 1: Barcode 001 (Available)
  │   ├── Item 2: Barcode 002 (Checked Out)
  │   └── Item 3: Barcode 003 (Available)
  └── Holding 2: 2020 2nd Edition (Branch Library)
      ├── Item 1: Barcode 101 (Available)
      └── Item 2: Barcode 102 (On Hold)
```

## Accessing Inventory

### Method 1: From Dashboard
1. Click **📦 Inventory** in sidebar
2. Select submenu:
   - **Instances:** View all bibliographic records
   - **Holdings:** View all holdings
   - **Items:** View all physical items

### Method 2: Quick Access
1. Click **📚 Books** in sidebar
2. Shows instances only (quick view)

## Managing Instances

### Viewing Instances

#### Instance List View
The main inventory page shows:
- **Total Count:** Number of instances
- **Search Bar:** Find specific instances
- **Filters:** Filter by subject, language, format
- **Sort Options:** By title, author, date
- **Table Columns:**
  - Title
  - Author
  - ISBN
  - Subject
  - Language
  - Holdings count
  - Items count
  - Actions

### Creating a New Instance

#### Step 1: Click "Add New Instance"
Location: Top right of Inventory page

#### Step 2: Fill Basic Information

##### Required Fields
**Title*** (Required)
- **Field:** Text input
- **Example:** "Clean Code: A Handbook of Agile Software Craftsmanship"
- **Validation:** Cannot be empty

**Author** (Required)
- **Field:** Text input with autocomplete
- **Example:** "Robert C. Martin"
- **Format:** Last name, First name
- **Multiple Authors:** Click "Add Author" to add more

##### ISBN/Identifiers
**ISBN-13**
- **Field:** Text input
- **Example:** 978-0-13-468599-1
- **Format:** With or without hyphens
- **Validation:** Must be valid ISBN

**ISBN-10**
- **Field:** Text input
- **Example:** 0-13-468599-2

**Other Identifiers**
- **LCCN:** Library of Congress Control Number
- **OCLC:** OCLC Number
- **DOI:** Digital Object Identifier

##### Publication Information
**Publisher**
- **Field:** Text input with autocomplete
- **Example:** "Prentice Hall"

**Publication Year**
- **Field:** Number input
- **Example:** 2008
- **Validation:** 1000-2100

**Edition**
- **Field:** Text input
- **Example:** "1st Edition" or "Second Edition, Revised"

**Language**
- **Field:** Dropdown
- **Options:** English, Arabic, French, Spanish, etc.
- **Default:** English

##### Physical Description
**Format**
- **Field:** Dropdown
- **Options:**
  - Book (Printed)
  - E-Book
  - Audiobook
  - DVD
  - CD-ROM
  - Journal
  - Magazine
  - Other

**Pages**
- **Field:** Number input
- **Example:** 464

**Physical Dimensions**
- **Width:** in cm
- **Height:** in cm
- **Depth:** in cm

##### Subject and Classification
**Subject Headings**
- **Field:** Tags input
- **Example:** "Software Engineering", "Computer Science", "Programming"
- **Action:** Type and press Enter to add
- **Multiple:** Can add many subjects

**Call Number**
- **Field:** Text input
- **Example:** "QA76.76.D47 M37 2008"
- **System:** Dewey Decimal or Library of Congress

**Dewey Decimal Number**
- **Field:** Text input
- **Example:** "005.1"

##### Description and Notes
**Summary/Description**
- **Field:** Textarea
- **Length:** Up to 2000 characters
- **Example:** "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees..."

**Table of Contents**
- **Field:** Textarea
- **Format:** One chapter per line

**Notes**
- **Field:** Textarea
- **Use:** Internal notes, preservation notes

##### Contributors
**Additional Contributors**
- **Type:** Editor, Translator, Illustrator, etc.
- **Name:** Full name
- **Action:** Click "Add Contributor" for each

##### Cover Image
**Book Cover**
- **Field:** File upload
- **Formats:** JPG, PNG, GIF
- **Max Size:** 5 MB
- **Dimensions:** Recommended 300x450 pixels

**How to Upload:**
1. Click "Upload Cover Image"
2. Select file from computer
3. Preview appears
4. Click "Save"

#### Step 3: Save the Instance
**Actions:**
- **Save:** Create instance and stay on page
- **Save & Close:** Create and return to list
- **Save & Add Holding:** Create instance and immediately add holding
- **Cancel:** Discard changes

### Editing an Instance

#### Method 1: From List
1. Find instance in list
2. Click **Edit** icon (pencil)
3. Modify fields
4. Click "Save"

#### Method 2: From Detail View
1. Click on instance title
2. Detail page opens
3. Click "Edit" button (top right)
4. Modify fields
5. Click "Save"

### Deleting an Instance

⚠️ **Warning:** Deleting an instance also deletes all holdings and items!

**Steps:**
1. Click on instance
2. Click "Delete" button (red)
3. Confirmation dialog appears
4. Type instance title to confirm
5. Click "Delete Permanently"

**Cannot Delete If:**
- Instance has active loans
- Instance has pending requests
- Instance has associated course reserves

## Managing Holdings

### Viewing Holdings

#### From Instance
1. Click on any instance
2. Scroll to "Holdings" section
3. View all holdings for this instance

#### Direct Holdings List
1. Click **Inventory → Holdings**
2. See all holdings across all instances

### Creating a New Holding

#### Step 1: Select Instance
1. Navigate to instance detail page
2. Click "Add New Holding"

#### Step 2: Fill Holding Information

##### Location Information
**Library Location*** (Required)
- **Field:** Dropdown
- **Options:**
  - Main Library
  - Branch Library A
  - Branch Library B
  - Special Collections
  - Digital Collection

**Shelving Location**
- **Field:** Dropdown
- **Examples:**
  - General Stacks
  - Reference
  - Reserve
  - Rare Books
  - Children's Section

**Call Number*** (Required)
- **Field:** Text input
- **Example:** "QA76.76.D47 M37 2008"
- **Format:** Library of Congress or Dewey Decimal

**Call Number Prefix**
- **Field:** Text input
- **Example:** "REF" for reference books

**Call Number Suffix**
- **Field:** Text input
- **Example:** "c.2" for copy 2

##### Acquisition Information
**Acquisition Method**
- **Field:** Dropdown
- **Options:**
  - Purchase
  - Gift
  - Exchange
  - Deposit
  - Unknown

**Acquisition Date**
- **Field:** Date picker
- **Format:** YYYY-MM-DD

**Purchase Order Number**
- **Field:** Text input
- **Links to:** Acquisitions module

**Price Paid**
- **Field:** Number input (currency)
- **Example:** 45.00

**Currency**
- **Field:** Dropdown
- **Options:** USD, EUR, GBP, SAR, etc.

##### Holdings Notes
**Public Notes**
- **Field:** Textarea
- **Visibility:** Visible to patrons in OPAC
- **Example:** "Latest edition available"

**Staff Notes**
- **Field:** Textarea
- **Visibility:** Staff only
- **Example:** "Handle with care - signed copy"

**Reproduction Note**
- **Example:** "Photocopying permitted"

#### Step 3: Save the Holding
**Actions:**
- **Save & Add Item:** Create holding and add first item
- **Save & Close:** Create and return
- **Cancel:** Discard

### Editing a Holding
1. Navigate to instance
2. Find holding in holdings list
3. Click "Edit" icon
4. Modify fields
5. Click "Save"

### Deleting a Holding

⚠️ **Warning:** Deleting a holding also deletes all items under it!

**Steps:**
1. Click "Delete" on holding
2. Confirm deletion
3. Cannot delete if items are checked out

## Managing Items

### Viewing Items

#### From Holding
1. Navigate to instance
2. Find holding
3. Expand holding
4. View all items

#### Direct Items List
1. Click **Inventory → Items**
2. See all items across library

### Creating a New Item

#### Step 1: Select Holding
1. Navigate to holding
2. Click "Add New Item"

#### Step 2: Fill Item Information

##### Basic Item Information
**Barcode*** (Required)
- **Field:** Text input
- **Example:** 30001234567890
- **Format:** Numbers only, 14 digits recommended
- **Validation:** Must be unique
- **Tip:** Use barcode scanner

**Copy Number**
- **Field:** Number
- **Example:** 1, 2, 3
- **Auto:** Increments automatically

**Volume Number**
- **Field:** Text
- **Example:** "Vol. 1" or "Volume 2"
- **Use:** For multi-volume works

**Chronology**
- **Field:** Text
- **Example:** "2023" or "Spring 2023"
- **Use:** For periodicals

##### Item Status
**Status*** (Required)
- **Field:** Dropdown
- **Options:**
  - Available
  - Checked Out
  - On Hold
  - In Transit
  - Missing
  - Lost
  - Damaged
  - On Order
  - In Processing
  - Withdrawn

**Material Type**
- **Field:** Dropdown
- **Options:**
  - Book
  - DVD
  - CD
  - E-Resource
  - Journal
  - Thesis
  - Map
  - Microfilm

**Loan Type**
- **Field:** Dropdown
- **Options:**
  - Regular (2 weeks)
  - Short Loan (3 days)
  - Semester Loan
  - Reference (Non-circulating)
  - Overnight

##### Physical Condition
**Condition**
- **Field:** Dropdown
- **Options:**
  - Excellent
  - Good
  - Fair
  - Poor
  - Damaged

**Condition Notes**
- **Field:** Textarea
- **Example:** "Cover worn, pages intact"

##### Item Notes
**Public Note**
- **Visible:** To patrons
- **Example:** "Includes CD-ROM"

**Staff Note**
- **Visible:** Staff only
- **Example:** "Check CD-ROM before checkout"

**Circulation Note**
- **Example:** "Must be checked out at desk"

##### Statistical Information
**Date Acquired**
- **Field:** Date picker
- **Format:** YYYY-MM-DD

**Last Inventory Date**
- **Field:** Date picker
- **Auto:** Updates during inventory scans

**Number of Pieces**
- **Field:** Number
- **Example:** 2 (for book + CD set)

#### Step 3: Save the Item
**Actions:**
- **Save & Add Another:** Save and create next item
- **Save & Close:** Save and return
- **Cancel:** Discard

### Editing an Item
1. Find item in list
2. Click "Edit" icon
3. Modify fields
4. Click "Save"

### Item Actions

#### Mark as Missing
1. Click item
2. Click "Mark as Missing"
3. Status changes to "Missing"
4. Patron account is charged

#### Mark as Lost
1. Click item
2. Click "Mark as Lost"
3. Choose reason:
   - Lost by patron
   - Lost by library
   - Long overdue
4. Status changes to "Lost"

#### Mark as Damaged
1. Click item
2. Click "Mark as Damaged"
3. Add damage notes
4. Status changes to "Damaged"
5. Item removed from circulation

#### Withdraw Item
1. Click item
2. Click "Withdraw"
3. Choose reason:
   - Worn out
   - Outdated
   - Lost
   - Duplicate
4. Status changes to "Withdrawn"
5. Item permanently removed

### Barcode Management

#### Printing Barcodes
1. Select items
2. Click "Print Barcodes"
3. Choose template:
   - Spine labels (vertical)
   - Barcode labels (horizontal)
   - Pocket labels
4. Preview
5. Print

#### Scanning Barcodes
**Using Barcode Scanner:**
1. Click barcode field
2. Scan barcode with scanner
3. Barcode automatically enters
4. Press Enter or Tab

**Manual Entry:**
1. Click barcode field
2. Type barcode number
3. Press Enter

#### Barcode Lookup
1. Click "Find by Barcode"
2. Scan or type barcode
3. Item details display

## Bulk Operations

### Bulk Import

#### Importing from MARC File
1. Click "Import" button
2. Select "MARC Import"
3. Choose file (.mrc, .marc, .dat)
4. Map fields
5. Preview records
6. Click "Import"
7. View import report

#### Importing from CSV/Excel
1. Click "Import" button
2. Select "CSV/Excel Import"
3. Download template
4. Fill template with your data
5. Upload completed file
6. Map columns
7. Validate data
8. Click "Import"
9. Review results

### Bulk Edit

#### Editing Multiple Items
1. Go to Items list
2. Select items (checkboxes)
3. Click "Bulk Edit"
4. Choose field to edit:
   - Status
   - Loan type
   - Location
   - Material type
5. Enter new value
6. Click "Apply to Selected"

### Bulk Delete

⚠️ **Warning:** This action cannot be undone!

1. Select items/holdings/instances
2. Click "Bulk Delete"
3. Review selection
4. Type "DELETE" to confirm
5. Click "Delete Permanently"

## Inventory Operations

### Physical Inventory

#### Conducting Shelf Inventory
1. Click "Start Inventory"
2. Choose location
3. Print shelf list
4. Walk shelves with barcode scanner
5. Scan each item
6. System marks items as "inventoried"
7. Items not scanned marked as "missing"
8. Generate inventory report

#### Inventory Reports
Shows:
- Items scanned
- Items missing
- Items found out of place
- Items never inventoried

### Weeding (Collection Development)

#### Identifying Items for Weeding
**Criteria:**
- Last circulation date > 5 years
- Poor condition
- Outdated content
- Duplicate copies

**Steps:**
1. Click "Reports → Weeding Report"
2. Set criteria
3. Review list
4. Select items to withdraw
5. Click "Withdraw Selected"
6. Items marked as withdrawn

## Advanced Features

### Bound-With Items
**What:** Multiple bibliographic records bound together

**Steps:**
1. Create main instance
2. Create holding
3. Click "Add Bound-With"
4. Search for second instance
5. Link instances
6. One item represents both

### Serial Management
**For:** Journals, magazines, newspapers

**Features:**
- **Subscription management:** Track subscriptions
- **Prediction patterns:** Expected issue dates
- **Check-in:** Receive issues
- **Claims:** Claim missing issues
- **Binding:** Bind issues into volumes

### E-Resources Management

#### Adding E-Books
1. Create instance
2. Set format: "E-Book"
3. Add holding:
   - Location: "Online"
   - No call number needed
4. Add item (optional)
5. Add access URL
6. Set access restrictions

#### Access URLs
**Add URL:**
1. Edit instance
2. Click "Add Electronic Access"
3. Enter URL
4. Choose link text: "Access Online", "Download PDF"
5. Add authentication notes if needed

## Reports

### Inventory Reports

#### Stock Report
Shows:
- Total instances
- Total holdings
- Total items
- By location
- By format
- By status

#### Circulation Statistics
Shows:
- Most borrowed items
- Never borrowed items
- High-demand titles

#### Collection Development
Shows:
- Gaps in collection
- Duplication analysis
- Age of collection
- Weeding candidates

### Exporting Reports
**Formats:**
- PDF: For printing
- Excel: For analysis
- CSV: For import to other systems

## Tips and Best Practices

### Tip 1: Use Consistent Data
- **Call Numbers:** Follow LC or Dewey consistently
- **Author Names:** Use "Last, First" format
- **ISBNs:** Include hyphens or don't, but be consistent

### Tip 2: Add Complete Metadata
More metadata = easier to find:
- Subject headings
- Table of contents
- Summary
- Cover images

### Tip 3: Regular Inventory
- Conduct physical inventory annually
- Spot-check high-use areas quarterly
- Resolve discrepancies promptly

### Tip 4: Monitor Item Condition
- Note damage early
- Repair or withdraw damaged items
- Keep collection presentable

### Tip 5: Use Bulk Operations
- Import large collections via MARC
- Bulk edit for consistency
- Save time on repetitive tasks

## Troubleshooting

### Cannot Add Item
**Problem:** "Barcode already exists"
**Solution:** Barcode must be unique. Check existing item or use different barcode.

### Missing Items
**Problem:** Item shows as available but not on shelf
**Solution:**
1. Check if recently returned (may be on reshelving cart)
2. Check if mis-shelved
3. Mark as missing if not found after 30 days

### Wrong Location
**Problem:** Item in wrong location
**Solution:**
1. Edit item
2. Change location
3. Update call number if needed
4. Re-shelve

### Import Errors
**Problem:** MARC import fails
**Solution:**
1. Check file format (.mrc, .marc)
2. Validate MARC records
3. Check for required fields
4. Review error log

## Next Steps
- **Chapter 5:** Learn about Circulation (Check-out, Check-in, Renewals)
- **Chapter 6:** Explore User Management
