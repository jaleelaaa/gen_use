#!/bin/bash

###############################################################################
# Production Testing Script - Ministry of Oman Deployment
# Tests all critical functionality before pilot launch
###############################################################################

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test results counters
PASSED=0
FAILED=0
WARNINGS=0

# Log function
log_test() {
    echo -e "${BLUE}[TEST]${NC} $1"
}

log_pass() {
    echo -e "${GREEN}[PASS]${NC} $1"
    ((PASSED++))
}

log_fail() {
    echo -e "${RED}[FAIL]${NC} $1"
    ((FAILED++))
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
    ((WARNINGS++))
}

echo "======================================================================="
echo "  FOLIO LMS - Production Testing Suite"
echo "  Ministry of Oman - Pilot Deployment Validation"
echo "======================================================================="
echo ""

###############################################################################
# 1. Service Health Checks
###############################################################################
echo "1. SERVICE HEALTH CHECKS"
echo "-----------------------------------------------------------------------"

log_test "Checking if services are running..."
if docker-compose -f docker-compose.prod.yml ps | grep -q "Up"; then
    log_pass "Docker services are running"
else
    log_fail "Docker services are not running"
    echo "Please start services: docker-compose -f docker-compose.prod.yml up -d"
    exit 1
fi

log_test "Frontend health endpoint..."
if curl -s http://localhost/health | grep -q "healthy"; then
    log_pass "Frontend health check passed"
else
    log_fail "Frontend health check failed"
fi

log_test "Backend health endpoint..."
BACKEND_HEALTH=$(curl -s http://localhost/api/v1/health)
if echo "$BACKEND_HEALTH" | grep -q "healthy"; then
    log_pass "Backend health check passed"
else
    log_fail "Backend health check failed: $BACKEND_HEALTH"
fi

log_test "Metrics endpoint..."
METRICS=$(curl -s http://localhost/api/v1/metrics)
if echo "$METRICS" | grep -q "cpu_percent"; then
    log_pass "Metrics endpoint working"
else
    log_fail "Metrics endpoint failed"
fi

echo ""

###############################################################################
# 2. Security Headers Verification
###############################################################################
echo "2. SECURITY HEADERS VERIFICATION"
echo "-----------------------------------------------------------------------"

HEADERS=$(curl -sI http://localhost/)

log_test "X-Frame-Options header..."
if echo "$HEADERS" | grep -qi "X-Frame-Options.*DENY"; then
    log_pass "X-Frame-Options: DENY present"
else
    log_fail "X-Frame-Options: DENY missing"
fi

log_test "X-Content-Type-Options header..."
if echo "$HEADERS" | grep -qi "X-Content-Type-Options.*nosniff"; then
    log_pass "X-Content-Type-Options: nosniff present"
else
    log_fail "X-Content-Type-Options: nosniff missing"
fi

log_test "Strict-Transport-Security header..."
if echo "$HEADERS" | grep -qi "Strict-Transport-Security"; then
    log_pass "HSTS header present"
else
    log_warn "HSTS header missing (expected if not using HTTPS locally)"
fi

log_test "Content-Security-Policy header..."
if echo "$HEADERS" | grep -qi "Content-Security-Policy"; then
    log_pass "CSP header present"
else
    log_fail "CSP header missing"
fi

echo ""

###############################################################################
# 3. Authentication Testing
###############################################################################
echo "3. AUTHENTICATION TESTING"
echo "-----------------------------------------------------------------------"

log_test "CSRF token endpoint..."
CSRF_RESPONSE=$(curl -s http://localhost/api/v1/auth/csrf-token)
if echo "$CSRF_RESPONSE" | grep -q "csrf_token"; then
    log_pass "CSRF token endpoint working"
    CSRF_TOKEN=$(echo "$CSRF_RESPONSE" | grep -o '"csrf_token":"[^"]*"' | cut -d'"' -f4)
else
    log_fail "CSRF token endpoint failed"
fi

log_test "Login without CSRF (should fail)..."
LOGIN_NO_CSRF=$(curl -s -w "%{http_code}" -o /dev/null -X POST \
    http://localhost/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username":"admin","password":"Admin@123"}')

if [ "$LOGIN_NO_CSRF" = "403" ]; then
    log_pass "CSRF protection active (rejected login without token)"
else
    log_fail "CSRF protection not working (expected 403, got $LOGIN_NO_CSRF)"
fi

log_test "Login with CSRF token..."
if [ -n "$CSRF_TOKEN" ]; then
    LOGIN_RESPONSE=$(curl -s -X POST \
        http://localhost/api/v1/auth/login \
        -H "Content-Type: application/json" \
        -H "X-CSRF-Token: $CSRF_TOKEN" \
        -d '{"username":"admin","password":"Admin@123"}')

    if echo "$LOGIN_RESPONSE" | grep -q "access_token"; then
        log_pass "Login with CSRF token successful"
        ACCESS_TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)
    else
        log_fail "Login with CSRF token failed"
    fi
else
    log_warn "Skipping login test (no CSRF token)"
fi

echo ""

###############################################################################
# 4. Rate Limiting Test
###############################################################################
echo "4. RATE LIMITING TEST"
echo "-----------------------------------------------------------------------"

log_test "Sending 105 requests to test rate limit (100/min)..."
RATE_LIMIT_TRIGGERED=false

for i in {1..105}; do
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost/api/v1/health)
    if [ "$HTTP_CODE" = "429" ]; then
        RATE_LIMIT_TRIGGERED=true
        break
    fi
done

if [ "$RATE_LIMIT_TRIGGERED" = true ]; then
    log_pass "Rate limiting active (429 Too Many Requests triggered)"
else
    log_warn "Rate limiting not triggered (may need adjustment or more requests)"
fi

echo ""

###############################################################################
# 5. Audit Logging Check
###############################################################################
echo "5. AUDIT LOGGING VERIFICATION"
echo "-----------------------------------------------------------------------"

log_test "Checking if audit log file exists..."
if [ -f "logs/audit.log" ]; then
    log_pass "Audit log file exists"

    log_test "Checking audit log format (structured JSON)..."
    if tail -n 1 logs/audit.log | grep -q '"timestamp"'; then
        log_pass "Audit logs are structured JSON"
    else
        log_fail "Audit logs are not in JSON format"
    fi

    log_test "Checking if logs contain required fields..."
    LAST_LOG=$(tail -n 1 logs/audit.log)
    if echo "$LAST_LOG" | grep -q '"user_id"' && \
       echo "$LAST_LOG" | grep -q '"client_ip"' && \
       echo "$LAST_LOG" | grep -q '"http_method"'; then
        log_pass "Audit logs contain required fields"
    else
        log_warn "Audit logs may be missing some fields"
    fi
else
    log_fail "Audit log file not found at logs/audit.log"
fi

echo ""

###############################################################################
# 6. Database Connection Test
###############################################################################
echo "6. DATABASE CONNECTION TEST"
echo "-----------------------------------------------------------------------"

log_test "Testing database connectivity..."
DB_TEST=$(docker-compose -f docker-compose.prod.yml exec -T postgres \
    psql -U folio_admin_prod -d folio_lms_production -c "SELECT 1;" 2>&1)

if echo "$DB_TEST" | grep -q "1 row"; then
    log_pass "Database connection successful"
else
    log_fail "Database connection failed"
fi

log_test "Checking if seed data loaded..."
USER_COUNT=$(docker-compose -f docker-compose.prod.yml exec -T postgres \
    psql -U folio_admin_prod -d folio_lms_production \
    -t -c "SELECT COUNT(*) FROM users;" 2>&1 | tr -d ' ')

if [ "$USER_COUNT" -ge 5 ]; then
    log_pass "Seed data loaded ($USER_COUNT users found)"
else
    log_warn "Seed data may not be loaded (only $USER_COUNT users)"
fi

echo ""

###############################################################################
# 7. API Endpoints Test (with authentication)
###############################################################################
echo "7. API ENDPOINTS TEST"
echo "-----------------------------------------------------------------------"

if [ -n "$ACCESS_TOKEN" ]; then
    log_test "Testing authenticated dashboard endpoint..."
    DASHBOARD=$(curl -s \
        -H "Authorization: Bearer $ACCESS_TOKEN" \
        http://localhost/api/v1/dashboard/stats)

    if echo "$DASHBOARD" | grep -q "total_items\|total_users\|total_loans"; then
        log_pass "Dashboard API working"
    else
        log_fail "Dashboard API failed"
    fi

    log_test "Testing users endpoint..."
    USERS=$(curl -s \
        -H "Authorization: Bearer $ACCESS_TOKEN" \
        http://localhost/api/v1/users/?page=1&page_size=10)

    if echo "$USERS" | grep -q "items"; then
        log_pass "Users API working"
    else
        log_fail "Users API failed"
    fi
else
    log_warn "Skipping API tests (no access token)"
fi

echo ""

###############################################################################
# Test Summary
###############################################################################
echo "======================================================================="
echo "  TEST SUMMARY"
echo "======================================================================="
echo -e "${GREEN}PASSED:${NC} $PASSED"
echo -e "${RED}FAILED:${NC} $FAILED"
echo -e "${YELLOW}WARNINGS:${NC} $WARNINGS"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ ALL CRITICAL TESTS PASSED${NC}"
    echo "System is ready for deployment!"
    exit 0
elif [ $FAILED -le 2 ]; then
    echo -e "${YELLOW}⚠ SOME TESTS FAILED${NC}"
    echo "Review failures before deployment"
    exit 1
else
    echo -e "${RED}✗ MULTIPLE CRITICAL FAILURES${NC}"
    echo "System NOT ready for deployment"
    exit 2
fi
