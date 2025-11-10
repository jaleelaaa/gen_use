# Chapter 9: Acquisitions

## Overview

The Acquisitions module manages the purchase of library materials, from vendor management to invoice processing and budget tracking.

![Acquisitions Main Page](../screenshots/09-acquisitions-main.png)

**Figure 9.1: Acquisitions Module Main Interface**

## Key Components

### 1. Vendors
Suppliers of library materials

### 2. Funds
Budget allocations for purchases

### 3. Purchase Orders (POs)
Orders placed with vendors

### 4. Invoices
Bills received from vendors

## Managing Vendors

### Adding a Vendor

1. Navigate to **Acquisitions** → **Vendors**
2. Click **"Add Vendor"** button
3. Fill in vendor information:
   - **Vendor Name** (required)
   - **Vendor Code** (unique identifier)
   - **Contact Person**
   - **Email Address**
   - **Phone Number**
   - **Physical Address**
   - **Website URL**
   - **Payment Terms** (Net 30, Net 60, etc.)
   - **Currency**
4. Add **Vendor Accounts** (if applicable):
   - Account number
   - Account name
   - Contact for account
5. Click **"Save"**

### Editing Vendor Information

1. Search for vendor in vendor list
2. Click on vendor name
3. Click **"Edit"** button
4. Update information
5. Click **"Save"**

### Vendor Status

- **Active**: Currently doing business
- **Inactive**: Temporarily not using
- **Blocked**: Cannot place orders (e.g., quality issues)

## Managing Funds

### What are Funds?

Funds represent budget allocations for different purposes:
- General Collection
- Reference Materials
- Electronic Resources
- Periodicals
- Special Collections

### Creating a Fund

1. Navigate to **Acquisitions** → **Funds**
2. Click **"Add Fund"** button
3. Enter fund details:
   - **Fund Code** (e.g., "GEN2024")
   - **Fund Name** (e.g., "General Collection 2024")
   - **Budget Amount**
   - **Fiscal Year**
   - **Fund Type** (Monograph, Serial, etc.)
   - **Description**
4. Click **"Save"**

### Fund Tracking

**Available Balance:**
- Budget Amount
- Minus: Encumbered (POs placed)
- Minus: Expended (Invoices paid)
- Equals: Available for new orders

**Example:**
- Budget: $10,000
- Encumbered: $3,000 (pending orders)
- Expended: $4,000 (paid invoices)
- Available: $3,000

## Creating Purchase Orders

### Step-by-Step PO Creation

1. Navigate to **Acquisitions** → **Purchase Orders**
2. Click **"Create Order"** button
3. Select **Vendor** from dropdown
4. Enter PO information:
   - **PO Number** (auto-generated or manual)
   - **Order Date**
   - **Expected Delivery Date**
   - **Ship To Address**
   - **Bill To Address**
5. Add **Line Items** (the materials being ordered):

### Adding Line Items

For each item:
1. Click **"Add Line"** button
2. Enter item details:
   - **Title**
   - **Author**
   - **ISBN**
   - **Publisher**
   - **Publication Year**
   - **Quantity**
   - **List Price**
   - **Discount** (if applicable)
   - **Fund** (select from dropdown)
3. System calculates:
   - Net Price = List Price - Discount
   - Total = Net Price × Quantity
4. Click **"Add"** to add line

### Reviewing and Placing Order

1. Review all line items
2. Check total amount:
   - Subtotal (sum of all lines)
   - Shipping cost (if applicable)
   - Tax (if applicable)
   - Grand Total
3. Verify fund has sufficient balance
4. Add **Notes** (special instructions for vendor)
5. Click **"Place Order"**
6. System:
   - Encumbers funds
   - Generates PO document
   - Changes status to "Open"

### Sending PO to Vendor

**Options:**
1. **Print PO**: Click "Print" button, mail to vendor
2. **Email PO**: Click "Email" button, system sends PDF
3. **Export PO**: Download as PDF or CSV
4. **EDI**: Electronic data interchange (if configured)

## Receiving Orders

When materials arrive:

1. Navigate to **Acquisitions** → **Purchase Orders**
2. Find the PO (search by PO number or vendor)
3. Click on PO to open
4. Click **"Receive"** button
5. For each line item:
   - Check **"Received"** checkbox
   - Enter **Quantity Received** (may differ from ordered)
   - Verify **Condition** (good, damaged, wrong item)
   - Enter **Piece IDs** (barcodes) if applicable
6. Update **Receipt Date**
7. Add **Receipt Notes** (e.g., "Package was damaged")
8. Click **"Confirm Receipt"**

System automatically:
- Updates PO status (Partially Received or Fully Received)
- Adjusts encumbrance
- Links to catalog records (if configured)

## Processing Invoices

When vendor bill arrives:

### Creating Invoice

1. Navigate to **Acquisitions** → **Invoices**
2. Click **"Create Invoice"** button
3. Enter invoice details:
   - **Invoice Number** (from vendor's bill)
   - **Invoice Date**
   - **Vendor** (select from dropdown)
   - **Payment Terms**
   - **Payment Due Date**
   - **Currency**
4. Link to **Purchase Order**:
   - Search for PO
   - System pulls PO line items
5. Review line items:
   - Quantity invoiced
   - Unit price
   - Adjust if needed (e.g., vendor gave extra discount)
6. Enter additional charges:
   - Shipping
   - Handling
   - Tax
7. Calculate **Total Amount Due**

### Approving Invoice

1. Review invoice for accuracy:
   - Verify prices match PO
   - Check quantities received
   - Ensure calculations are correct
2. Check fund availability
3. Add approval notes
4. Click **"Approve"** button

System automatically:
- Moves funds from "Encumbered" to "Expended"
- Updates fund balances
- Changes invoice status to "Approved"
- Queues for payment

### Paying Invoice

**Payment Methods:**
1. **Check**: Print check, mail to vendor
2. **ACH**: Electronic transfer
3. **Credit Card**: Enter card info
4. **Wire Transfer**: Bank wire

**Recording Payment:**
1. Open invoice
2. Click **"Record Payment"** button
3. Enter:
   - Payment date
   - Payment method
   - Payment amount (full or partial)
   - Check number or transaction ID
4. Click **"Save"**
5. Invoice status changes to "Paid"

## Reports and Analytics

**Available Reports:**

### Budget Reports
- Fund balances by fund
- Encumbrance report
- Expenditure report
- Budget vs. actual spending

### Vendor Reports
- Spending by vendor
- Vendor performance (on-time delivery, accuracy)
- Vendor comparison

### Order Reports
- Open orders
- Pending receipts
- Order history by date range
- Materials on order by subject/location

### Invoice Reports
- Unpaid invoices
- Payment history
- Invoice aging (30/60/90 days)

## Best Practices

### Vendor Management
1. **Maintain accurate vendor records** - Keep contact info current
2. **Evaluate vendor performance** - Track on-time delivery, accuracy
3. **Negotiate terms** - Seek better discounts for bulk orders
4. **Multiple vendors** - Don't depend on single source

### Fund Management
1. **Monitor balances regularly** - Don't overspend
2. **Plan ahead** - Reserve funds for known purchases
3. **End-of-year spending** - Use remaining funds before fiscal year ends
4. **Document decisions** - Keep notes on allocation choices

### Purchase Orders
1. **Detailed line items** - Include all bibliographic info
2. **Accurate pricing** - Verify prices before ordering
3. **Realistic delivery dates** - Allow time for processing
4. **Track status** - Follow up on delayed orders
5. **Document changes** - Record any modifications to orders

### Invoice Processing
1. **Match to PO** - Always link invoice to original PO
2. **Verify amounts** - Check prices, quantities, and calculations
3. **Timely approval** - Process within payment terms to avoid late fees
4. **Resolve discrepancies** - Contact vendor immediately if issues
5. **Keep records** - File invoices and payment confirmations

### Receiving
1. **Inspect materials** - Check for damage immediately
2. **Count items** - Verify quantity matches invoice
3. **Report issues** - Notify vendor of problems within agreed timeframe
4. **Process promptly** - Don't let materials sit unreceived

## Troubleshooting

### Problem: Cannot place order - insufficient funds
**Solution:**
- Check fund balance
- Wait for funds to be released from other POs
- Transfer budget from another fund (if allowed)
- Request budget increase

### Problem: Vendor sent wrong items
**Solution:**
1. Mark items as "Wrong Item" during receiving
2. Contact vendor immediately
3. Request replacement or credit
4. Do not pay invoice until resolved
5. Document in notes

### Problem: Invoice amount doesn't match PO
**Causes:**
- Vendor price increase
- Shipping costs not included in PO
- Tax calculations differ

**Solutions:**
- Contact vendor for explanation
- Adjust invoice line items if agreed
- Create adjustment/credit memo
- Update future POs with correct pricing

### Problem: Delayed shipment
**Actions:**
1. Check PO expected delivery date
2. Contact vendor for status
3. Update expected delivery date in system
4. Notify requesters of delay
5. Consider alternative source if critical

### Problem: Fund is overspent
**Prevention:**
- Monitor encumbrances closely
- Don't approve orders without checking balance
- Set up alerts for low balances

**Resolution:**
- Transfer funds from another source
- Cancel pending orders
- Request budget supplement

## Workflow Summary

### Complete Acquisitions Workflow

1. **Identify Need**: Librarian identifies materials to purchase
2. **Check Budget**: Verify funds available
3. **Select Vendor**: Choose appropriate vendor
4. **Create PO**: Enter order details and line items
5. **Approve PO**: Supervisor approves (if required)
6. **Send PO**: Transmit order to vendor
7. **Receive Materials**: Check in items when they arrive
8. **Catalog Items**: Add to library collection
9. **Receive Invoice**: Vendor sends bill
10. **Match Invoice**: Link to PO and verify accuracy
11. **Approve Invoice**: Approve for payment
12. **Process Payment**: Pay vendor
13. **Close PO**: Mark order as complete

## Integration with Other Modules

- **Inventory**: Received items automatically added to catalog
- **Funds**: Budget tracked in real-time
- **Reports**: Spending analytics and forecasting
- **Vendors**: Performance tracking and management
- **Cataloging**: Links new acquisitions to bibliographic records

---

**Related Chapters:**
- Chapter 4: Books & Inventory
- Chapter 11: Reports & Analytics

**Last Updated:** ${new Date().toLocaleDateString()}
