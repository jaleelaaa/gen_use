# Chapter 11: Fees & Fines

## Overview

The Fees & Fines module tracks patron debts, processes payments, and manages fee waivers.

![Fees & Fines Main Page](../screenshots/11-fees-main.png)

**Figure 11.1: Fees & Fines Module Main Interface**

## Types of Fees

### 1. Overdue Fines
- Charged per day for late returns
- Rates set by patron group
- Accrue until item returned or maximum reached
- **Example**: $0.25/day up to $10 maximum

### 2. Lost Item Fees
- Charged when item declared lost
- Typically replacement cost + processing fee
- **Example**: Book cost ($45) + Processing ($10) = $55

### 3. Damaged Item Fees
- Based on damage severity
- Minor: $5-10
- Major: $20-50
- Unusable: Full replacement cost

### 4. Late Fees
- Special materials (reserves, equipment)
- Higher rates than regular overdue
- **Example**: Reserve materials $1/hour

### 5. Service Fees
- Library card replacement: $5
- Printing/copying overcharges
- ILL fees
- Special services

## Viewing Patron Fees

### Check Patron Account

1. Navigate to **Users** module
2. Search for patron
3. Click on patron name
4. Scroll to **Fees & Fines** section
5. View list of charges:
   - Fee type
   - Amount
   - Date charged
   - Status (Outstanding, Partial, Paid)
   - Related item (if applicable)

### Fees Dashboard

![Fees List View](../screenshots/11-fees-list.png)

**Figure 11.2: Fees & Fines List with Filtering Options**

1. Navigate to **Fees & Fines** module
2. View summary:
   - Total outstanding fees
   - Fees by type
   - Fees by age (30/60/90 days)
3. Filter by:
   - Patron name
   - Date range
   - Fee type
   - Amount range

## Processing Payments

### Full Payment

1. Open patron account
2. Go to Fees section
3. Select fee(s) to pay
4. Click **"Pay"** button
5. Choose payment method:
   - Cash
   - Check
   - Credit/Debit Card
   - Account Credit
6. Enter amount
7. Click **"Process Payment"**
8. Print receipt (optional)

### Partial Payment

1. Select fee
2. Click **"Partial Payment"**
3. Enter amount paid (less than total)
4. Process payment
5. Remaining balance stays on account

### Multiple Fees

**Pay All:**
1. Select all fees (checkbox)
2. Click **"Pay Selected"**
3. System calculates total
4. Process single payment

**Prioritize:**
- System can auto-apply payment to oldest fees first
- Or patron can choose which fees to pay

## Waiving Fees

### When to Waive

**Valid Reasons:**
- System error
- Library error (item misshelved, thought lost)
- First-time offender policy
- Hardship cases (per library policy)
- Item returned during amnesty period
- Disputed charge resolved in patron's favor

**Invalid Reasons:**
- Patron claims they returned it (without proof)
- Patron forgot
- "It's not fair"

### How to Waive

1. Open fee details
2. Click **"Waive"** button
3. Select waiver reason from dropdown:
   - Staff error
   - System error
   - First offense courtesy
   - Hardship
   - Amnesty program
   - Other (specify)
4. Enter **Notes** (required - explain why)
5. Click **"Confirm Waive"**

**Permissions Required:** `fees.waive` permission

### Waiver Tracking

All waivers are logged:
- Who waived
- When
- Reason
- Amount waived
- Can run reports on waiver activity

## Fee Policies

### Overdue Fine Calculation

**Daily Accrual:**
- Item due: March 1, 2024
- Returned: March 10, 2024
- Days overdue: 9 days
- Rate: $0.25/day
- Fine: 9 × $0.25 = $2.25

**Maximum Fines:**
- Most libraries cap fines at replacement cost
- **Example**: $10 maximum regardless of days overdue
- Prevents $50 book from having $100 in fines

### Grace Periods

**Definition:** Days after due date before fines start

**Example:**
- Due date: March 1
- Grace period: 2 days
- Fines start: March 4
- Return March 3 = No fine
- Return March 5 = Fines for 2 days (March 4-5)

### Lost Item Process

**Timeline:**
1. Item overdue 30 days (library policy)
2. System auto-declares lost
3. Replacement fee charged
4. Overdue fines stop accruing
5. If found later:
   - Return item
   - Waive replacement fee
   - May keep overdue fines (policy dependent)

## Patron Account Blocks

### Fee Blocks

**When Blocked:**
- Outstanding fees exceed threshold (e.g., $10)
- Patron cannot:
  - Check out materials
  - Renew items
  - Place holds/requests

**Removing Block:**
- Pay fees below threshold
- Or librarian overrides block (special circumstances)

### Block Configuration

Administrators can set:
- Block threshold amount ($10, $25, etc.)
- Whether block applies to renewals
- Whether block applies to holds
- Grace period before block activates

## Reports and Analytics

### Available Reports

**Financial Reports:**
- Fees collected by date range
- Outstanding fees summary
- Fees by type
- Fees by patron group
- Payment methods used

**Operational Reports:**
- Overdue items generating fines
- Lost items report
- Damaged items report
- Waiver activity
- Patron accounts with blocks

**Audit Reports:**
- Payment transactions
- Waiver activity by staff member
- Fee adjustments
- Disputed charges

### Generating Reports

1. Navigate to **Reports** module
2. Select **Fees & Fines** category
3. Choose report type
4. Set parameters:
   - Date range
   - Patron group
   - Fee type
   - Amount range
5. Click **"Generate"**
6. View or export (CSV, PDF, Excel)

## Best Practices

### For Circulation Staff

1. **Explain fees clearly** - Help patrons understand what they owe
2. **Process payments promptly** - Don't let transactions pile up
3. **Provide receipts** - Always offer printed/email receipt
4. **Be consistent** - Apply policies equally to all patrons
5. **Document waivers** - Always note reason for waiving
6. **Check for blocks** - Before checking out, verify no blocks

### For Supervisors

1. **Review waiver requests** - Approve/deny based on policy
2. **Monitor waiver activity** - Watch for abuse
3. **Analyze fee collection** - Track trends and issues
4. **Update fee schedules** - Adjust rates as needed
5. **Staff training** - Ensure staff know policies
6. **Policy documentation** - Keep written policies current

### For Administrators

1. **Set reasonable rates** - Fines should encourage returns, not punish
2. **Cap maximum fines** - Prevent excessive debt
3. **Regular amnesty** - Occasional fine forgiveness brings materials back
4. **Payment options** - Accept multiple payment methods
5. **Hardship policies** - Have process for genuine financial need
6. **Audit regularly** - Review fee collection and waivers quarterly

## Handling Disputes

### Patron Disputes Fee

**Common Complaints:**
- "I returned it on time"
- "The book was already damaged"
- "I never checked this out"
- "Your system is wrong"

**Resolution Process:**

1. **Listen calmly** - Let patron explain
2. **Check records** - Review transaction history
3. **Look for evidence**:
   - Check-in logs
   - Holds shelf security footage (if available)
   - Item condition notes
4. **Be fair**:
   - If evidence supports patron, waive fee
   - If evidence supports library, explain clearly
   - If unclear, give patron benefit of doubt (first time)
5. **Document outcome** - Note resolution in patron record
6. **Escalate if needed** - Supervisor can review

### When to Stand Firm

- Clear evidence patron at fault
- Repeat offender with pattern
- Patron attempting to abuse system
- Policy must be enforced consistently

### When to Concede

- First offense
- Minor amount
- Possible system/staff error
- Better to maintain good relationship

## Special Situations

### Deceased Patron

- Generally waive outstanding fees
- Notify family of lost items if valuable
- Close account with notes

### Graduated/Moved Away

- Send final bill
- Collection agency (if policy allows)
- Or write off small amounts

### Bankruptcy

- Consult legal counsel
- May need to write off debt

### Amnesty Programs

**Definition:** Temporary fine forgiveness to encourage returns

**Typical Rules:**
- Limited time period (e.g., 1 week)
- All overdue fines waived
- Must return materials
- Lost item fees may still apply
- Good way to recover missing materials

**Planning Amnesty:**
1. Set dates
2. Publicize widely
3. Train staff
4. Track materials returned
5. Evaluate success

## Troubleshooting

### Problem: Fine calculation seems wrong
**Solution:**
- Check patron group fine rate
- Verify item due date
- Check for grace period
- Look for system clock issues
- Recalculate manually

### Problem: Payment not showing in patron account
**Solution:**
- Check if payment was saved
- Verify payment was applied to correct patron
- Look for pending transactions
- Contact system administrator

### Problem: Cannot waive fee
**Solution:**
- Check user permissions
- Verify fee status (can't waive paid fees)
- Try partial waiver if full waiver blocked
- Contact supervisor for approval

### Problem: Patron claims they paid but no record
**Solution:**
- Check paper receipt if patron has it
- Search payment history by date
- Check if applied to wrong patron
- Review cash drawer reconciliation
- If confirmed, apply manual credit

---

**Related Chapters:**
- Chapter 5: User Management
- Chapter 8: Circulation
- Chapter 12: Reports & Analytics
- Chapter 13: Audit Logs

**Last Updated:** ${new Date().toLocaleDateString()}
