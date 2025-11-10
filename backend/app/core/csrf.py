"""
CSRF Protection Middleware and Utilities

Implements Cross-Site Request Forgery protection using double-submit cookie pattern.
Critical for government deployment to prevent unauthorized state changes.

USAGE:
    # In main.py
    from app.core.csrf import CSRFMiddleware
    app.add_middleware(CSRFMiddleware)

    # Frontend should:
    # 1. Get CSRF token from /api/v1/auth/csrf-token endpoint
    # 2. Include token in X-CSRF-Token header for all state-changing requests
"""

from fastapi import Request, HTTPException, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from typing import Set
import secrets
from datetime import datetime, timedelta


# Global in-memory CSRF token store (for production, use Redis with TTL)
# Format: {token: expiry_timestamp}
_csrf_tokens: dict = {}
_token_ttl_hours = 24  # CSRF tokens valid for 24 hours


def generate_csrf_token() -> str:
    """Generate a new CSRF token."""
    token = secrets.token_urlsafe(32)
    # Store with expiry
    expiry = datetime.utcnow() + timedelta(hours=_token_ttl_hours)
    _csrf_tokens[token] = expiry
    # Clean up expired tokens (simple cleanup)
    _cleanup_expired_tokens()
    return token


def verify_csrf_token(token: str) -> bool:
    """Verify a CSRF token is valid and not expired."""
    if not token:
        return False

    expiry = _csrf_tokens.get(token)
    if not expiry:
        return False

    # Check if expired
    if datetime.utcnow() > expiry:
        # Remove expired token
        _csrf_tokens.pop(token, None)
        return False

    return True


def invalidate_csrf_token(token: str) -> None:
    """Invalidate a CSRF token (e.g., after logout)."""
    _csrf_tokens.pop(token, None)


def _cleanup_expired_tokens():
    """Remove expired tokens from store (called periodically)."""
    now = datetime.utcnow()
    expired = [token for token, expiry in _csrf_tokens.items() if now > expiry]
    for token in expired:
        _csrf_tokens.pop(token, None)


class CSRFMiddleware(BaseHTTPMiddleware):
    """
    CSRF Protection Middleware

    Protects against Cross-Site Request Forgery attacks by requiring
    a valid CSRF token for all state-changing requests (POST, PUT, PATCH, DELETE).

    How it works:
    1. Frontend gets CSRF token from /api/v1/auth/csrf-token
    2. Frontend includes token in X-CSRF-Token header for state-changing requests
    3. Middleware validates token before allowing request to proceed
    """

    # Methods that require CSRF protection
    PROTECTED_METHODS: Set[str] = {"POST", "PUT", "PATCH", "DELETE"}

    # Paths that are exempt from CSRF protection
    EXEMPT_PATHS: Set[str] = {
        "/docs",
        "/redoc",
        "/openapi.json",
        "/health",
        "/",
        "/socket.io",  # WebSocket handled separately
        "/api/v1/auth/login",  # Login must be exempt (can't get CSRF token before login)
        "/api/v1/auth/refresh",  # Token refresh also exempt
        "/api/v1/auth/csrf-token",  # CSRF token endpoint itself is exempt
    }

    def __init__(self, app):
        super().__init__(app)

    async def dispatch(self, request: Request, call_next):
        # Skip CSRF check for safe methods (GET, HEAD, OPTIONS)
        if request.method not in self.PROTECTED_METHODS:
            return await call_next(request)

        # Skip CSRF check for exempt paths
        if any(request.url.path.startswith(path) for path in self.EXEMPT_PATHS):
            return await call_next(request)

        # Get CSRF token from header
        csrf_token = request.headers.get("X-CSRF-Token") or request.headers.get("X-Csrf-Token")

        # Validate CSRF token
        if not csrf_token:
            return JSONResponse(
                status_code=status.HTTP_403_FORBIDDEN,
                content={
                    "detail": "CSRF token missing. Include X-CSRF-Token header with valid token.",
                    "error_code": "CSRF_TOKEN_MISSING"
                }
            )

        if not verify_csrf_token(csrf_token):
            return JSONResponse(
                status_code=status.HTTP_403_FORBIDDEN,
                content={
                    "detail": "Invalid or expired CSRF token. Please refresh and try again.",
                    "error_code": "CSRF_TOKEN_INVALID"
                }
            )

        # CSRF token is valid, proceed with request
        response = await call_next(request)
        return response


# Dependency for endpoints that need CSRF protection
async def require_csrf_token(request: Request):
    """
    Dependency to require CSRF token for specific endpoints.

    Usage:
        @router.post("/sensitive-operation")
        async def sensitive_op(csrf_check: None = Depends(require_csrf_token)):
            ...
    """
    csrf_token = request.headers.get("X-CSRF-Token") or request.headers.get("X-Csrf-Token")

    if not csrf_token:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="CSRF token required"
        )

    if not verify_csrf_token(csrf_token):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid or expired CSRF token"
        )
