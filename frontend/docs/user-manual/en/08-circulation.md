# Chapter 8: Circulation

## Overview

The Circulation module handles checking out and checking in items, managing renewals, processing requests/holds, and tracking overdue items.

![Circulation Main Page](../screenshots/08-circulation-main.png)

**Figure 8.1: Circulation Module Main Interface**

## Main Functions

### Check-Out Items

**Step-by-Step:**

1. Navigate to **Circulation** → **Check-Out**
2. Scan or enter **Patron Barcode/ID**
3. System displays patron information
4. Scan or enter **Item Barcode**
5. System processes checkout:
   - Verifies item is available
   - Checks patron borrowing limits
   - Calculates due date
   - Records transaction
6. Print receipt (optional)
7. Hand item to patron

**Quick Check-Out:**
- From Dashboard, click **"Quick Check-Out"** card
- Faster access for walk-in patrons

### Check-In Items

**Step-by-Step:**

1. Navigate to **Circulation** → **Check-In**
2. Scan or enter **Item Barcode**
3. System processes return:
   - Marks item as available
   - Calculates any overdue fines
   - Checks for holds/requests
   - Updates item status
4. If item has hold:
   - System alerts you
   - Pull item for hold shelf
   - Notify patron
5. Shelve item or process hold

**Batch Check-In:**
- Scan multiple items quickly
- System processes each automatically
- Review summary at end

### Renew Items

**Methods:**

**1. Staff-Initiated Renewal:**
1. Navigate to **Circulation** → **Renewals**
2. Scan patron barcode
3. View list of checked-out items
4. Select items to renew
5. Click **"Renew"** button
6. System extends due dates

**2. Patron Self-Service:**
- Patrons can renew via their account (if permissions allow)
- Limited by patron group settings
- Cannot renew if item has holds

**Renewal Limits:**
- Set by patron group
- Example: Undergraduates can renew 2 times
- After limit, item must be returned

### Manage Requests/Holds

**Placing a Hold:**

1. Search for item
2. Click **"Place Request"** or **"Place Hold"**
3. Scan or enter patron barcode
4. Select pickup location
5. Click **"Submit Request"**
6. System queues request

**Processing Holds:**

1. When item is returned (check-in):
   - System alerts hold exists
   - Print hold slip
   - Place item on hold shelf
2. Notify patron:
   - Email notification (automatic)
   - Phone call (if configured)
3. Set hold expiration (e.g., 7 days to pick up)

**Hold Queue:**
- Multiple patrons can request same item
- System maintains queue (first-come, first-served)
- Next patron notified when item available

### Override Policies

**When to Override:**
- Special circumstances
- Administrative exceptions
- System errors

**How to Override:**
1. During check-out, click **"Override"** button
2. Select override type:
   - Override due date
   - Override borrowing limit
   - Override fine block
3. Enter reason (required for audit)
4. Confirm override

**Permissions Required:**
- `circulation.override` permission
- Typically restricted to supervisors

## Circulation Policies

### Loan Periods
Set by patron group and material type:
- Undergraduate + Book = 14 days
- Faculty + Book = 90 days
- All patrons + DVD = 3 days

### Borrowing Limits
Maximum items per patron group:
- Undergraduate: 10 items
- Graduate: 20 items
- Faculty: 50 items

### Renewal Limits
Number of times item can be renewed:
- Undergraduate: 2 renewals
- Graduate: 3 renewals
- Faculty: Unlimited

### Fine Rates
Per day, per item:
- Undergraduate: $0.25/day
- Graduate: $0.25/day
- Faculty: $0.10/day
- Maximum fine: $10 per item

### Blocks and Restrictions
Patrons cannot check out if:
- Outstanding fines exceed threshold ($10)
- Account is expired
- Items are overdue beyond grace period
- Borrowing limit reached

## Common Scenarios

### Scenario 1: Student Returns Overdue Book

1. Scan item barcode at check-in
2. System calculates fine:
   - 5 days overdue × $0.25 = $1.25
3. System displays fine amount
4. Inform patron of fine
5. Patron can:
   - Pay immediately
   - Add to account (pay later)
6. Process payment or record debt

### Scenario 2: Faculty Member Requests High-Demand Book

1. Search for book in catalog
2. See book is checked out (due in 10 days)
3. Click **"Place Hold"**
4. Scan faculty barcode
5. System queues hold (position #3)
6. When book returned and queue reaches them:
   - System notifies faculty member
   - Pull book to hold shelf
   - Hold expires in 7 days if not picked up

### Scenario 3: Lost Item

1. Patron reports item lost
2. Navigate to patron's account
3. Find item in loan list
4. Click **"Declare Lost"**
5. System:
   - Marks item as lost
   - Charges replacement fee
   - Closes loan
6. Record payment or add to account

### Scenario 4: Item Damage

1. Notice damage during check-in
2. Click **"Report Damage"**
3. Select damage type (minor, major, unusable)
4. Enter description
5. Take photos (if system supports)
6. Assess damage fee:
   - Minor: $5
   - Major: $20
   - Unusable: Full replacement
7. Charge patron

## Reports and Analytics

**Available Reports:**
- Active loans by patron
- Overdue items list
- Circulation statistics (daily, monthly, yearly)
- Popular items (most checked out)
- Hold queue status
- Fine collection summary

**Generating Reports:**
1. Navigate to **Reports** module
2. Select **Circulation** category
3. Choose report type
4. Set date range
5. Click **"Generate"**
6. View or export (CSV, PDF)

## Troubleshooting

### Problem: Barcode not recognized
**Solutions:**
- Clean barcode with soft cloth
- Ensure barcode scanner is working
- Manually type barcode
- Check if barcode is in system

### Problem: Patron blocked from borrowing
**Cause:** Outstanding fines, expired account, or too many items
**Solution:**
- Check patron account status
- Resolve fines
- Update expiration date
- Return some items before borrowing more

### Problem: Item shows as checked out but patron returned it
**Cause:** Item not checked in properly
**Solution:**
- Check in item now
- Waive any incorrect fines
- Verify item status

### Problem: Cannot place hold on available item
**Cause:** Item must be checked out for holds to work
**Solution:** Patron should check out item directly instead

## Best Practices

1. **Always scan barcodes** - More accurate than typing
2. **Check patron ID** - Verify you're checking out to correct patron
3. **Review due dates** - Ensure patron knows when to return
4. **Process returns immediately** - Don't let items pile up
5. **Check for damage** - Inspect items during check-in
6. **Communicate holds promptly** - Notify patrons when holds are ready
7. **Document overrides** - Always enter reason for overrides
8. **Reconcile fines daily** - Ensure payment records are accurate

## Integration with Other Modules

- **Inventory**: Updates item status in real-time
- **Users**: Checks patron account status and limits
- **Fees & Fines**: Automatically calculates and records fines
- **Requests**: Manages hold queue and notifications
- **Reports**: Provides circulation statistics and analytics

---

**Related Chapters:**
- Chapter 4: Books & Inventory
- Chapter 5: User Management
- Chapter 6: Patron Groups
- Chapter 10: Fees & Fines

**Last Updated:** ${new Date().toLocaleDateString()}
