@echo off
REM ============================================================================
REM Production Testing Script - Ministry of Oman Deployment (Windows)
REM Tests all critical functionality before pilot launch
REM ============================================================================

setlocal enabledelayedexpansion
set PASSED=0
set FAILED=0
set WARNINGS=0

echo =======================================================================
echo   FOLIO LMS - Production Testing Suite
echo   Ministry of Oman - Pilot Deployment Validation
echo =======================================================================
echo.

REM ============================================================================
REM 1. Service Health Checks
REM ============================================================================
echo 1. SERVICE HEALTH CHECKS
echo -----------------------------------------------------------------------

echo [TEST] Checking if services are running...
docker-compose -f docker-compose.prod.yml ps | findstr "Up" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] Docker services are running
    set /a PASSED+=1
) else (
    echo [FAIL] Docker services are not running
    set /a FAILED+=1
    echo Please start services: docker-compose -f docker-compose.prod.yml up -d
    exit /b 1
)

echo [TEST] Frontend health endpoint...
curl -s http://localhost/health | findstr "healthy" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] Frontend health check passed
    set /a PASSED+=1
) else (
    echo [FAIL] Frontend health check failed
    set /a FAILED+=1
)

echo [TEST] Backend health endpoint...
curl -s http://localhost/api/v1/health | findstr "healthy" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] Backend health check passed
    set /a PASSED+=1
) else (
    echo [FAIL] Backend health check failed
    set /a FAILED+=1
)

echo [TEST] Metrics endpoint...
curl -s http://localhost/api/v1/metrics | findstr "cpu_percent" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] Metrics endpoint working
    set /a PASSED+=1
) else (
    echo [FAIL] Metrics endpoint failed
    set /a FAILED+=1
)

echo.

REM ============================================================================
REM 2. Security Headers Verification
REM ============================================================================
echo 2. SECURITY HEADERS VERIFICATION
echo -----------------------------------------------------------------------

echo [TEST] Checking security headers...
curl -sI http://localhost/ > temp_headers.txt

findstr /i "X-Frame-Options" temp_headers.txt | findstr /i "DENY" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] X-Frame-Options: DENY present
    set /a PASSED+=1
) else (
    echo [FAIL] X-Frame-Options: DENY missing
    set /a FAILED+=1
)

findstr /i "X-Content-Type-Options" temp_headers.txt | findstr /i "nosniff" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] X-Content-Type-Options: nosniff present
    set /a PASSED+=1
) else (
    echo [FAIL] X-Content-Type-Options: nosniff missing
    set /a FAILED+=1
)

findstr /i "Content-Security-Policy" temp_headers.txt >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] CSP header present
    set /a PASSED+=1
) else (
    echo [FAIL] CSP header missing
    set /a FAILED+=1
)

del temp_headers.txt

echo.

REM ============================================================================
REM 3. Authentication Testing
REM ============================================================================
echo 3. AUTHENTICATION TESTING
echo -----------------------------------------------------------------------

echo [TEST] CSRF token endpoint...
curl -s http://localhost/api/v1/auth/csrf-token > temp_csrf.json
findstr "csrf_token" temp_csrf.json >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] CSRF token endpoint working
    set /a PASSED+=1
) else (
    echo [FAIL] CSRF token endpoint failed
    set /a FAILED+=1
)

del temp_csrf.json

echo [TEST] Login without CSRF should fail...
curl -s -w "%%{http_code}" -o temp_login.txt -X POST http://localhost/api/v1/auth/login -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"Admin@123\"}" > temp_code.txt
set /p LOGIN_CODE=<temp_code.txt

if "%LOGIN_CODE%"=="403" (
    echo [PASS] CSRF protection active got 403
    set /a PASSED+=1
) else (
    echo [FAIL] CSRF protection not working got %LOGIN_CODE%
    set /a FAILED+=1
)

del temp_login.txt temp_code.txt

echo.

REM ============================================================================
REM 4. Database Connection Test
REM ============================================================================
echo 4. DATABASE CONNECTION TEST
echo -----------------------------------------------------------------------

echo [TEST] Testing database connectivity...
docker-compose -f docker-compose.prod.yml exec -T postgres psql -U folio_admin_prod -d folio_lms_production -c "SELECT 1;" 2>nul | findstr "1 row" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [PASS] Database connection successful
    set /a PASSED+=1
) else (
    echo [FAIL] Database connection failed
    set /a FAILED+=1
)

echo.

REM ============================================================================
REM Test Summary
REM ============================================================================
echo =======================================================================
echo   TEST SUMMARY
echo =======================================================================
echo PASSED: %PASSED%
echo FAILED: %FAILED%
echo WARNINGS: %WARNINGS%
echo.

if %FAILED% EQU 0 (
    echo [OK] ALL CRITICAL TESTS PASSED
    echo System is ready for deployment!
    exit /b 0
) else if %FAILED% LEQ 2 (
    echo [WARN] SOME TESTS FAILED
    echo Review failures before deployment
    exit /b 1
) else (
    echo [ERROR] MULTIPLE CRITICAL FAILURES
    echo System NOT ready for deployment
    exit /b 2
)
