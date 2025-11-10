# Chapter 12: Reports & Analytics

## Overview

The Reports module provides data analytics and insights into library operations, helping make informed decisions.

![Reports Main Page](../screenshots/12-reports-main.png)

**Figure 12.1: Reports Module Main Interface**

## Report Categories

### 1. Circulation Reports
- Active loans by patron group
- Check-out/check-in statistics
- Overdue items list
- Popular items (most circulated)
- Renewal statistics
- Hold/request queue status

### 2. Inventory Reports
- Collection size by location
- New acquisitions
- Items not circulated (weeding candidates)
- Missing/lost items
- Collection by subject/call number
- Material type breakdown

### 3. User Reports
- Active patron count
- New patron registrations
- Patron demographics
- Expired accounts
- Patrons with blocks

### 4. Acquisitions Reports
- Orders by vendor
- Budget utilization
- Encumbrance report
- Expenditure summary
- Invoice aging
- Materials on order

### 5. Financial Reports
- Fee collection summary
- Outstanding fines
- Payment methods used
- Waiver activity
- Revenue by type

### 6. Course Reserve Reports
- Active courses
- Reserve circulation statistics
- Copyright clearance status
- Usage by course

![Available Reports List](../screenshots/12-reports-list.png)

**Figure 12.2: Available Reports by Category**

## Generating Reports

### Basic Steps

![Report Generation Form](../screenshots/12-reports-generate.png)

**Figure 12.3: Report Generation Configuration**

1. Navigate to **Reports** module
2. Select **Report Category**
3. Choose **Report Type**
4. Set **Parameters**:
   - Date range
   - Location
   - Patron group
   - Material type
   - Status filters
5. Click **"Generate Report"**
6. Wait for processing (large reports may take time)
7. View results

### Output Formats

**On-Screen:**
- View in browser
- Sortable columns
- Searchable results

**Export:**
- **CSV**: Excel-compatible, good for data analysis
- **PDF**: Formatted, good for printing/sharing
- **Excel (.xlsx)**: Native Excel format with formatting
- **JSON**: For system integration

## Common Reports

### Daily Circulation Summary

**Purpose:** Track daily activity

**Shows:**
- Items checked out today
- Items checked in today
- New holds placed
- Overdues

**How to Generate:**
1. Go to Reports → Circulation
2. Select "Daily Summary"
3. Date: Today
4. Click "Generate"

**Use Cases:**
- End-of-day reconciliation
- Staff activity monitoring
- Identify busy periods

### Overdue Items List

**Purpose:** Identify items needing follow-up

**Shows:**
- Patron name and contact
- Item title and barcode
- Due date
- Days overdue
- Fine amount

**How to Generate:**
1. Go to Reports → Circulation
2. Select "Overdue Items"
3. Set parameters:
   - Overdue threshold (e.g., >7 days)
   - Patron group (optional)
   - Location (optional)
4. Click "Generate"

**Use Cases:**
- Send overdue notices
- Identify chronic late returners
- Collection loss prevention

### Budget Status Report

**Purpose:** Monitor spending

**Shows:**
- Fund name
- Budget amount
- Encumbered (on order)
- Expended (paid)
- Available balance

**How to Generate:**
1. Go to Reports → Acquisitions
2. Select "Budget Status"
3. Select fiscal year
4. Select funds (or all)
5. Click "Generate"

**Use Cases:**
- End-of-year spending
- Budget planning
- Approval of new orders

### Collection Analysis

**Purpose:** Understand collection composition

**Shows:**
- Items by location
- Items by material type
- Items by subject
- Age of collection
- Circulation rates

**How to Generate:**
1. Go to Reports → Inventory
2. Select "Collection Analysis"
3. Set filters
4. Click "Generate"

**Use Cases:**
- Weeding decisions
- Collection development
- Accreditation reporting

### Patron Activity Report

**Purpose:** Track patron engagement

**Shows:**
- Total patrons by group
- Active patrons (checked out in last X days)
- Checkouts per patron
- Most active patrons

**How to Generate:**
1. Go to Reports → Users
2. Select "Patron Activity"
3. Set date range
4. Select patron groups
5. Click "Generate"

**Use Cases:**
- Usage statistics
- Grant applications
- Strategic planning

## Custom Reports

### Report Builder

For advanced users:

1. Navigate to **Reports** → **Custom Reports**
2. Click **"New Custom Report"**
3. Select **Data Source**:
   - Circulation
   - Inventory
   - Users
   - Acquisitions
   - Fees
4. Choose **Fields** to include
5. Add **Filters**:
   - Field conditions
   - Date ranges
   - Status values
6. Set **Grouping** (optional)
7. Set **Sorting**
8. Click **"Save and Run"**

### Saving Custom Reports

1. After creating report
2. Click **"Save Report"**
3. Enter:
   - Report name
   - Description
   - Category
   - Share with others (yes/no)
4. Click **"Save"**
5. Report available in "My Reports"

### Scheduled Reports

**Purpose:** Automatic report generation

**How to Schedule:**
1. Create or open existing report
2. Click **"Schedule"** button
3. Set schedule:
   - Frequency (Daily, Weekly, Monthly)
   - Day/Time
   - Start date
   - End date (optional)
4. Set delivery:
   - Email recipients
   - Format (PDF, CSV, Excel)
5. Click **"Save Schedule"**

**Use Cases:**
- Weekly overdue reports to staff
- Monthly statistics to administration
- End-of-day summaries

## Report Interpretation

### Understanding Statistics

**Circulation Rate:**
- Formula: (Total Checkouts / Total Items) × 100
- **Example**: 500 checkouts / 1,000 items = 50% circulation rate
- **Good**: >60% (collection is being used)
- **Low**: <30% (may need weeding or promotion)

**Turnover Rate:**
- Formula: Total Checkouts / Collection Size
- **Example**: 2,000 checkouts / 1,000 items = 2.0 turnover
- **Meaning**: Average item checked out 2 times

**Fill Rate:**
- Formula: (Holds Filled / Holds Placed) × 100
- **Example**: 45 fills / 50 holds = 90% fill rate
- **Good**: >80%
- **Low**: <60% (consider multiple copies)

### Key Performance Indicators (KPIs)

**For Libraries:**
1. Items circulated per capita
2. Collection turnover rate
3. Cost per circulation
4. Fill rate for holds
5. Reference transactions per capita

**Benchmarks:**
- Compare to similar libraries
- Track year-over-year trends
- Set improvement goals

## Best Practices

### Report Management

1. **Run regularly** - Establish routine report schedule
2. **Archive historical** - Keep copies for trend analysis
3. **Share appropriately** - Different reports for different stakeholders
4. **Act on data** - Don't just generate, use to improve
5. **Verify accuracy** - Spot-check results against known data

### Data Quality

1. **Clean data** - Fix errors promptly (affect all reports)
2. **Consistent entry** - Train staff on data standards
3. **Regular audits** - Review data quality quarterly
4. **Document issues** - Track known data problems

### Presentation

1. **Executive summaries** - Brief highlights for administration
2. **Visual aids** - Charts and graphs for easy understanding
3. **Context** - Explain what numbers mean
4. **Recommendations** - Suggest actions based on data
5. **Regular format** - Use consistent templates

## Troubleshooting

### Problem: Report takes forever to generate
**Causes:**
- Large date range
- Complex filters
- System load

**Solutions:**
- Narrow date range
- Run during off-peak hours
- Break into smaller reports
- Schedule overnight

### Problem: Report shows zero results
**Causes:**
- Filters too restrictive
- Date range too narrow
- No data in that period

**Solutions:**
- Broaden filters
- Expand date range
- Verify data exists

### Problem: Numbers don't match expectations
**Causes:**
- Data entry errors
- Misunderstanding report logic
- System clock issues

**Solutions:**
- Spot-check against known data
- Review report definition
- Contact support if persistent

---

**Related Chapters:**
- All chapters (reports pull from all modules)
- Chapter 13: Audit Logs

**Last Updated:** ${new Date().toLocaleDateString()}
