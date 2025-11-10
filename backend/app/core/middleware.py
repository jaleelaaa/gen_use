"""
Custom middleware for the application.
"""

from fastapi import Request, HTTPException, status
from starlette.middleware.base import BaseHTTPMiddleware
from app.core.config import settings
import time
import uuid
import logging
import json
from datetime import datetime


class TenantMiddleware(BaseHTTPMiddleware):
    """Middleware to handle multi-tenancy."""

    async def dispatch(self, request: Request, call_next):
        # Skip tenant checking for certain paths
        skip_paths = ["/docs", "/redoc", "/openapi.json", "/health", "/", "/api/v1/auth"]
        if any(request.url.path.startswith(path) for path in skip_paths):
            return await call_next(request)

        # Get tenant ID from header
        tenant_id = request.headers.get("X-Tenant-ID")

        if not tenant_id and settings.ENABLE_MULTI_TENANCY:
            tenant_id = settings.DEFAULT_TENANT

        # Store tenant_id in request state
        request.state.tenant_id = tenant_id

        response = await call_next(request)
        return response


class AuditMiddleware(BaseHTTPMiddleware):
    """
    Middleware to log all API requests for audit purposes.

    Logs structured JSON audit logs for government compliance.
    Critical for security monitoring and forensics.
    """

    def __init__(self, app):
        super().__init__(app)
        # Configure structured audit logger
        self.audit_logger = logging.getLogger("audit")
        self.audit_logger.setLevel(logging.INFO)

        # Only add handler if not already configured
        if not self.audit_logger.handlers:
            # Ensure logs directory exists
            import os
            os.makedirs("logs", exist_ok=True)

            handler = logging.FileHandler("logs/audit.log", encoding="utf-8")
            handler.setLevel(logging.INFO)
            # JSON formatter for structured logs
            formatter = logging.Formatter('%(message)s')
            handler.setFormatter(formatter)
            self.audit_logger.addHandler(handler)
            self.audit_logger.propagate = False

    async def dispatch(self, request: Request, call_next):
        # Generate request ID
        request_id = str(uuid.uuid4())
        request.state.request_id = request_id

        # Skip audit for health checks and docs
        skip_paths = ["/docs", "/redoc", "/openapi.json", "/health", "/favicon.ico"]
        if any(request.url.path.startswith(path) for path in skip_paths):
            return await call_next(request)

        # Record start time
        start_time = time.time()

        # Get user info from Authorization header if available
        user_id = None
        user_email = None
        try:
            auth_header = request.headers.get("Authorization")
            if auth_header and auth_header.startswith("Bearer "):
                token = auth_header.split(" ")[1]
                # Decode JWT to get user info (simple extraction)
                from app.core.security import decode_token
                try:
                    payload = decode_token(token)
                    user_id = payload.get("sub")
                except:
                    pass
        except:
            pass

        # Get client info
        client_ip = request.client.host if request.client else "unknown"
        user_agent = request.headers.get("user-agent", "unknown")

        # Process request
        response = await call_next(request)

        # Calculate processing time
        process_time = time.time() - start_time

        # Create structured audit log
        audit_entry = {
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "request_id": request_id,
            "event_type": "api_request",
            "severity": "INFO" if response.status_code < 400 else "WARNING" if response.status_code < 500 else "ERROR",
            "http_method": request.method,
            "path": request.url.path,
            "query_params": dict(request.query_params) if request.query_params else None,
            "status_code": response.status_code,
            "user_id": user_id,
            "tenant_id": getattr(request.state, "tenant_id", None),
            "client_ip": client_ip,
            "user_agent": user_agent,
            "process_time_seconds": round(process_time, 4),
            "environment": settings.ENVIRONMENT,
        }

        # Log as JSON for structured logging
        self.audit_logger.info(json.dumps(audit_entry))

        # Also log to console in development
        if settings.DEBUG:
            status_emoji = "[OK]" if response.status_code < 400 else "[WARN]" if response.status_code < 500 else "[ERR]"
            print(f"{status_emoji} {request.method} {request.url.path} - {response.status_code} ({process_time:.3f}s)")

        # Add headers
        response.headers["X-Request-ID"] = request_id
        response.headers["X-Process-Time"] = str(round(process_time, 4))

        return response
