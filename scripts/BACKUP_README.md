# Database Backup Setup Guide

## Automated Backup Script

The `backup_database.sh` script provides automated PostgreSQL database backups for FOLIO LMS.

### Features
- ✅ Compressed backups with timestamps
- ✅ Automatic retention management (30 days)
- ✅ Integrity verification
- ✅ Detailed logging
- ✅ Error handling

### Manual Backup

```bash
# Run backup manually
./scripts/backup_database.sh
```

### Automated Backup with Cron

**Setup daily backups at 2:00 AM:**

```bash
# Edit crontab
crontab -e

# Add this line:
0 2 * * * /path/to/Library-Management-Project/lbs-agen-use/scripts/backup_database.sh >> /var/log/folio-backup.log 2>&1
```

**For Docker deployment:**

```bash
# Inside backend container
docker exec -it folio-lms-backend-prod sh
crontab -e

# Add:
0 2 * * * /app/scripts/backup_database.sh >> /app/logs/backup.log 2>&1
```

### Backup Locations

- **Backups stored in:** `./backups/`
- **Logs stored in:** `./logs/backup.log`
- **Retention period:** 30 days (configurable in script)

### Backup File Format

```
folio_lms_backup_YYYYMMDD_HHMMSS.sql.gz
Example: folio_lms_backup_20251105_020000.sql.gz
```

### Restore from Backup

```bash
# Decompress and restore
gunzip -c backups/folio_lms_backup_20251105_020000.sql.gz | \
    psql -h localhost -U folio_admin_prod -d folio_lms_production

# Or with Docker:
gunzip -c backups/folio_lms_backup_20251105_020000.sql.gz | \
    docker exec -i folio-lms-postgres-prod psql -U folio_admin_prod -d folio_lms_production
```

### Remote Backup (Optional)

Uncomment the S3 upload section in the script and configure:

```bash
# Install AWS CLI
apt-get install awscli

# Configure AWS credentials
aws configure

# Script will automatically upload to S3 after local backup
```

### Monitoring

Check backup status:

```bash
# View backup log
tail -f logs/backup.log

# List all backups
ls -lh backups/

# Check backup count
ls backups/folio_lms_backup_*.sql.gz | wc -l
```

### Troubleshooting

**Issue: pg_dump not found**
```bash
# Install PostgreSQL client
apt-get install postgresql-client
```

**Issue: Permission denied**
```bash
# Make script executable
chmod +x scripts/backup_database.sh
```

**Issue: Backup fails with authentication error**
```bash
# Verify .env.production has correct credentials
grep POSTGRES scripts/.env.production
```

### Government Compliance

For Ministry deployment:
- ✅ Backups retained for 30 days minimum
- ✅ Compressed to save storage space
- ✅ Integrity verification after each backup
- ✅ Detailed audit logging
- ⚠️ **Configure off-site backup** for disaster recovery
- ⚠️ **Encrypt sensitive backups** if storing remotely

### Configuration

Edit `scripts/backup_database.sh` to customize:
- `RETENTION_DAYS`: How long to keep backups (default: 30)
- `BACKUP_DIR`: Where to store backups (default: ./backups)
- Remote backup settings (S3, Azure, etc.)
