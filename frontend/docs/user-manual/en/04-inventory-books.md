# Chapter 4: Inventory / Books Management

## Overview

The Inventory module is the heart of your library management system, providing complete control over your bibliographic records and physical materials. It implements a three-level hierarchy (Instance → Holding → Item) that follows professional cataloging standards like MARC21, RDA, and AACR2.

**Key Features:**
- Comprehensive bibliographic record management (Instances)
- Holdings information (location, call number)
- Individual item tracking (barcodes, circulation status)
- Advanced search and filtering
- Support for multiple cataloging standards
- Flexible metadata with custom fields
- Multi-language and multi-format support

---

## Understanding the Three-Level Hierarchy

The inventory system uses a professional library standard with three interconnected levels:

### Level 1: Instance (Bibliographic Record)
**What it is:** The intellectual or conceptual entity - the "idea" of the book

**Contains:**
- Title, subtitle, alternate titles
- Author(s) / Contributors
- Edition information
- Publisher and publication details
- Subjects and classifications
- Languages
- ISBN, ISSN, and other identifiers
- Physical description
- Notes and summary

**Example:** "To Kill a Mockingbird by Harper Lee (First Edition, 1960)"

### Level 2: Holding
**What it is:** The library's ownership statement - where and how many copies

**Contains:**
- Location (which library/branch)
- Call number (how it's organized on shelf)
- Copy notes
- Acquisition information
- Local notes

**Example:** "Main Library, Fiction Section, Call# FIC/LEE, 3 copies"

### Level 3: Item
**What it is:** The specific physical or electronic copy

**Contains:**
- Barcode / Item ID
- Current status (Available, Checked Out, In Transit, etc.)
- Due date if on loan
- Condition notes
- Volume/part information
- Item-specific notes

**Example:** "Barcode 10001234567, Status: Checked Out, Due: Nov 15, 2025"

---

## Accessing the Inventory Module

**Navigation:**
1. Log in to the system
2. Click **"Inventory"** or **"Catalog"** in the main navigation menu
3. The Inventory page will load, showing a list of all instances

![Inventory Main Page](../screenshots/04-inventory-main.png)

**Figure 4.1: Inventory Module Main Interface**

**Page Layout:**
- **Header** - Title and "New Instance" button
- **Search Bar** - Quick search across all fields
- **Filter Toggle** - Show/hide advanced filters
- **Results Table** - List of bibliographic records
- **Pagination** - Navigate through multiple pages of results

---

## Searching the Inventory

### Basic Search

**Step 1: Enter Search Term**
- Click in the search box at the top of the page
- Type your search query (title, author, ISBN, subject, etc.)
- Press **Enter** or click the **Search** button

**Step 2: Review Results**
- Results appear in a table format
- Each row shows: Title, Contributors, Edition, Type, and Actions
- Subtitles appear below main titles in smaller text
- Hover over rows to highlight them

**Search Tips:**
- Search is performed across all fields (title, author, ISBN, subjects)
- Partial words work (e.g., "Shake" finds "Shakespeare")
- Search is case-insensitive
- Special characters are automatically sanitized for security

### Advanced Filtering

**Accessing Filters:**
- Click the **Filters** button (with filter icon) next to the search button
- Filter panel expands below the search bar
- Currently shows placeholder for advanced filters

**Note:** Advanced filters (by type, language, year, etc.) are planned for future releases. For now, use the Search feature in Chapter 3 for advanced filtering options.

---

## Viewing Instance Details

### Opening an Instance Record

**Method 1: View Icon**
```
1. Locate the instance in the table
2. Click the eye icon (👁) in the Actions column
3. Instance details modal opens
```

**Method 2: Click on Title**
```
1. Click directly on the title of the instance
2. Details view opens
```

### Instance Detail View

![Inventory Instances View](../screenshots/04-inventory-instances.png)

**Figure 4.2: Instances List with Search and Filter Options**

The detail view shows comprehensive information organized in sections:

**Basic Information:**
- Full title and subtitle
- All authors/contributors with roles
- Edition statement
- Publication information (publisher, place, date)
- Instance type (Text, Video, Audio, Image, etc.)

**Identifiers:**
- ISBN (International Standard Book Number)
- ISSN (for serials)
- LCCN (Library of Congress Control Number)
- Other identifiers

**Classification & Access:**
- Subject headings
- Genre/form terms
- Languages
- Classification numbers (Dewey, LC, etc.)

**Physical Description:**
- Pages/duration
- Dimensions
- Accompanying materials
- Illustrations notes

**Holdings Information:**
- Number of holdings
- Locations
- Call numbers
- Total items

**Item Details:**
- Individual copies
- Barcode numbers
- Current status
- Availability

---

## Creating a New Instance

### Step-by-Step Guide

**Step 1: Open Create Form**
```
1. Click the "New Instance" button (top right, with + icon)
2. Create Instance modal opens
3. Form appears with empty fields
```

![Add Instance Form](../screenshots/04-inventory-add-instance.png)

**Figure 4.3: Create New Instance Form**

**Step 2: Enter Required Information**

**Essential Fields (Required):**
- **Title** - Full title of the work
  - Example: "Introduction to Library Science"
- **Instance Type** - Select from dropdown
  - Options: Text, Video, Audio, Image, Multimedia, Object, etc.
  - Default: Text (for books)

**Step 3: Add Optional Information**

**Bibliographic Details:**
- **Subtitle** - Descriptive subtitle if applicable
- **Edition** - Edition statement (e.g., "3rd revised edition")
- **Publication** - Publisher information
  - Click "Add Publication" for additional publishers
  - Enter: Publisher name, Place, Year
  - Example: "Oxford University Press, New York, 2023"

**Contributors (Authors):**
```
1. Click "Add Contributor" button
2. Enter name (Last, First format recommended)
3. Select contributor type:
   - Author
   - Editor
   - Translator
   - Illustrator
   - Other
4. Check "Primary" for main author(s)
5. Repeat for additional contributors
```

**Identifiers:**
```
1. Click "Add Identifier"
2. Select identifier type (ISBN, ISSN, LCCN, etc.)
3. Enter the identifier number
4. Example: Type: ISBN, Value: 978-0-19-123456-7
5. Add multiple identifiers as needed
```

**Subjects:**
```
1. Enter subject heading
2. Press Enter or click "Add"
3. Add multiple subjects for comprehensive indexing
4. Use controlled vocabulary (LCSH, MeSH) when possible
```

**Languages:**
```
1. Select language(s) from dropdown
2. Use ISO 639-2 three-letter codes (eng, ara, fre, spa, etc.)
3. Multiple languages can be selected for bilingual works
```

**Tags:**
```
1. Enter custom tags for local organization
2. Separate with commas or press Enter
3. Examples: "Reference", "Course Reserve", "Staff Pick"
```

**Step 4: Save the Instance**
```
1. Review all entered information
2. Click "Create" or "Save" button
3. Modal closes
4. New instance appears in the list
5. Success message confirms creation
```

---

## Editing an Instance

### How to Edit

**Step 1: Locate the Instance**
- Use search to find the specific instance
- Or browse through the list/pagination

**Step 2: Open Edit Mode**
```
1. Click the edit icon (✏️) in the Actions column
2. Edit Instance modal opens
3. All current data is pre-filled in the form
```

**Step 3: Make Changes**
- Modify any field as needed
- Add or remove contributors, identifiers, subjects
- Update publication information
- Change edition or format details

**Step 4: Save Changes**
```
1. Review all modifications
2. Click "Update" or "Save Changes" button
3. Modal closes
4. Updated instance appears in list
5. Changes are immediately reflected
```

### Best Practices for Editing

**1. Verify Before Changing Core Fields**
- Be cautious with title and author changes
- These fields are used in circulation records
- Major changes may affect holds and requests

**2. Document Significant Changes**
- Use the Notes field to record major edits
- Include date and reason for change
- Helps with audit trail

**3. Check for Duplicate Records**
- Before editing, ensure you're updating the correct record
- Search for similar titles to avoid duplicates

---

## Deleting an Instance

### Deletion Process

**Step 1: Select Instance to Delete**
- Locate the unwanted instance in the list

**Step 2: Initiate Deletion**
```
1. Click the trash icon (🗑️) in the Actions column
2. Confirmation dialog appears
3. System shows warning message
```

**Step 3: Confirm Deletion**
```
1. Read the warning carefully
2. Click "Confirm" or "Yes, Delete" to proceed
3. Or click "Cancel" to abort
4. If confirmed, instance is permanently removed
5. List refreshes to show updated inventory
```

### Deletion Restrictions

**Cannot Delete If:**
- Instance has active holdings
- Items are currently checked out
- Pending holds/requests exist
- Historical circulation records reference it

**What Happens:**
- System displays error message
- Deletion is blocked
- Must resolve dependencies first

**To Delete Successfully:**
```
1. Remove all holdings first
2. Ensure no items are linked
3. Cancel any pending requests
4. Then attempt deletion again
```

---

## Working with Holdings

### Understanding Holdings

**Purpose:** Holdings link instances to physical locations in your library system.

**When to Create Holdings:**
- You acquire a new copy of an existing title
- You want to track the same title in multiple locations
- You need different call numbers for different copies

### Creating a Holding

**From Instance Detail View:**
```
1. Open the instance detail (view icon)
2. Scroll to "Holdings" section
3. Click "Add Holding" button
4. Enter:
   - Location (select from dropdown)
   - Call Number (e.g., 823.914 LEE)
   - Copy number (if multiple)
   - Notes (optional)
5. Save the holding
```

**Holding Fields:**
- **Location** - Physical or virtual location
  - Examples: Main Library, Branch 2, Reference Section
- **Call Number** - Shelf location code
  - Use your classification system (Dewey, LC, local)
- **Copy Statement** - Copy identification
  - Example: "c.1" for copy 1
- **Notes** - Special instructions or information

---

## Working with Items

### Understanding Items

**Purpose:** Items represent individual physical or electronic copies that can be circulated.

**Each Item Has:**
- Unique barcode
- Current status
- Due date (if on loan)
- Circulation history
- Condition notes

### Creating an Item

**From Holding:**
```
1. Navigate to Instance → Holding
2. In Holdings section, find the holding
3. Click "Add Item" or "New Item"
4. Enter:
   - Barcode (required) - unique identifier
   - Status - Available, In Process, etc.
   - Material Type - Book, DVD, etc.
   - Note - condition, restrictions
5. Save the item
```

**Item Status Values:**
- **Available** - Ready to be checked out
- **Checked Out** - Currently on loan
- **In Transit** - Moving between locations
- **On Hold** - Reserved for patron
- **In Process** - Being cataloged
- **Missing** - Cannot be located
- **Damaged** - Needs repair
- **Withdrawn** - Removed from collection

### Item Barcodes

**Barcode Best Practices:**
```
- Use consistent format (e.g., 10 digits)
- Avoid special characters
- Ensure uniqueness across entire system
- Document your barcode scheme
- Examples:
  - 1000123456
  - BK-2025-00001
  - MAIN-FIC-12345
```

---

## Pagination and Navigation

### Understanding Pagination

**Default Display:** 20 instances per page

**Pagination Controls:**
- **Previous** button - Go back one page
- **Page numbers** - Click to jump to specific page
- **Next** button - Advance one page
- **Current page** - Highlighted in blue
- **Results counter** - Shows "Showing 1-20 of 150 results"

### Efficient Navigation Tips

**1. Use Search to Narrow Results**
- Fewer results = easier to find what you need
- No need to paginate through hundreds of records

**2. Bookmark Frequent Pages**
- Create browser bookmarks for commonly-viewed sections
- URLs maintain search and page parameters

**3. Use Jump-to-Page**
- Click specific page numbers instead of repeatedly clicking Next
- Especially useful for large catalogs

---

## Instance Types Explained

### Available Instance Types

**Text:**
- Books
- Pamphlets
- Printed materials
- Default type for most materials

**Serials:**
- Journals
- Magazines
- Newspapers
- Ongoing publications

**Video:**
- DVDs
- Blu-rays
- Video files
- Streaming content

**Audio:**
- CDs
- Cassettes
- Audio files
- Music and spoken word

**Image:**
- Photographs
- Posters
- Artwork
- Visual materials

**Multimedia:**
- Mixed media kits
- Interactive content
- Materials with multiple formats

**Object:**
- Realia
- Physical specimens
- 3D objects
- Non-traditional materials

**Software:**
- Computer programs
- Applications
- Digital tools

**Maps:**
- Cartographic materials
- Atlases
- Geographic representations

**Manuscript:**
- Handwritten materials
- Archives
- Unique items

---

## Common Workflows

### Scenario 1: Adding a New Book

```
Task: Add "The Great Gatsby" by F. Scott Fitzgerald to collection

Steps:
1. Click "New Instance"
2. Enter:
   - Title: The Great Gatsby
   - Instance Type: Text
   - Contributor: Fitzgerald, F. Scott (Author, Primary)
   - Publisher: Scribner, New York, 1925
   - Edition: First Edition
   - Language: eng (English)
   - Subject: American Literature, 1920s, Jazz Age
   - ISBN: 978-0-7432-7356-5
3. Click "Create"
4. Instance is created
5. Now add Holding:
   - Location: Main Library
   - Call Number: FIC/FIT
6. Save Holding
7. Add Item:
   - Barcode: 1000123456
   - Status: Available
   - Material Type: Book
8. Save Item
9. Book is now in catalog and ready to circulate
```

### Scenario 2: Editing Publication Information

```
Task: Update publisher information for an instance

Steps:
1. Search for the instance by title
2. Click edit icon (✏️)
3. Scroll to Publication section
4. Update existing publication field or add new one
5. Click "Add Publication" for multiple publishers
6. Enter corrected information
7. Remove incorrect publication if needed
8. Click "Update"
9. Changes are saved
```

### Scenario 3: Deleting a Duplicate Record

```
Task: Remove a duplicate instance created by mistake

Steps:
1. Identify the duplicate record
2. Verify it has NO holdings or items
3. If holdings exist, delete them first:
   - View instance details
   - Delete all associated holdings and items
4. Return to inventory list
5. Click delete icon (🗑️) for the instance
6. Confirm deletion in dialog
7. Duplicate is removed
8. Verify the correct record remains
```

---

## Troubleshooting

### Cannot Create Instance

**Problem:** "Create" button is disabled or doesn't work

**Solutions:**
- Ensure Title field is filled (required)
- Select an Instance Type (required)
- Check for error messages in red
- Clear browser cache and refresh page
- Check that you have appropriate permissions (cataloging or admin)

### Cannot Delete Instance

**Problem:** Error message when trying to delete

**Solutions:**
- Check if holdings exist - delete holdings first
- Verify no items are linked
- Ensure no pending circulation transactions
- Confirm no holds/requests are active
- May need admin permissions for force delete

### Search Returns No Results

**Problem:** Known items don't appear in search

**Solutions:**
- Check spelling of search terms
- Try partial words instead of full terms
- Remove filters that might be too restrictive
- Clear search and browse all (use pagination)
- Try using the Search module (Chapter 3) for advanced search

### Missing Fields in Form

**Problem:** Expected form fields don't appear

**Solutions:**
- Scroll down - some fields are below the fold
- Check browser zoom level (100% recommended)
- Try different browser (Chrome, Firefox, Edge)
- Clear browser cache and reload
- Report to administrator if persistent

---

## Best Practices

### Cataloging Standards

**1. Use Consistent Format**
- Establish local standards for data entry
- Document your practices
- Train all cataloging staff uniformly

**2. Follow Professional Standards**
- Use AACR2, RDA, or other recognized standards
- Apply MARC21 conventions when applicable
- Use Library of Congress Subject Headings (LCSH)

**3. Be Thorough but Efficient**
- Include essential bibliographic elements
- Don't over-catalog (diminishing returns)
- Focus on fields that help patrons find materials

### Data Quality

**1. Verify Information**
- Check spelling of names and titles
- Verify ISBNs using online databases
- Confirm publication dates

**2. Use Authority Control**
- Maintain consistent name forms
  - "Shakespeare, William" not "W. Shakespeare" or "William Shakespeare"
- Standardize publisher names
- Use controlled vocabularies for subjects

**3. Avoid Duplicates**
- Search thoroughly before creating new instances
- Check alternate titles and ISBNs
- Merge duplicates when found

### Operational Efficiency

**1. Batch Processing**
- Group similar materials together
- Create template records for series
- Use copy cataloging when possible

**2. Prioritize Cataloging**
- High-demand items first
- Course reserves get priority
- New acquisitions within 48 hours

**3. Regular Maintenance**
- Review and correct errors monthly
- Update holdings for withdrawn items
- Archive obsolete records

---

## Integration with Other Modules

**Search (Chapter 3):**
- Instances are indexed in Elasticsearch
- Advanced search uses instance metadata
- Faceted browsing by type, language, subject

**Circulation (Chapter 8):**
- Items are checked out from holdings
- Instance details appear in patron accounts
- Holds/requests link to instance level

**Acquisitions (Chapter 9):**
- Purchase orders create instance records
- Receiving process adds holdings and items
- Invoices link to bibliographic records

**Course Reserves (Chapter 10):**
- Instances can be placed on reserve
- Reserve lists link to holdings/items
- Special circulation rules applied

---

## Keyboard Shortcuts

**Search:**
- **Enter** - Execute search
- **Ctrl+F** - Browser find (in results table)

**Navigation:**
- **Tab** - Move between fields in forms
- **Esc** - Close modal dialogs
- **Shift+Tab** - Move backward between fields

**Actions:**
- **Ctrl+S** - Save form (in some browsers)

---

## Related Chapters

**[Chapter 3: Search](#)** - Advanced search and filtering
**[Chapter 8: Circulation](#)** - Checking out and managing items
**[Chapter 9: Acquisitions](#)** - Ordering and receiving new materials
**[Chapter 10: Courses](#)** - Managing course reserves
**[Chapter 13: Audit Logs](#)** - Tracking inventory changes

---

**Last Updated:** November 4, 2025
