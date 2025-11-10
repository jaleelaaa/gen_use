# Chapter 13: Audit Logs

## Overview

Audit Logs track all system activity, recording who did what and when. Essential for security, compliance, troubleshooting, and accountability.

## What Gets Logged

### User Actions
- Login/logout attempts
- Password changes
- Account modifications
- Role changes
- Permission updates

### Inventory Actions
- Instance/holding/item creation
- Record updates
- Deletions
- Status changes
- Barcode assignments

### Circulation Actions
- Check-outs
- Check-ins
- Renewals
- Hold placements
- Policy overrides

### Acquisitions Actions
- Purchase order creation/modification
- Order approvals
- Receipts recorded
- Invoice processing
- Payment transactions

### Fee Actions
- Fee assessment
- Payments received
- Fee waivers
- Adjustments

### System Actions
- Configuration changes
- Policy modifications
- Data imports
- Bulk operations
- System maintenance

## Viewing Audit Logs

### Accessing Audit Logs

1. Navigate to **Audit Logs** module
2. Default view shows recent activity (last 24 hours)
3. Most recent at top

![Audit Logs Main Page](../screenshots/13-audit-logs-main.png)

**Figure 13.1: Audit Logs Module Main Interface**

### Understanding Log Entries

Each log entry shows:
- **Timestamp**: When action occurred (date and time)
- **User**: Who performed action (username)
- **Action**: What was done (Create, Update, Delete, etc.)
- **Module**: Where it happened (Inventory, Circulation, Users, etc.)
- **Object**: What was affected (Item barcode, User ID, etc.)
- **Details**: Additional information
- **IP Address**: Where action originated
- **Status**: Success or Failed

**Example Entry:**
```
2024-03-15 10:35:42
User: jsmith (Jane Smith)
Action: Check-out
Module: Circulation
Object: Item 1234567890 to Patron john.doe
Details: Due date: 2024-03-29
IP: 192.168.1.100
Status: Success
```

![Audit Logs List View](../screenshots/13-audit-logs-list.png)

**Figure 13.2: Audit Logs List with Activity Details**

## Searching and Filtering

### Filter Options

**By Date:**
- Today
- Yesterday
- Last 7 days
- Last 30 days
- Custom range

**By User:**
- Enter username
- Select from dropdown
- View all actions by specific user

**By Action:**
- Create
- Update
- Delete
- Login
- Checkout
- Checkin
- Payment
- Waiver
- Override

**By Module:**
- Inventory
- Circulation
- Users
- Acquisitions
- Fees & Fines
- System Administration

**By Status:**
- Success
- Failed
- Pending

### Advanced Search

1. Click **"Advanced Search"**
2. Combine multiple filters:
   - Date range AND
   - User AND
   - Action type AND
   - Module
3. Click **"Search"**
4. Results displayed

**Example Searches:**

**"Show all failed login attempts today"**
- Date: Today
- Action: Login
- Status: Failed

**"Show all fee waivers by jsmith last month"**
- Date: Last 30 days
- User: jsmith
- Action: Waiver
- Module: Fees & Fines

**"Show all deletions in inventory"**
- Action: Delete
- Module: Inventory
- Date: All time

## Use Cases

### Security Monitoring

**Failed Login Attempts:**
1. Filter by Action: Login, Status: Failed
2. Look for patterns:
   - Multiple attempts from same IP
   - Attempts on admin accounts
   - Unusual times (3am)
3. Investigate suspicious activity
4. Block IPs if necessary
5. Contact account owner

**Unauthorized Access:**
- Monitor privilege escalation
- Track admin actions
- Review permission changes
- Investigate data exports

### Compliance & Auditing

**External Audits:**
- Generate reports for auditors
- Show who accessed what data
- Prove compliance with policies
- Document security practices

**Internal Audits:**
- Review staff actions
- Verify policy adherence
- Identify training needs
- Evaluate processes

### Troubleshooting

**"Item disappeared from catalog"**
1. Search audit logs
2. Filter: Item barcode
3. Look for Delete action
4. Identify who deleted and when
5. Contact staff member
6. Restore from backup if needed

**"Fine was waived but shouldn't have been"**
1. Search patron account activity
2. Filter: Fee waiver
3. Find waiver event
4. Review reason provided
5. Check staff member
6. Discuss with staff if inappropriate

**"Patron says they never checked out item"**
1. Search patron ID
2. Filter: Check-out
3. Find checkout transaction
4. Review details:
   - Who processed
   - When
   - IP address (if self-check)
5. Discuss findings with patron

### Performance Monitoring

**System Usage:**
- Peak activity times
- Most active users
- Most frequent actions
- Module usage statistics

**Bottlenecks:**
- Failed operations
- Slow transactions
- System errors
- Timeout issues

## Exporting Audit Logs

### Export Options

**Formats:**
- CSV - For Excel analysis
- JSON - For system integration
- PDF - For official records
- Text - Simple log format

**How to Export:**
1. Apply desired filters
2. Click **"Export"** button
3. Select format
4. Choose fields to include
5. Click **"Download"**

### Archiving

**Retention Policy:**
- Most systems keep logs for 1-7 years
- Depends on regulatory requirements
- Older logs may be archived to external storage

**Accessing Archives:**
1. Contact system administrator
2. Specify date range needed
3. Justify request (audit, investigation)
4. Administrator restores archived logs

## Best Practices

### For All Staff

1. **Assume everything is logged** - It is!
2. **Use your own account** - Never share login credentials
3. **Log out when done** - Don't leave stations unattended
4. **Be professional** - Logs may be reviewed

### For Supervisors

1. **Random reviews** - Spot-check staff activity monthly
2. **Investigate anomalies** - Look into unusual patterns
3. **Use for training** - Identify areas where staff need help
4. **Address issues promptly** - Don't let problems linger

### For Administrators

1. **Regular monitoring** - Review security events daily
2. **Retention compliance** - Follow legal requirements
3. **Secure log storage** - Logs themselves must be protected
4. **Backup logs** - Don't lose audit trail
5. **Access control** - Only authorized users can view logs

## Security Considerations

### Protecting Audit Logs

**Why It Matters:**
- Logs contain sensitive information
- Show security vulnerabilities
- Can be used maliciously if exposed
- Required for compliance

**Protection Methods:**
- Restrict access (audit.view permission)
- Encrypt stored logs
- Separate log storage from main system
- Monitor log access (logs of the logs!)
- Backup regularly

### Log Tampering

**Prevention:**
- Logs are write-once (cannot be edited)
- Timestamps are tamper-proof
- Hashing ensures integrity
- System administrators cannot delete logs

**Detection:**
- Any attempt to modify logs is itself logged
- Integrity checks run automatically
- Alerts for suspicious log activity

## Reports from Audit Logs

### Available Reports

**Security Reports:**
- Failed login summary
- Account lockouts
- Permission changes
- Data access patterns

**Activity Reports:**
- User activity summary
- Module usage statistics
- Peak activity times
- Error frequency

**Compliance Reports:**
- Data access log (who viewed what)
- Modification history
- Deletion log
- Administrative actions

### Generating Reports

1. Navigate to **Reports** → **Audit Reports**
2. Select report type
3. Set date range
4. Choose additional filters
5. Click **"Generate"**
6. Export as needed

## Troubleshooting

### Problem: Cannot find expected log entry
**Causes:**
- Action may not be logged
- Wrong search criteria
- Date range too narrow
- Logs archived

**Solutions:**
- Expand search criteria
- Check date/time carefully
- Try broader filters
- Contact administrator for archived logs

### Problem: Too many results
**Solution:**
- Add more specific filters
- Narrow date range
- Filter by user or module
- Use advanced search

### Problem: No access to audit logs
**Cause:** Insufficient permissions

**Solution:** Contact administrator to request `audit.view` permission

### Problem: Logs show action but it didn't happen
**Rare, but possible:**
- Action logged but failed afterward
- Check Status field (may show Failed)
- Transaction may have been rolled back
- Contact support if persistent

## Privacy Considerations

### Patron Privacy

**What's Logged:**
- Circulation transactions (checkouts, returns)
- Hold placements
- Payment transactions
- Account updates

**Privacy Compliance:**
- Logs may contain protected information
- Follow library privacy policy
- Purge old circulation logs (per policy)
- Limit access to need-to-know

**Best Practices:**
- Don't share patron activity with third parties
- Respond only to valid legal requests
- Document all access to patron logs
- Train staff on privacy responsibilities

### Staff Privacy

**Employee Monitoring:**
- Staff aware all actions are logged
- Monitoring for performance/security, not surveillance
- Review patterns, not every action
- Address concerns privately

---

**Related Chapters:**
- Chapter 5: User Management (user accounts and permissions)
- Chapter 7: Roles & Permissions (audit.view permission)
- Chapter 12: Reports (audit report generation)

**Last Updated:** ${new Date().toLocaleDateString()}
