# FOLIO LMS - Production Deployment Runbook
## Ministry of Oman - Government Deployment

**Version:** 1.0.0
**Last Updated:** 2025-11-05
**Environment:** Production
**Target:** Ministry of Oman Library Services

---

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [System Requirements](#system-requirements)
3. [Security Configuration](#security-configuration)
4. [Deployment Steps](#deployment-steps)
5. [Post-Deployment Verification](#post-deployment-verification)
6. [Rollback Procedures](#rollback-procedures)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)
9. [Emergency Contacts](#emergency-contacts)

---

## Pre-Deployment Checklist

### ✅ Security (CRITICAL)
- [ ] All default secrets changed in `.env.production`
- [ ] Run: `python scripts/validate_secrets.py` - Must pass with no errors
- [ ] Database password is strong (16+ characters, mixed case, numbers, symbols)
- [ ] SECRET_KEY is cryptographically secure (48+ characters)
- [ ] Elasticsearch password configured
- [ ] SMTP credentials configured (for Ministry email server)
- [ ] `.env.production` file permissions set to 600 (`chmod 600 .env.production`)
- [ ] `.env.production` is in `.gitignore` (verify: `git check-ignore .env.production`)

### ✅ Configuration
- [ ] `DEBUG=false` in `.env.production`
- [ ] `ENVIRONMENT=production` set
- [ ] Production domains configured in `BACKEND_CORS_ORIGINS`
- [ ] Frontend `VITE_API_URL` points to production backend
- [ ] Audit logging enabled (`ENABLE_AUDIT_LOGGING=true`)
- [ ] Automated backups configured (`BACKUP_ENABLED=true`)
- [ ] Ministry branding assets prepared (logo, seal)

### ✅ Bilingual Support (CRITICAL for Oman)
- [ ] react-i18next installed and configured
- [ ] Arabic translations complete for critical UI (~40% coverage minimum)
- [ ] RTL layout verified in browser (test with Arabic language selected)
- [ ] Language switcher functional
- [ ] Default language set to Arabic (`lng: 'ar'` in i18n config)
- [ ] Date formatting supports Arabic locale

### ✅ Infrastructure
- [ ] Production server meets minimum requirements (see below)
- [ ] Docker and Docker Compose installed
- [ ] SSL certificates obtained (for HTTPS)
- [ ] Domain DNS configured and pointing to server
- [ ] Firewall rules configured (ports 80, 443, 22)
- [ ] Backup storage configured (minimum 100GB)

### ✅ Database
- [ ] PostgreSQL 15 ready
- [ ] Database backup strategy tested
- [ ] Connection pooling configured
- [ ] Database indexes created (via migrations)

### ✅ Testing
- [ ] All 5 user roles tested (Administrator, Librarian, Circulation Staff, Cataloger, Patron)
- [ ] Critical workflows verified (check-out, check-in, user management)
- [ ] Language switching tested
- [ ] RTL layout tested
- [ ] Security headers verified (`curl -I https://your-domain/health`)
- [ ] Rate limiting tested
- [ ] CSRF protection verified

---

## System Requirements

### Minimum Server Specifications
- **CPU:** 4 cores (8 recommended)
- **RAM:** 8GB (16GB recommended)
- **Disk:** 100GB SSD (200GB+ recommended for growth)
- **Network:** 100 Mbps (1 Gbps recommended)
- **OS:** Ubuntu 22.04 LTS / RHEL 8+ / Debian 11+

### Software Requirements
- Docker 24.0+
- Docker Compose 2.0+
- OpenSSL (for SSL certificates)
- PostgreSQL Client Tools (for backup/restore)
- Git (for deployment)

### Port Requirements
- **80 (HTTP):** Frontend (redirect to HTTPS)
- **443 (HTTPS):** Frontend (production)
- **8000:** Backend API (internal only, proxied through frontend)
- **5432:** PostgreSQL (internal only)
- **6379:** Redis (internal only)
- **9200:** Elasticsearch (internal only)
- **22:** SSH (for administration)

---

## Security Configuration

### 1. Generate Production Secrets

```bash
# Generate strong SECRET_KEY
python -c "import secrets; print('SECRET_KEY=' + secrets.token_urlsafe(48))"

# Generate database password
python -c "import secrets, string; chars = string.ascii_letters + string.digits + '@#$%^&*()_+-='; print('DB_PASSWORD=' + ''.join(secrets.choice(chars) for _ in range(32)))"

# Generate Elasticsearch password
python -c "import secrets, string; chars = string.ascii_letters + string.digits + '@#$%^&*()_+-='; print('ES_PASSWORD=' + ''.join(secrets.choice(chars) for _ in range(24)))"
```

### 2. Update `.env.production`

Edit `.env.production` and replace ALL `CHANGE-THIS` markers with actual values:

```bash
# Review and update
nano .env.production

# Validate secrets (MUST PASS)
python scripts/validate_secrets.py
```

### 3. Configure SSL/TLS Certificates

```bash
# Option 1: Let's Encrypt (Recommended for production)
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d library.ministry.om

# Option 2: Use Ministry-provided certificates
# Copy certificates to ssl/ directory
mkdir -p ssl
cp /path/to/ministry-cert.pem ssl/cert.pem
cp /path/to/ministry-key.pem ssl/key.pem
chmod 600 ssl/key.pem
```

### 4. Update nginx.conf for HTTPS

Uncomment HTTPS server block in `frontend/nginx.conf`:

```nginx
server {
    listen 443 ssl http2;
    server_name library.ministry.om;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # ... rest of configuration
}
```

---

## Deployment Steps

### Step 1: Prepare Server

```bash
# Connect to production server
ssh admin@production-server.ministry.om

# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo apt install docker-compose-plugin -y

# Logout and login to apply docker group
exit
ssh admin@production-server.ministry.om
```

### Step 2: Deploy Application

```bash
# Clone repository (or upload via SCP)
git clone https://github.com/ministry/folio-lms.git
cd folio-lms

# Copy production environment file
cp .env.production.template .env.production

# Edit with Ministry-specific configuration
nano .env.production

# Validate secrets BEFORE deployment
python scripts/validate_secrets.py
```

Expected output:
```
[PASS] VALIDATION PASSED - Configuration is production-ready
```

### Step 3: Build and Start Services

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build --no-cache

# Start services
docker-compose -f docker-compose.prod.yml up -d

# Watch logs for startup
docker-compose -f docker-compose.prod.yml logs -f
```

Wait for:
```
folio-lms-backend-prod    | Database initialized!
folio-lms-backend-prod    | Elasticsearch initialized!
folio-lms-backend-prod    | WebSocket service initialized!
folio-lms-backend-prod    | Uvicorn running on http://0.0.0.0:8000
```

### Step 4: Initialize Database

```bash
# Database migrations are auto-run on startup
# If needed to run manually:
docker-compose -f docker-compose.prod.yml exec backend alembic upgrade head

# Seed initial data (roles, permissions, demo users)
docker-compose -f docker-compose.prod.yml exec backend python -m app.db.init_db
```

### Step 5: Create Admin User

```bash
# Connect to backend container
docker-compose -f docker-compose.prod.yml exec backend python

# In Python shell:
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.core.security import get_password_hash
import asyncio
import uuid

async def create_admin():
    async with AsyncSessionLocal() as db:
        admin = User(
            id=uuid.uuid4(),
            username="ministry_admin",
            email="admin@ministry.om",
            hashed_password=get_password_hash("CHANGE_THIS_SECURE_PASSWORD"),
            first_name="Ministry",
            last_name="Administrator",
            user_type="staff",
            active=True,
            tenant_id=uuid.UUID("9b5ecf62-db2a-40d0-958a-e08bb555636d")  # From seed
        )
        db.add(admin)
        await db.commit()
        print(f"Admin created: {admin.username}")

asyncio.run(create_admin())
exit()
```

---

## Post-Deployment Verification

### 1. Health Checks

```bash
# Backend health
curl https://library.ministry.om/api/v1/health
# Expected: {"status":"healthy"}

# Frontend health
curl https://library.ministry.om/health
# Expected: healthy

# Metrics endpoint
curl https://library.ministry.om/api/v1/metrics
# Expected: JSON with system stats
```

### 2. Security Headers Verification

```bash
# Check security headers
curl -I https://library.ministry.om/

# Must include:
# X-Frame-Options: DENY
# X-Content-Type-Options: nosniff
# Strict-Transport-Security: max-age=31536000
# Content-Security-Policy: ...
# X-XSS-Protection: 1; mode=block
```

### 3. Test User Login

1. Open browser: `https://library.ministry.om`
2. Language should default to Arabic
3. Login with test credentials:
   - **Admin:** `admin` / `Admin@123`
   - **Patron:** `patron` / `Patron@123`
4. Verify Arabic RTL layout
5. Switch to English and verify LTR layout
6. Test navigation in both languages

### 4. Database Connectivity

```bash
# Check database connections
docker-compose -f docker-compose.prod.yml exec postgres psql -U folio_admin_prod -d folio_lms_production -c "SELECT COUNT(*) FROM users;"
```

### 5. Test Backup

```bash
# Run manual backup
./scripts/backup_database.sh

# Verify backup file created
ls -lh backups/
# Should see: folio_lms_backup_YYYYMMDD_HHMMSS.sql.gz
```

---

## Rollback Procedures

### Emergency Rollback (< 30 minutes)

```bash
# Stop current deployment
docker-compose -f docker-compose.prod.yml down

# Restore from backup
gunzip -c backups/folio_lms_backup_YYYYMMDD_HHMMSS.sql.gz | \
    docker-compose -f docker-compose.prod.yml exec -T postgres \
    psql -U folio_admin_prod -d folio_lms_production

# Start previous version
git checkout previous-release-tag
docker-compose -f docker-compose.prod.yml up -d

# Verify services
docker-compose -f docker-compose.prod.yml ps
```

### Gradual Rollback (Planned)

1. Enable maintenance mode (display message to users)
2. Stop accepting new connections
3. Complete in-flight transactions
4. Stop services
5. Restore database from backup
6. Deploy previous version
7. Verify functionality
8. Disable maintenance mode

---

## Monitoring & Maintenance

### Daily Checks

```bash
# Check service status
docker-compose -f docker-compose.prod.yml ps

# Check logs for errors
docker-compose -f docker-compose.prod.yml logs --tail=100 backend | grep -i error

# Verify backup ran
ls -lht backups/ | head -n 5

# Check disk space
df -h

# Check system resources
docker stats --no-stream
```

### Weekly Maintenance

```bash
# Review audit logs
tail -n 1000 logs/audit.log | grep -i "error\|warning"

# Check for security updates
sudo apt update && sudo apt list --upgradable

# Prune old Docker images
docker image prune -a -f

# Review backup count (should have 30 days worth)
ls backups/ | wc -l
```

### Monthly Tasks

- Review user accounts (inactive, locked)
- Database performance analysis
- Update SSL certificates (if needed)
- Security patch updates
- Performance tuning
- Capacity planning review

### Automated Monitoring Setup

```bash
# Setup cron for automated backups (2 AM daily)
crontab -e

# Add:
0 2 * * * /path/to/lbs-agen-use/scripts/backup_database.sh >> /var/log/folio-backup.log 2>&1

# Setup disk space monitoring
0 6 * * * df -h | grep -E "/$|/var" | awk '{if ($5+0 > 80) print $0}' | mail -s "Disk Space Warning" admin@ministry.om
```

---

## Troubleshooting

### Issue: Backend won't start

**Symptoms:** Container exits immediately
**Check:**
```bash
docker-compose -f docker-compose.prod.yml logs backend
```

**Common causes:**
- Database connection failed (check DATABASE_URL)
- Elasticsearch not ready (wait for health check)
- Invalid SECRET_KEY (check .env.production)

**Solution:**
```bash
# Check environment variables
docker-compose -f docker-compose.prod.yml config | grep -A 20 backend

# Verify database connectivity
docker-compose -f docker-compose.prod.yml exec postgres pg_isready
```

### Issue: Frontend shows blank page

**Symptoms:** White screen, no content
**Check:**
```bash
# Browser console for errors
# Check nginx logs
docker-compose -f docker-compose.prod.yml logs frontend
```

**Common causes:**
- API URL misconfigured
- CORS errors
- Build failed

**Solution:**
```bash
# Rebuild frontend
docker-compose -f docker-compose.prod.yml build --no-cache frontend
docker-compose -f docker-compose.prod.yml up -d frontend
```

### Issue: Arabic text not displaying correctly

**Symptoms:** Boxes or question marks instead of Arabic text
**Solution:**
1. Clear browser cache
2. Verify font-family includes Arabic fonts
3. Check `document.documentElement.dir` is set to 'rtl'

### Issue: Rate limiting errors (429)

**Symptoms:** "Rate limit exceeded" errors
**Solution:**
```bash
# Temporarily increase limits in .env.production
RATE_LIMIT_API=200  # Double from 100

# Restart backend
docker-compose -f docker-compose.prod.yml restart backend
```

### Issue: Database backup fails

**Symptoms:** Backup script exits with error
**Check:**
```bash
cat logs/backup.log
```

**Common causes:**
- Disk full (check: `df -h`)
- Permission denied (check: `ls -l backups/`)
- Database credentials wrong

**Solution:**
```bash
# Test database connection
docker-compose -f docker-compose.prod.yml exec postgres \
    psql -U folio_admin_prod -d folio_lms_production -c "SELECT 1;"
```

---

## Emergency Contacts

### Technical Support
- **System Administrator:** admin@ministry.om
- **Database Admin:** dba@ministry.om
- **Network Team:** network@ministry.om
- **Security Team:** security@ministry.om

### Escalation
1. **Level 1:** IT Help Desk - helpdesk@ministry.om
2. **Level 2:** Systems Team Lead
3. **Level 3:** IT Director
4. **Level 4:** Ministry CIO

### Vendor Support
- **FOLIO Support:** support@folio.org
- **Infrastructure Provider:** [Cloud provider contact]

---

## Known Limitations (Phase 1)

### Accepted for Initial Deployment
- ❕ UI translations: ~40% coverage (critical sections translated)
- ❕ Some email templates remain English
- ❕ PDF reports may display English labels
- ❕ Basic monitoring only (Prometheus/Grafana planned for Phase 2)
- ❕ Single-instance deployment (HA planned for Phase 2)
- ❕ No CI/CD pipeline (manual deployment)

### Planned for Phase 2 (2-3 weeks post-launch)
- Complete UI translations (remaining 60%)
- Enterprise monitoring (Prometheus, Grafana)
- High availability setup (load balancing)
- CI/CD automation
- Advanced reporting features
- Performance optimizations

---

## Post-Launch Success Criteria

### Week 1
- ✅ Zero critical bugs
- ✅ < 2 second average response time
- ✅ 99%+ uptime
- ✅ Daily backups successful
- ✅ All 5 user roles functional
- ✅ Language switching working

### Month 1
- ✅ User training completed
- ✅ 100+ active users
- ✅ User satisfaction > 80%
- ✅ Zero security incidents
- ✅ Performance within SLA

---

**Document Status:** Production Ready
**Approval Required:** Ministry IT Director
**Revision History:**
- v1.0.0 (2025-11-05): Initial production release

---

**🔒 CONFIDENTIAL - Ministry of Oman Internal Use Only**
