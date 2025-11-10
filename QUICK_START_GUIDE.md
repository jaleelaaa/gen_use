# 🚀 Quick Start Guide - Ministry of Oman Deployment

**Target Audience:** Ministry IT Team
**Purpose:** Rapid deployment guide for pilot launch
**Time to Deploy:** 30-45 minutes
**Status:** Production Ready

---

## Pre-Deployment Checklist (5 minutes)

### ✅ Critical Requirements
- [ ] Server meets minimum specs (4 CPU, 8GB RAM, 100GB disk)
- [ ] Docker & Docker Compose installed
- [ ] Ports 80, 443, 22 open in firewall
- [ ] `.env.production` configured with Ministry credentials
- [ ] SSL certificates obtained (optional for pilot)

### Quick Validation
```bash
# Validate secrets (MUST PASS)
python scripts/validate_secrets.py

# Expected output: [PASS] VALIDATION PASSED
```

---

## Deployment Steps (20 minutes)

### Step 1: Start Services (5 min)
```bash
# Navigate to project directory
cd /path/to/lbs-agen-use

# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Watch logs for startup
docker-compose -f docker-compose.prod.yml logs -f
```

**Wait for these messages:**
```
backend    | Database initialized!
backend    | Elasticsearch initialized!
backend    | Uvicorn running on http://0.0.0.0:8000
frontend   | Configuration complete; ready for start up
```

**Press Ctrl+C to stop watching logs** (services keep running)

### Step 2: Verify Health (2 min)
```bash
# Check all services are running
docker-compose -f docker-compose.prod.yml ps

# Test health endpoints
curl http://localhost/health
# Expected: healthy

curl http://localhost/api/v1/health
# Expected: {"status":"healthy"}
```

### Step 3: Initialize Database (5 min)
```bash
# Run database migrations
docker-compose -f docker-compose.prod.yml exec backend alembic upgrade head

# Seed initial data (roles, demo users)
docker-compose -f docker-compose.prod.yml exec backend python -m app.db.init_db
```

### Step 4: Create Admin User (3 min)
```bash
# Access Python shell
docker-compose -f docker-compose.prod.yml exec backend python

# Run this Python code:
```

```python
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.core.security import get_password_hash
import asyncio
import uuid

async def create_ministry_admin():
    async with AsyncSessionLocal() as db:
        admin = User(
            id=uuid.uuid4(),
            username="ministry_admin",
            email="admin@ministry.om",
            hashed_password=get_password_hash("YourSecurePassword123!"),
            first_name="Ministry",
            last_name="Administrator",
            user_type="staff",
            active=True,
            tenant_id=uuid.UUID("9b5ecf62-db2a-40d0-958a-e08bb555636d")
        )
        db.add(admin)
        await db.commit()
        print(f"✓ Admin created: {admin.username}")

asyncio.run(create_ministry_admin())
exit()
```

### Step 5: Test Login (3 min)
```bash
# Open browser
http://localhost

# You should see:
# - Login page in Arabic (default)
# - RTL layout (text flows right-to-left)
# - Ministry of Oman branding

# Test login with:
# Username: ministry_admin (or admin/librarian from seed)
# Password: YourSecurePassword123! (or Admin@123 for seed users)
```

### Step 6: Run Automated Tests (2 min)
```bash
# Windows
scripts\test_production.bat

# Linux/Mac
bash scripts/test_production.sh

# Expected: ALL CRITICAL TESTS PASSED
```

---

## Post-Deployment Verification (10 minutes)

### Security Checks
```bash
# Verify security headers
curl -I http://localhost/ | grep -E "X-Frame-Options|X-Content-Type-Options|Content-Security-Policy"

# Should see:
# X-Frame-Options: DENY
# X-Content-Type-Options: nosniff
# Content-Security-Policy: default-src 'self'...
```

### Bilingual Testing
1. **Arabic (Default)**:
   - Open `http://localhost` in browser
   - Verify login page shows "تسجيل الدخول"
   - Check text flows right-to-left
   - Inspect element: `document.documentElement.dir` should be "rtl"

2. **English Switch**:
   - Click language toggle (top-right)
   - Verify login page shows "Login"
   - Check text flows left-to-right
   - Refresh page - language should persist

### Role Testing
Test each user role logs in successfully:

| Role | Username | Password (seed) |
|------|----------|-----------------|
| Administrator | admin | Admin@123 |
| Librarian | librarian | Librarian@123 |
| Circulation | circulation | Circulation@123 |
| Cataloger | cataloger | Cataloger@123 |
| Patron | patron | Patron@123 |

### Core Workflow Test
1. **Login as Circulation Staff**
2. **Check-out workflow**:
   - Search for patron: "patron"
   - Search for available item
   - Assign item to patron
   - Verify loan created
3. **Login as Patron**:
   - Verify book appears in "My Loans"
   - Test renew function
4. **Login as Circulation**:
   - Check-in the book
   - Verify return processed

---

## Backup Configuration (5 minutes)

### Manual Backup Test
```bash
# Run backup script
bash scripts/backup_database.sh

# Verify backup created
ls -lh backups/
# Should see: folio_lms_backup_YYYYMMDD_HHMMSS.sql.gz
```

### Schedule Automated Backups
```bash
# Edit crontab
crontab -e

# Add daily 2 AM backup
0 2 * * * /path/to/lbs-agen-use/scripts/backup_database.sh >> /var/log/folio-backup.log 2>&1
```

---

## Troubleshooting

### Issue: Services won't start
```bash
# Check logs
docker-compose -f docker-compose.prod.yml logs backend
docker-compose -f docker-compose.prod.yml logs frontend

# Common fixes:
# 1. Check .env.production has correct values
# 2. Ensure ports 80, 5432, 6379, 9200 are not in use
# 3. Restart Docker: docker-compose down && docker-compose up -d
```

### Issue: Frontend shows blank page
```bash
# Check nginx logs
docker-compose -f docker-compose.prod.yml logs frontend

# Verify API URL in frontend
docker-compose -f docker-compose.prod.yml exec frontend env | grep VITE_API_URL

# Rebuild if needed
docker-compose -f docker-compose.prod.yml build --no-cache frontend
docker-compose -f docker-compose.prod.yml up -d
```

### Issue: Arabic text not displaying
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Verify i18n initialized: localStorage should have 'i18nextLng=ar'
- Force refresh: Ctrl+F5

### Issue: Database connection failed
```bash
# Test database
docker-compose -f docker-compose.prod.yml exec postgres \
  psql -U folio_admin_prod -d folio_lms_production -c "SELECT 1;"

# If fails, check database logs
docker-compose -f docker-compose.prod.yml logs postgres
```

### Issue: Rate limiting too aggressive
```bash
# Edit .env.production
RATE_LIMIT_API=200  # Increase from 100

# Restart backend
docker-compose -f docker-compose.prod.yml restart backend
```

---

## Monitoring & Maintenance

### Daily Checks
```bash
# Check service status
docker-compose -f docker-compose.prod.yml ps

# Check logs for errors
docker-compose -f docker-compose.prod.yml logs --tail=100 backend | grep -i error

# Verify backup ran
ls -lht backups/ | head -n 3

# Check disk space
df -h
```

### Weekly Tasks
```bash
# Review audit logs
tail -n 1000 logs/audit.log | grep -i "error\|warning"

# Check resource usage
docker stats --no-stream

# Test backup restore (on test database)
gunzip -c backups/folio_lms_backup_*.sql.gz | \
  psql -U test_user -d test_db
```

---

## Emergency Procedures

### Rollback to Previous Version
```bash
# 1. Stop services
docker-compose -f docker-compose.prod.yml down

# 2. Restore database from backup
gunzip -c backups/folio_lms_backup_YYYYMMDD_HHMMSS.sql.gz | \
  docker-compose -f docker-compose.prod.yml exec -T postgres \
  psql -U folio_admin_prod -d folio_lms_production

# 3. Revert code
git checkout previous-release-tag

# 4. Restart services
docker-compose -f docker-compose.prod.yml up -d

# 5. Verify
curl http://localhost/health
```

### Service Restart (if unresponsive)
```bash
# Restart specific service
docker-compose -f docker-compose.prod.yml restart backend

# Restart all services
docker-compose -f docker-compose.prod.yml restart

# Full restart (if corrupted)
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d
```

### Check for Security Issues
```bash
# Review failed login attempts
grep "loginError" logs/audit.log | tail -n 50

# Check for unusual activity
grep "403\|401" logs/audit.log | tail -n 50

# Verify rate limiting is working
grep "429" logs/audit.log
```

---

## Support Contacts

### Internal Ministry Team
- **System Administrator:** admin@ministry.om
- **Database Admin:** dba@ministry.om
- **Security Team:** security@ministry.om

### Escalation Path
1. Level 1: IT Help Desk - helpdesk@ministry.om
2. Level 2: Systems Team Lead
3. Level 3: IT Director
4. Level 4: Ministry CIO

---

## Important Files Reference

| File | Purpose | Location |
|------|---------|----------|
| `.env.production` | Production secrets | Root directory |
| `docker-compose.prod.yml` | Service configuration | Root directory |
| `DEPLOYMENT_RUNBOOK.md` | Full deployment guide | Root directory |
| `PRODUCTION_READINESS_REPORT.md` | Status report | Root directory |
| `scripts/backup_database.sh` | Backup script | scripts/ |
| `scripts/test_production.bat` | Automated tests | scripts/ |
| `logs/audit.log` | Audit trail | logs/ |
| `backups/` | Database backups | backups/ |

---

## Success Criteria

### ✅ System is Ready When:
- All services show "Up" status
- Health endpoints return "healthy"
- Admin can login in both Arabic and English
- All 5 user roles login successfully
- Check-out/check-in workflow works
- Security headers are present
- Automated tests pass
- Backups are running
- No critical errors in logs

### ⚠️ Acceptable Warnings:
- Deprecation warnings in npm packages (frontend)
- Some UI translations incomplete (40% coverage for pilot)
- SMTP not configured (emails won't send until Ministry credentials added)

### ❌ Red Flags (DO NOT DEPLOY):
- Any service fails to start
- Database connection errors
- Security headers missing
- Arabic text not displaying
- Login failures for any role
- Critical errors in logs

---

## After Pilot Launch (Week 1)

### Daily Monitoring
- Check logs at 9 AM and 5 PM
- Verify backups succeeded
- Review user feedback
- Document any issues

### User Training
- Schedule training sessions for each role
- Provide user manuals (in `docs/user-manuals/`)
- Collect feedback on bilingual interface
- Address usability concerns

### Performance Monitoring
- Track response times
- Monitor resource usage (CPU, memory, disk)
- Review audit logs for patterns
- Adjust rate limits if needed

---

## Phase 2 Improvements (Weeks 3-4)

- Complete remaining UI translations (60%)
- Professional security audit
- High availability setup
- CI/CD pipeline
- Enterprise monitoring (Prometheus/Grafana)
- Performance optimizations
- Additional features based on feedback

---

**Document Version:** 1.0.0
**Last Updated:** 2025-11-05
**Classification:** 🔒 CONFIDENTIAL - Ministry of Oman Internal Use Only

**For detailed information, refer to:** `DEPLOYMENT_RUNBOOK.md`
