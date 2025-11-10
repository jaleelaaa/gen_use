# Production Secrets Configuration Guide

## 🔐 Security Warning
**CRITICAL:** This guide contains information about production secrets management. Follow these steps carefully to ensure security.

## Files Created

1. **`.env.production`** - Backend production environment variables (⚠️ **SENSITIVE**)
2. **`frontend/.env.production`** - Frontend production environment variables
3. **`scripts/validate_secrets.py`** - Secrets validation script

## Quick Start

### 1. Review Generated Secrets

Strong cryptographically secure secrets have been automatically generated for:
- ✅ SECRET_KEY (JWT signing)
- ✅ POSTGRES_PASSWORD (Database)
- ✅ ELASTICSEARCH_PASSWORD

### 2. Configure Ministry-Specific Values

You MUST update these values in `.env.production`:

```bash
# SMTP Configuration - Get from Ministry IT
SMTP_HOST=smtp.ministry.om
SMTP_USERNAME=library-system@ministry.om
SMTP_PASSWORD=CONFIGURE_WITH_ACTUAL_MINISTRY_SMTP_PASSWORD

# CORS Origins - Your production domains
BACKEND_CORS_ORIGINS=["https://library.ministry.om","https://lms.ministry.om"]
```

And in `frontend/.env.production`:

```bash
# Frontend API URL
VITE_API_URL=https://api.library.ministry.om/api/v1
```

### 3. Validate Configuration

Before deployment, run the validation script:

```bash
python scripts/validate_secrets.py
```

This will check:
- ✅ All secrets are strong and unique
- ✅ No default/example values remain
- ✅ DEBUG is set to false
- ✅ ENVIRONMENT is set to production
- ✅ Required fields are configured

### 4. Secure the Files

```bash
# Verify .env.production is in .gitignore
git check-ignore .env.production
# Should output: .env.production

# NEVER commit these files
# They contain production secrets!
```

## Generated Secrets Summary

### 🔑 SECRET_KEY
- **Length:** 64 characters
- **Purpose:** JWT token signing
- **Status:** ✅ Generated securely
- **Action:** No change needed

### 🗄️ Database Password
- **Length:** 32 characters
- **Complexity:** Uppercase, lowercase, digits, special chars
- **Status:** ✅ Generated securely
- **Action:** No change needed

### 🔍 Elasticsearch Password
- **Length:** 24 characters
- **Status:** ✅ Generated securely
- **Action:** No change needed

### 📧 SMTP Password
- **Status:** ⚠️ Placeholder
- **Action:** **MUST UPDATE** with actual Ministry SMTP credentials

## Security Checklist

Before deployment, ensure:

- [ ] `.env.production` file is NOT committed to git
- [ ] All CHANGE-THIS markers are removed
- [ ] SMTP credentials are configured
- [ ] Production domains are updated in CORS
- [ ] Frontend API URL points to production backend
- [ ] Validation script passes with no errors
- [ ] Secrets are stored securely (not in plain text on shared drives)
- [ ] Only authorized personnel have access to .env.production
- [ ] Backup of secrets is stored in secure vault (not on developer machines)

## Common Issues

### ❌ Validation Fails: "SMTP_PASSWORD not configured"
**Solution:** Update SMTP_PASSWORD with actual Ministry email password

### ❌ "CORS error" in browser console
**Solution:** Update BACKEND_CORS_ORIGINS with your actual production domain

### ❌ "Invalid token" errors
**Solution:** Ensure SECRET_KEY is same across all backend services (backend, celery-worker, celery-beat)

## Production Deployment

When deploying to production:

1. Copy `.env.production` to server
2. Rename it to `.env` on the server (or use as-is with docker-compose)
3. Ensure file permissions are restrictive: `chmod 600 .env.production`
4. Use environment variable injection for container orchestration (Kubernetes secrets, AWS Secrets Manager, etc.)

## Rotating Secrets

If secrets need to be rotated (security breach, scheduled rotation):

1. Generate new secrets:
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(48))"
   ```

2. Update `.env.production`

3. Run validation:
   ```bash
   python scripts/validate_secrets.py
   ```

4. Deploy updated configuration

5. Restart all services:
   ```bash
   docker-compose -f docker-compose.prod.yml down
   docker-compose -f docker-compose.prod.yml up -d
   ```

## Support

For security questions or issues:
1. Contact Ministry IT Security Team
2. Reference this README
3. Never share secrets via email/chat

---

**Last Updated:** 2025-11-05
**Created By:** Deployment Automation
**Security Level:** CONFIDENTIAL
