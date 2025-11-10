# Final Testing Checklist - Ministry of Oman Deployment

**Date:** 2025-11-05
**Purpose:** Comprehensive pre-deployment validation
**Target:** 100% completion before Ministry pilot launch

---

## 1. Production Build Verification ✅

### Docker Images
- [x] **Secrets validated** - `python scripts/validate_secrets.py` passed
- [ ] **Frontend image built** - In Progress
- [ ] **Backend image built** - In Progress
- [ ] **All images tagged correctly** - Check `docker images`
- [ ] **No security vulnerabilities in images** - Run `docker scan`

### Expected Artifacts
```bash
REPOSITORY                        TAG         SIZE
lbs-agen-use-frontend            latest      ~150MB
lbs-agen-use-backend             latest      ~400MB
```

---

## 2. Service Health Checks 🔄

### Start Production Stack
```bash
docker-compose -f docker-compose.prod.yml up -d
docker-compose -f docker-compose.prod.yml ps
```

### Health Endpoints
- [ ] **Frontend health** - `curl http://localhost/health` → `healthy`
- [ ] **Backend health** - `curl http://localhost/api/v1/health` → `{"status":"healthy"}`
- [ ] **Metrics endpoint** - `curl http://localhost/api/v1/metrics` → JSON with system stats
- [ ] **Database connection** - Check backend logs for "Database initialized!"
- [ ] **Elasticsearch ready** - Check logs for "Elasticsearch initialized!"
- [ ] **Redis connection** - Check backend can connect to Redis
- [ ] **Celery worker** - Check Celery logs for "ready"

### Expected Log Messages
```
folio-lms-backend-prod    | Database initialized!
folio-lms-backend-prod    | Elasticsearch initialized!
folio-lms-backend-prod    | WebSocket service initialized!
folio-lms-backend-prod    | Uvicorn running on http://0.0.0.0:8000
folio-lms-frontend-prod   | Configuration complete; ready for start up
```

---

## 3. Security Verification 🔐

### Security Headers (CRITICAL)
```bash
curl -I http://localhost/ | grep -E "X-Frame-Options|X-Content-Type-Options|Strict-Transport-Security|Content-Security-Policy"
```

**Expected Headers:**
- [ ] `X-Frame-Options: DENY`
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Strict-Transport-Security: max-age=31536000`
- [ ] `Content-Security-Policy: ...`
- [ ] `X-XSS-Protection: 1; mode=block`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`

### CSRF Protection
```bash
curl -X POST http://localhost/api/v1/auth/login -H "Content-Type: application/json" -d '{"username":"admin","password":"Admin@123"}'
```
- [ ] **Without CSRF token** - Should return 403 Forbidden
- [ ] **Get CSRF token** - `curl http://localhost/api/v1/auth/csrf-token`
- [ ] **With CSRF token** - Should work

### Rate Limiting
```bash
# Send 105 requests rapidly (limit is 100/min)
for i in {1..105}; do curl -I http://localhost/api/v1/health; done
```
- [ ] **Request 101-105** - Should return 429 Too Many Requests
- [ ] **Retry-After header** - Should be present

### Audit Logging
```bash
tail -f logs/audit.log
```
- [ ] **Structured JSON logs** - Check format
- [ ] **User ID captured** - After authenticated request
- [ ] **IP address logged** - Check client_ip field
- [ ] **Timing information** - Check duration_ms field

---

## 4. Bilingual Functionality Testing 🌍

### Browser Testing (CRITICAL for Oman)

#### Default Language (Arabic)
- [ ] **Open http://localhost** in browser
- [ ] **Verify Arabic text** - Login page should show "تسجيل الدخول"
- [ ] **RTL layout** - Text should flow right-to-left
- [ ] **Document direction** - Check `document.documentElement.dir === 'rtl'`
- [ ] **Language tag** - Check `document.documentElement.lang === 'ar'`

#### Language Switching
- [ ] **Switch to English** - Click language toggle
- [ ] **Verify English text** - Should show "Login"
- [ ] **LTR layout** - Text should flow left-to-right
- [ ] **Document direction** - Check `document.documentElement.dir === 'ltr'`
- [ ] **Language persistence** - Refresh page, language should stay
- [ ] **LocalStorage** - Check `localStorage.getItem('i18nextLng')`

#### Critical Sections to Test
- [ ] **Authentication** - Login screen, error messages
- [ ] **Navigation** - All menu items translated
- [ ] **Dashboard** - Statistics, actions
- [ ] **Inventory** - Catalog management
- [ ] **Circulation** - Check-out, check-in
- [ ] **Users** - User management
- [ ] **Fees** - Fee management
- [ ] **Error messages** - Validation errors, API errors
- [ ] **Notifications** - Toast messages

#### Arabic Typography
- [ ] **Font rendering** - Arabic characters display correctly
- [ ] **No boxes/question marks** - All text readable
- [ ] **Line breaks** - Proper word wrapping
- [ ] **Numbers** - Check if displayed in Arabic or Western numerals

---

## 5. User Roles & Permissions Testing 🔑

### Test Users (from seed data)
```
Administrator: admin / Admin@123
Librarian: librarian / Librarian@123
Circulation Staff: circulation / Circulation@123
Cataloger: cataloger / Cataloger@123
Patron: patron / Patron@123
```

### For Each Role:

#### 1. Administrator
- [ ] **Login successful**
- [ ] **Dashboard access** - Full statistics visible
- [ ] **User management** - Can create/edit/delete users
- [ ] **Role management** - Can create/edit roles
- [ ] **System settings** - Full access
- [ ] **All modules** - Access to inventory, circulation, acquisitions, etc.
- [ ] **Audit logs** - Can view all logs

#### 2. Librarian
- [ ] **Login successful**
- [ ] **Dashboard access** - Statistics visible
- [ ] **Inventory** - Can manage items
- [ ] **Circulation** - Can check-out/in
- [ ] **Acquisitions** - Can manage purchase orders
- [ ] **Reports** - Can generate reports
- [ ] **User management** - Limited access

#### 3. Circulation Staff
- [ ] **Login successful**
- [ ] **Dashboard** - Limited statistics
- [ ] **Check-out** - Can check-out items
- [ ] **Check-in** - Can check-in items
- [ ] **Renewals** - Can renew loans
- [ ] **Fees** - Can view and collect fees
- [ ] **Requests** - Can view and process holds
- [ ] **NO access** - Inventory management, acquisitions

#### 4. Cataloger
- [ ] **Login successful**
- [ ] **Inventory** - Full access to cataloging
- [ ] **Create instances** - Can add new books
- [ ] **Edit metadata** - Can update MARC records
- [ ] **Manage holdings** - Can add holdings
- [ ] **Manage items** - Can add items
- [ ] **NO access** - Circulation, acquisitions, user management

#### 5. Patron (Self-Service)
- [ ] **Login successful**
- [ ] **Dashboard** - Personal stats only
- [ ] **Search catalog** - Can search books
- [ ] **View own loans** - Can see checked-out items
- [ ] **Renew own items** - Can renew loans
- [ ] **View own fees** - Can see fines
- [ ] **Place requests** - Can request items
- [ ] **NO access** - Any admin functions, other users' data

### Permission Enforcement
- [ ] **UI elements hidden** - Buttons/menus not visible for unauthorized actions
- [ ] **API protection** - Direct API calls fail with 403 Forbidden
- [ ] **Cross-tenant isolation** - Users can't access other tenants' data

---

## 6. Core Workflows Testing 🔄

### Circulation Workflow
1. [ ] **Login as Circulation Staff** - circulation / Circulation@123
2. [ ] **Search for patron** - Find patron user
3. [ ] **Search for item** - Find available book
4. [ ] **Check-out** - Assign book to patron
5. [ ] **Verify loan created** - Check loans list
6. [ ] **Login as Patron** - Verify book appears in "My Loans"
7. [ ] **Renew item** - As patron
8. [ ] **Login as Circulation** - Check-in the book
9. [ ] **Verify return** - Loan status = returned

### Inventory Workflow
1. [ ] **Login as Cataloger** - cataloger / Cataloger@123
2. [ ] **Create instance** - Add new book record
3. [ ] **Add holding** - Add location information
4. [ ] **Add item** - Add physical copy with barcode
5. [ ] **Search catalog** - Find newly added book
6. [ ] **Edit metadata** - Update title/author
7. [ ] **Verify changes** - Check updated in Elasticsearch

### Fee Workflow
1. [ ] **Create overdue loan** - Manually set due date to past
2. [ ] **Run Celery task** - Calculate overdue fines
3. [ ] **Login as Patron** - Check "My Fees" shows fine
4. [ ] **Login as Circulation** - Collect payment
5. [ ] **Mark fee paid** - Update status
6. [ ] **Verify paid** - Fee shows as paid

---

## 7. Database & Backup Testing 💾

### Database Integrity
```bash
docker-compose -f docker-compose.prod.yml exec postgres psql -U folio_admin_prod -d folio_lms_production
```
- [ ] **Connection works** - Can connect to database
- [ ] **Tables exist** - `\dt` shows all tables
- [ ] **Seed data loaded** - `SELECT COUNT(*) FROM users;` returns 5+
- [ ] **Indexes exist** - Check for performance

### Backup & Restore
```bash
# Manual backup
./scripts/backup_database.sh

# Verify backup
ls -lh backups/

# Test restore (on test database)
gunzip -c backups/folio_lms_backup_*.sql.gz | psql -U test_user -d test_db
```
- [ ] **Backup script runs** - No errors
- [ ] **Backup file created** - Check file size > 0
- [ ] **Backup compressed** - File is .gz
- [ ] **Restore works** - Can restore from backup
- [ ] **Data integrity** - Restored data matches original

---

## 8. Performance & Monitoring 📊

### Response Times
```bash
# Measure API response time
curl -w "@curl-format.txt" -o /dev/null -s "http://localhost/api/v1/health"

# Create curl-format.txt:
echo "time_namelookup: %{time_namelookup}\ntime_connect: %{time_connect}\ntime_starttransfer: %{time_starttransfer}\ntime_total: %{time_total}\n" > curl-format.txt
```
- [ ] **Health endpoint** - < 100ms
- [ ] **Dashboard API** - < 500ms
- [ ] **Search API** - < 1s
- [ ] **Login** - < 300ms

### Resource Usage
```bash
docker stats --no-stream
```
- [ ] **Backend CPU** - < 50% under normal load
- [ ] **Backend Memory** - < 1.5GB
- [ ] **Frontend** - < 100MB
- [ ] **PostgreSQL** - < 500MB
- [ ] **Elasticsearch** - < 1GB
- [ ] **Redis** - < 100MB

### Monitoring Endpoints
- [ ] **Metrics endpoint** - Returns CPU, memory, disk stats
- [ ] **Request tracking** - X-Request-ID header present
- [ ] **Process time** - X-Process-Time header shows duration

---

## 9. Browser Compatibility 🌐

### Browsers to Test
- [ ] **Chrome/Edge (latest)** - Primary browser
- [ ] **Firefox (latest)** - Secondary
- [ ] **Safari (if Mac available)** - iOS/macOS users

### For Each Browser:
- [ ] **Login works**
- [ ] **Arabic renders correctly**
- [ ] **RTL layout correct**
- [ ] **All navigation works**
- [ ] **Forms submit correctly**
- [ ] **Modals/dialogs work**
- [ ] **No console errors**

---

## 10. Final Checklist Before Deployment 📋

### Critical (Must Pass)
- [ ] **All Docker images built successfully**
- [ ] **All services start and stay running**
- [ ] **Security headers present**
- [ ] **CSRF protection active**
- [ ] **Rate limiting works**
- [ ] **Audit logging active**
- [ ] **Arabic text displays correctly**
- [ ] **RTL layout works**
- [ ] **All 5 user roles login successfully**
- [ ] **Permissions enforced**
- [ ] **Database backups work**
- [ ] **No critical errors in logs**

### Important (Should Pass)
- [ ] **Response times acceptable**
- [ ] **Resource usage within limits**
- [ ] **All workflows tested**
- [ ] **Browser compatibility verified**
- [ ] **Monitoring endpoints work**

### Nice to Have (Optional)
- [ ] **Ministry logo added**
- [ ] **Custom color scheme**
- [ ] **Additional translations**
- [ ] **Performance optimizations**

---

## Success Criteria

### GO FOR DEPLOYMENT:
✅ All Critical items passed
✅ 80%+ Important items passed
✅ Zero security vulnerabilities
✅ Bilingual functionality works
✅ All user roles functional

### NO-GO (Need Fixes):
❌ Any Critical item fails
❌ Security issues found
❌ Arabic text not displaying
❌ Critical permissions bypass
❌ Data loss risk

---

## Testing Log

| Test Area | Status | Tester | Date | Notes |
|-----------|--------|--------|------|-------|
| Build | 🔄 In Progress | Claude | 2025-11-05 | Frontend building |
| Security | ⏳ Pending | - | - | After build |
| Bilingual | ⏳ Pending | - | - | After build |
| Roles | ⏳ Pending | - | - | After build |
| Workflows | ⏳ Pending | - | - | After build |
| Performance | ⏳ Pending | - | - | After build |

---

**Document Status:** ACTIVE
**Last Updated:** 2025-11-05 14:35
**Next Update:** After build completion
