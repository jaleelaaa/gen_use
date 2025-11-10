#!/usr/bin/env python3
"""
Production Secrets Validation Script
=====================================
Ensures all default secrets have been changed before production deployment.
Run this before deploying to production.

Usage:
    python scripts/validate_secrets.py
"""

import os
import re
import sys
from pathlib import Path
from typing import List, Tuple

# ANSI color codes
RED = '\033[91m'
GREEN = '\033[92m'
YELLOW = '\033[93m'
BLUE = '\033[94m'
RESET = '\033[0m'
BOLD = '\033[1m'

# Dangerous default values that must be changed
DANGEROUS_DEFAULTS = [
    "CHANGE-THIS",
    "super-secret-key-change-in-production",
    "your-secret-key-min-32-characters-long",
    "folio_password",
    "your-email@example.com",
    "your-app-password",
    "Str0ng_P@ssw0rd_2024_M1n1stry",
    "Emai1_P@ssw0rd",
    "El@st1c_P@ss",
]

# Minimum lengths for critical secrets
MIN_SECRET_KEY_LENGTH = 32
MIN_PASSWORD_LENGTH = 16


def print_header():
    """Print validation header"""
    print(f"\n{BOLD}{BLUE}{'=' * 70}{RESET}")
    print(f"{BOLD}{BLUE}  FOLIO LMS - Production Secrets Validation{RESET}")
    print(f"{BOLD}{BLUE}{'=' * 70}{RESET}\n")


def print_error(message: str):
    """Print error message"""
    print(f"{RED}[X] ERROR: {message}{RESET}")


def print_warning(message: str):
    """Print warning message"""
    print(f"{YELLOW}[!] WARNING: {message}{RESET}")


def print_success(message: str):
    """Print success message"""
    print(f"{GREEN}[OK] {message}{RESET}")


def print_info(message: str):
    """Print info message"""
    print(f"{BLUE}[i] {message}{RESET}")


def check_env_file_exists(env_path: Path) -> bool:
    """Check if .env.production file exists"""
    if not env_path.exists():
        print_error(f".env.production file not found at {env_path}")
        print_info("Please copy .env.production template and configure it")
        return False
    return True


def load_env_file(env_path: Path) -> dict:
    """Load environment variables from .env file"""
    env_vars = {}
    try:
        with open(env_path, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                # Skip comments and empty lines
                if not line or line.startswith('#'):
                    continue
                # Parse KEY=VALUE
                if '=' in line:
                    key, value = line.split('=', 1)
                    env_vars[key.strip()] = value.strip()
    except Exception as e:
        print_error(f"Failed to read .env.production: {e}")
        return {}
    return env_vars


def validate_secret_key(secret_key: str) -> List[str]:
    """Validate SECRET_KEY strength"""
    issues = []

    if not secret_key:
        issues.append("SECRET_KEY is empty")
        return issues

    if len(secret_key) < MIN_SECRET_KEY_LENGTH:
        issues.append(f"SECRET_KEY too short ({len(secret_key)} chars, minimum {MIN_SECRET_KEY_LENGTH})")

    if any(default in secret_key for default in DANGEROUS_DEFAULTS):
        issues.append("SECRET_KEY contains default/example values - MUST BE CHANGED!")

    # Check complexity
    has_upper = any(c.isupper() for c in secret_key)
    has_lower = any(c.islower() for c in secret_key)
    has_digit = any(c.isdigit() for c in secret_key)
    has_special = any(c in '-_!@#$%^&*()+=[]{}|;:,.<>?/' for c in secret_key)

    if not (has_upper and has_lower and has_digit):
        issues.append("SECRET_KEY should contain uppercase, lowercase, and digits")

    return issues


def validate_password(password: str, field_name: str) -> List[str]:
    """Validate password strength"""
    issues = []

    if not password:
        issues.append(f"{field_name} is empty")
        return issues

    if len(password) < MIN_PASSWORD_LENGTH:
        issues.append(f"{field_name} too short ({len(password)} chars, minimum {MIN_PASSWORD_LENGTH})")

    if any(default in password for default in DANGEROUS_DEFAULTS):
        issues.append(f"{field_name} contains default/example values - MUST BE CHANGED!")

    # Check complexity
    has_upper = any(c.isupper() for c in password)
    has_lower = any(c.islower() for c in password)
    has_digit = any(c.isdigit() for c in password)
    has_special = any(c in '!@#$%^&*()_+-=[]{}|;:,.<>?/' for c in password)

    complexity_count = sum([has_upper, has_lower, has_digit, has_special])
    if complexity_count < 3:
        issues.append(f"{field_name} should contain at least 3 of: uppercase, lowercase, digits, special chars")

    return issues


def validate_configuration(env_vars: dict) -> Tuple[List[str], List[str], List[str]]:
    """
    Validate production configuration
    Returns: (errors, warnings, successes)
    """
    errors = []
    warnings = []
    successes = []

    # Check DEBUG is false
    if env_vars.get('DEBUG', '').lower() not in ['false', 'no', '0', '']:
        errors.append("DEBUG must be set to 'false' in production")
    else:
        successes.append("DEBUG is properly set to false")

    # Check ENVIRONMENT is production
    if env_vars.get('ENVIRONMENT', '').lower() != 'production':
        errors.append("ENVIRONMENT must be set to 'production'")
    else:
        successes.append("ENVIRONMENT is set to production")

    # Validate SECRET_KEY
    secret_key = env_vars.get('SECRET_KEY', '')
    secret_issues = validate_secret_key(secret_key)
    if secret_issues:
        errors.extend(secret_issues)
    else:
        successes.append("SECRET_KEY is strong and unique")

    # Validate database password
    db_password = env_vars.get('POSTGRES_PASSWORD', '')
    db_issues = validate_password(db_password, 'POSTGRES_PASSWORD')
    if db_issues:
        errors.extend(db_issues)
    else:
        successes.append("Database password is strong")

    # Validate SMTP password if configured
    smtp_password = env_vars.get('SMTP_PASSWORD', '')
    if smtp_password and smtp_password != 'CHANGE-THIS-Emai1_P@ssw0rd-CHANGE-THIS':
        smtp_issues = validate_password(smtp_password, 'SMTP_PASSWORD')
        if smtp_issues:
            warnings.extend(smtp_issues)
        else:
            successes.append("SMTP password is configured")
    else:
        warnings.append("SMTP_PASSWORD not configured - email notifications will fail")

    # Check CORS origins
    cors_origins = env_vars.get('BACKEND_CORS_ORIGINS', '')
    if 'localhost' in cors_origins.lower():
        warnings.append("BACKEND_CORS_ORIGINS contains localhost - update with production domains")
    elif cors_origins:
        successes.append("CORS origins configured for production")

    # Check SMTP configuration
    smtp_host = env_vars.get('SMTP_HOST', '')
    if 'gmail.com' in smtp_host.lower():
        warnings.append("Using Gmail SMTP - ensure you're using App Password, not regular password")

    # Check if SECRETS_CHANGED flag is set
    if env_vars.get('SECRETS_CHANGED', '').lower() != 'true':
        errors.append("SECRETS_CHANGED flag is not set to 'true' - indicates secrets may not have been changed")

    # Check for any remaining CHANGE-THIS markers
    change_this_found = []
    for key, value in env_vars.items():
        if 'CHANGE-THIS' in value:
            change_this_found.append(key)

    if change_this_found:
        errors.append(f"Found CHANGE-THIS markers in: {', '.join(change_this_found)}")

    # Validate Elasticsearch password if security enabled
    es_password = env_vars.get('ELASTICSEARCH_PASSWORD', '')
    if es_password and any(default in es_password for default in DANGEROUS_DEFAULTS):
        warnings.append("ELASTICSEARCH_PASSWORD contains default value")

    # Check audit logging is enabled
    if env_vars.get('ENABLE_AUDIT_LOGGING', '').lower() == 'true':
        successes.append("Audit logging is enabled")
    else:
        warnings.append("ENABLE_AUDIT_LOGGING not enabled - required for government compliance")

    # Check backup is enabled
    if env_vars.get('BACKUP_ENABLED', '').lower() == 'true':
        successes.append("Automated backups are enabled")
    else:
        warnings.append("BACKUP_ENABLED not set - automated backups recommended")

    return errors, warnings, successes


def main():
    """Main validation function"""
    print_header()

    # Find .env.production file
    project_root = Path(__file__).parent.parent
    env_path = project_root / '.env.production'

    print_info(f"Checking for .env.production at: {env_path}")

    if not check_env_file_exists(env_path):
        print(f"\n{RED}{BOLD}VALIDATION FAILED - Missing .env.production file{RESET}\n")
        return 1

    print_success("Found .env.production file")
    print()

    # Load environment variables
    env_vars = load_env_file(env_path)
    if not env_vars:
        print_error("Failed to load environment variables")
        return 1

    print_info(f"Loaded {len(env_vars)} configuration variables")
    print()

    # Run validation
    print(f"{BOLD}Running validation checks...{RESET}\n")
    errors, warnings, successes = validate_configuration(env_vars)

    # Print results
    if successes:
        print(f"\n{BOLD}{GREEN}[OK] PASSED CHECKS:{RESET}")
        for success in successes:
            print_success(success)

    if warnings:
        print(f"\n{BOLD}{YELLOW}[!] WARNINGS:{RESET}")
        for warning in warnings:
            print_warning(warning)

    if errors:
        print(f"\n{BOLD}{RED}[X] ERRORS (MUST FIX):{RESET}")
        for error in errors:
            print_error(error)

    # Final verdict
    print(f"\n{BOLD}{'=' * 70}{RESET}")
    if errors:
        print(f"{RED}{BOLD}[FAIL] VALIDATION FAILED - {len(errors)} ERROR(S) FOUND{RESET}")
        print(f"{RED}   Production deployment is BLOCKED until errors are fixed{RESET}")
        print(f"{BOLD}{'=' * 70}{RESET}\n")
        return 1
    elif warnings:
        print(f"{YELLOW}{BOLD}[WARN] VALIDATION PASSED WITH WARNINGS - {len(warnings)} WARNING(S){RESET}")
        print(f"{YELLOW}   Review warnings before production deployment{RESET}")
        print(f"{BOLD}{'=' * 70}{RESET}\n")
        return 0
    else:
        print(f"{GREEN}{BOLD}[PASS] VALIDATION PASSED - Configuration is production-ready{RESET}")
        print(f"{BOLD}{'=' * 70}{RESET}\n")
        return 0


if __name__ == '__main__':
    sys.exit(main())
