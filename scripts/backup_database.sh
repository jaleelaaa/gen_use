#!/bin/bash
# =================================================================
# FOLIO LMS - Automated Database Backup Script
# =================================================================
# This script performs automated PostgreSQL database backups
# Suitable for Ministry of Oman government deployment
#
# Features:
# - Compressed backups with timestamp
# - Automatic retention management
# - Logging
# - Error notifications
#
# Usage:
#   ./scripts/backup_database.sh
#
# Setup Cron Job (Daily at 2 AM):
#   0 2 * * * /path/to/scripts/backup_database.sh >> /var/log/folio-backup.log 2>&1
# =================================================================

# Exit on error
set -e

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="${PROJECT_ROOT}/backups"
LOG_FILE="${PROJECT_ROOT}/logs/backup.log"
RETENTION_DAYS=30  # Keep backups for 30 days

# Load environment variables from .env.production
if [ -f "${PROJECT_ROOT}/.env.production" ]; then
    export $(grep -v '^#' "${PROJECT_ROOT}/.env.production" | xargs)
fi

# Timestamp for backup file
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="${BACKUP_DIR}/folio_lms_backup_${TIMESTAMP}.sql.gz"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# ==================== FUNCTIONS ====================

log() {
    local message="$1"
    local level="${2:-INFO}"
    local timestamp=$(date +"%Y-%m-%d %H:%M:%S")
    echo "[${timestamp}] [${level}] ${message}" | tee -a "${LOG_FILE}"
}

error() {
    log "$1" "ERROR"
    echo -e "${RED}ERROR: $1${NC}" >&2
}

success() {
    log "$1" "SUCCESS"
    echo -e "${GREEN}SUCCESS: $1${NC}"
}

warning() {
    log "$1" "WARNING"
    echo -e "${YELLOW}WARNING: $1${NC}"
}

# ==================== PRE-FLIGHT CHECKS ====================

log "==================================================================="
log "FOLIO LMS Database Backup Started"
log "==================================================================="

# Check if running inside Docker container
if [ -f /.dockerenv ]; then
    log "Running inside Docker container"
    DB_HOST="postgres"
else
    log "Running on host machine"
    DB_HOST="${DB_HOST:-localhost}"
fi

# Create backup directory if it doesn't exist
if [ ! -d "${BACKUP_DIR}" ]; then
    mkdir -p "${BACKUP_DIR}"
    log "Created backup directory: ${BACKUP_DIR}"
fi

# Create logs directory if it doesn't exist
if [ ! -d "$(dirname "${LOG_FILE}")" ]; then
    mkdir -p "$(dirname "${LOG_FILE}")"
fi

# Check required tools
if ! command -v pg_dump &> /dev/null; then
    error "pg_dump not found. Please install PostgreSQL client tools."
    exit 1
fi

if ! command -v gzip &> /dev/null; then
    error "gzip not found. Please install gzip."
    exit 1
fi

# Verify environment variables
if [ -z "${POSTGRES_USER}" ] || [ -z "${POSTGRES_DB}" ]; then
    error "Required environment variables POSTGRES_USER and POSTGRES_DB not set."
    error "Please ensure .env.production is configured correctly."
    exit 1
fi

log "Pre-flight checks passed"

# ==================== BACKUP DATABASE ====================

log "Starting database backup..."
log "Database: ${POSTGRES_DB}"
log "User: ${POSTGRES_USER}"
log "Backup file: ${BACKUP_FILE}"

# Set password for pg_dump
export PGPASSWORD="${POSTGRES_PASSWORD}"

# Perform backup with compression
if pg_dump -h "${DB_HOST}" -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" \
    --clean --if-exists --verbose \
    --format=plain \
    --no-owner --no-privileges \
    2>> "${LOG_FILE}" | gzip > "${BACKUP_FILE}"; then

    # Get backup file size
    BACKUP_SIZE=$(du -h "${BACKUP_FILE}" | cut -f1)
    success "Database backup completed successfully"
    log "Backup size: ${BACKUP_SIZE}"
else
    error "Database backup failed"
    rm -f "${BACKUP_FILE}"  # Remove incomplete backup
    exit 1
fi

# Clear password from environment
unset PGPASSWORD

# ==================== VERIFY BACKUP ====================

log "Verifying backup integrity..."

if gzip -t "${BACKUP_FILE}" 2>&1 | tee -a "${LOG_FILE}"; then
    success "Backup file integrity verified"
else
    error "Backup file is corrupted"
    exit 1
fi

# Check minimum backup size (should be at least 1KB for empty database)
MIN_SIZE=1024  # 1KB in bytes
ACTUAL_SIZE=$(stat -c%s "${BACKUP_FILE}" 2>/dev/null || stat -f%z "${BACKUP_FILE}" 2>/dev/null)

if [ "${ACTUAL_SIZE}" -lt "${MIN_SIZE}" ]; then
    error "Backup file is too small (${ACTUAL_SIZE} bytes). Backup may be incomplete."
    exit 1
fi

# ==================== CLEANUP OLD BACKUPS ====================

log "Cleaning up old backups (retention: ${RETENTION_DAYS} days)..."

# Count backups before cleanup
BACKUP_COUNT_BEFORE=$(find "${BACKUP_DIR}" -name "folio_lms_backup_*.sql.gz" -type f | wc -l)

# Delete backups older than retention period
find "${BACKUP_DIR}" -name "folio_lms_backup_*.sql.gz" -type f -mtime +${RETENTION_DAYS} -delete 2>&1 | tee -a "${LOG_FILE}"

# Count backups after cleanup
BACKUP_COUNT_AFTER=$(find "${BACKUP_DIR}" -name "folio_lms_backup_*.sql.gz" -type f | wc -l)
DELETED_COUNT=$((BACKUP_COUNT_BEFORE - BACKUP_COUNT_AFTER))

if [ "${DELETED_COUNT}" -gt 0 ]; then
    log "Deleted ${DELETED_COUNT} old backup(s)"
else
    log "No old backups to delete"
fi

log "Current backup count: ${BACKUP_COUNT_AFTER}"

# ==================== SUMMARY ====================

log "==================================================================="
success "Backup completed successfully!"
log "==================================================================="
log "Backup file: ${BACKUP_FILE}"
log "Backup size: ${BACKUP_SIZE}"
log "Total backups: ${BACKUP_COUNT_AFTER}"
log "Next backup: Tomorrow at 2:00 AM (if cron configured)"
log "==================================================================="

# ==================== OPTIONAL: REMOTE BACKUP ====================

# Uncomment and configure for remote backup to AWS S3, Azure Blob, etc.
# if command -v aws &> /dev/null; then
#     log "Uploading backup to AWS S3..."
#     aws s3 cp "${BACKUP_FILE}" "s3://your-bucket/folio-backups/" \
#         --storage-class STANDARD_IA \
#         --server-side-encryption AES256
#     if [ $? -eq 0 ]; then
#         success "Backup uploaded to S3"
#     else
#         warning "Failed to upload backup to S3"
#     fi
# fi

exit 0
