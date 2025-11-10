# Chapter 10: Courses & Reserves

## Overview

The Courses module manages course reserves - materials set aside for specific academic courses with special circulation policies.

## Key Concepts

### Course Reserves
Materials required for a course:
- Required readings
- Recommended texts
- Supplementary materials
- Held at reserve desk or special location
- Shorter loan periods (2 hours, 24 hours)
- Cannot be renewed
- High demand, limited availability

![Courses Main Page](../screenshots/10-courses-main.png)

**Figure 10.1: Courses Module Main Interface**

## Creating a Course

1. Navigate to **Courses** module
2. Click **"Add Course"** button

![Courses List View](../screenshots/10-courses-list.png)

**Figure 10.2: Courses List with Active Courses**

3. Enter course information:
   - **Course Code** (e.g., "CS101")
   - **Course Name** (e.g., "Introduction to Computer Science")
   - **Department** (e.g., "Computer Science")
   - **Instructor Name**
   - **Instructor Email**
   - **Academic Term** (Fall 2024, Spring 2025, etc.)
   - **Start Date**
   - **End Date**
   - **Expected Enrollment**

![Add Course Form](../screenshots/10-courses-add.png)

**Figure 10.3: Create New Course Form**

4. Click **"Save"**

## Adding Materials to Course Reserve

### Method 1: Add Existing Item

1. Open course details
2. Click **"Add Reserve Item"** button
3. Search for item in catalog
4. Select item
5. Set reserve parameters:
   - **Loan Period** (2 hours, 4 hours, 24 hours, 3 days)
   - **Location** (Reserve Desk, Course Reserve Room)
   - **Copyright Status** (Cleared, Pending, Not Required)
   - **Notes** (Specific chapters, pages, etc.)
6. Click **"Add to Reserve"**

### Method 2: Create New Reserve Item

If material not in catalog:
1. Click **"Create New Reserve Item"**
2. Enter bibliographic details
3. Set reserve parameters
4. Create catalog record
5. Link to course

## Managing Course Reserves

### Editing Reserve Settings

1. Open course
2. Find reserve item in list
3. Click **"Edit"**
4. Modify:
   - Loan period
   - Location
   - Status (Active, Inactive)
5. Click **"Save"**

### Removing Items from Reserve

1. Open course
2. Find item in reserve list
3. Click **"Remove from Reserve"**
4. Confirm removal
5. Item returns to regular circulation

### Course Status

- **Active**: Currently in session
- **Completed**: Term ended
- **Archived**: Historical record

## Circulation of Reserve Materials

### Checking Out Reserve Items

1. Patron requests reserve item at desk
2. Scan patron barcode
3. Scan reserve item barcode
4. System applies special reserve policy:
   - Short loan period
   - Cannot be renewed
   - High fines for overdue
5. Inform patron of due date/time
6. Monitor return closely

### Reserve Circulation Policies

**Typical Loan Periods:**
- **2-Hour Reserve**: Use in library only, 2-hour limit
- **4-Hour Reserve**: Can leave library, 4 hours
- **Overnight Reserve**: Check out 2 hours before closing, due at opening
- **3-Day Reserve**: Weekend use, due Monday

**Fine Rates (Higher than regular):**
- 2-Hour Reserve: $1.00 per hour
- 4-Hour Reserve: $0.50 per hour
- Overnight: $5.00 per day
- 3-Day: $2.00 per day

## Copyright Compliance

### Copyright Considerations

When placing materials on reserve:
- **Fair Use**: Educational use, limited time, limited copies
- **Owned Materials**: Library-owned books can be placed on reserve
- **Course Packs**: Require copyright clearance
- **Journal Articles**: Check publisher policy
- **Electronic Reserves**: Special licensing may be required

### Copyright Status Tracking

- **Cleared**: Permission obtained or fair use determined
- **Pending**: Awaiting copyright review
- **Not Required**: Owned material or public domain

## Reports and Management

### Available Reports

**Course Reports:**
- Active courses by term
- Reserve items by course
- Instructor contact list

**Usage Reports:**
- Reserve circulation statistics
- Most-used reserve items
- Usage by course
- Peak usage times

**Copyright Reports:**
- Items pending copyright clearance
- Copyright status summary

## Best Practices

### For Instructors

1. **Submit requests early** - At least 2 weeks before term starts
2. **Provide complete citations** - Include all bibliographic info
3. **Specify loan period** - Based on how students will use material
4. **Limit items** - Don't overwhelm students with too many reserves
5. **Update regularly** - Remove items no longer needed

### For Library Staff

1. **Process requests promptly** - Don't delay student access
2. **Check copyright** - Ensure compliance before placing on reserve
3. **Label clearly** - Mark as "RESERVE - DO NOT SHELVE"
4. **Monitor closely** - Reserves are high-use, track carefully
5. **Follow up on overdues** - Short loan periods mean quick action needed
6. **Communicate with instructors** - Notify of issues promptly

### Reserve Collection Management

1. **Physical location** - Dedicated reserve area or desk
2. **Security** - High-value or high-demand items need monitoring
3. **Multiple copies** - Purchase additional copies for high-demand items
4. **Electronic alternatives** - Consider e-reserves to increase access
5. **End-of-term** - Remove reserves promptly when course ends

## Electronic Reserves

### E-Reserves Benefits

- **24/7 access** - Available anytime online
- **Unlimited copies** - No waiting for physical item
- **No overdue fines** - Digital access ends automatically
- **Remote access** - Students access from anywhere
- **Searchable** - PDF text search capability

### Adding E-Reserves

1. Obtain digital copy (scan or licensed content)
2. Check copyright/licensing
3. Upload to learning management system (LMS) or e-reserve system
4. Link from course record in FOLIO
5. Set access dates (auto-expire after term)

## Workflow Example

### Complete Reserve Process

1. **Request Submitted** (Week 1 before term)
   - Instructor submits reserve list
   - Library reviews requests

2. **Copyright Review** (Week 1)
   - Check fair use
   - Obtain permissions if needed
   - Document clearance

3. **Materials Acquisition** (Week 2-3)
   - Pull items from collection
   - Purchase additional copies if needed
   - Process new materials quickly

4. **Setup Reserve** (Week before term)
   - Create course record in system
   - Add items to reserve
   - Set loan policies
   - Label physical items
   - Create e-reserves

5. **Term Begins**
   - Monitor circulation
   - Address issues promptly
   - Track usage statistics

6. **Term Ends**
   - Remove items from reserve
   - Return to regular circulation
   - Generate usage reports
   - Archive course record

## Troubleshooting

### Problem: Item on reserve but not showing in system
**Solution:**
- Verify course is Active
- Check item status is "On Reserve"
- Ensure item location is set correctly

### Problem: Reserve circulation policy not applying
**Solution:**
- Check course dates are current
- Verify item is linked to active course
- Ensure reserve policy is configured

### Problem: Instructor wants to add item last minute
**Solution:**
- Prioritize request
- Fast-track copyright review
- Use electronic reserve if possible
- Communicate realistic timeline

### Problem: Multiple instructors want same item on reserve
**Solution:**
- Purchase additional copies
- Coordinate loan periods (one gets 2-hour, another overnight)
- Create electronic copy (if copyright allows)
- Negotiate with instructors

---

**Related Chapters:**
- Chapter 4: Books & Inventory
- Chapter 8: Circulation
- Chapter 10: Fees & Fines

**Last Updated:** ${new Date().toLocaleDateString()}
