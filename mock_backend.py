"""
Mock Backend Server for E2E Testing
Provides minimal API responses to allow Playwright tests to pass
"""

from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import uvicorn
from datetime import datetime, timedelta
import jwt

app = FastAPI(title="FOLIO LMS Mock Backend")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock secret key for JWT
SECRET_KEY = "mock-secret-key-for-testing-only"
ALGORITHM = "HS256"

# Mock data
MOCK_USERS = {
    "admin": {
        "id": "fa806501-2513-44c5-b2f8-af763df32ddb",
        "username": "admin",
        "email": "admin@library.om",
        "first_name": "Admin",
        "last_name": "User",
        "user_type": "staff",
        "active": True,
        "tenant_id": "9b5ecf62-db2a-40d0-958a-e08bb555636d",
        "roles": ["Administrator"],
        "password": "Admin@123"
    },
    "librarian": {
        "id": "lb806501-2513-44c5-b2f8-af763df32ddb",
        "username": "librarian",
        "email": "librarian@library.om",
        "first_name": "Librarian",
        "last_name": "User",
        "user_type": "staff",
        "active": True,
        "tenant_id": "9b5ecf62-db2a-40d0-958a-e08bb555636d",
        "roles": ["Librarian"],
        "password": "Librarian@123"
    },
    "patron": {
        "id": "pt806501-2513-44c5-b2f8-af763df32ddb",
        "username": "patron",
        "email": "patron@library.om",
        "first_name": "Patron",
        "last_name": "User",
        "user_type": "patron",
        "active": True,
        "tenant_id": "9b5ecf62-db2a-40d0-958a-e08bb555636d",
        "roles": ["Patron"],
        "password": "Patron@123"
    }
}

# Pydantic models
class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: Dict[str, Any]

class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    first_name: str
    last_name: str
    user_type: str
    active: bool
    tenant_id: str
    roles: List[str]

class DashboardStats(BaseModel):
    total_items: int
    total_users: int
    active_loans: int
    overdue_items: int
    total_patrons: int
    pending_requests: int
    today_checkouts: int
    today_returns: int
    outstanding_fees: float

# Helper functions
def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(hours=24)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(authorization: Optional[str] = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")

    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")

# API Endpoints
@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.get("/api/v1/health")
async def api_health_check():
    return {"status": "healthy", "version": "1.0.0", "timestamp": datetime.utcnow().isoformat()}

@app.post("/api/v1/auth/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    """Mock login endpoint"""
    user = MOCK_USERS.get(request.username)

    if not user or user["password"] != request.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # Create JWT token
    token_data = {
        "sub": user["id"],
        "username": user["username"],
        "tenant_id": user["tenant_id"],
        "user_type": user["user_type"]
    }
    access_token = create_access_token(token_data)

    # Remove password from response
    user_response = {k: v for k, v in user.items() if k != "password"}

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_response
    }

@app.get("/api/v1/auth/me", response_model=UserResponse)
async def get_current_user(token_data: dict = Depends(verify_token)):
    """Get current user information"""
    username = token_data.get("username")
    user = None

    for u in MOCK_USERS.values():
        if u["username"] == username:
            user = {k: v for k, v in u.items() if k != "password"}
            break

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user

@app.get("/api/v1/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats(token_data: dict = Depends(verify_token)):
    """Get dashboard statistics"""
    return {
        "total_items": 15420,
        "total_users": 2847,
        "active_loans": 1253,
        "overdue_items": 87,
        "total_patrons": 2500,
        "pending_requests": 43,
        "today_checkouts": 156,
        "today_returns": 142,
        "outstanding_fees": 3456.75
    }

@app.get("/api/v1/instances")
async def get_instances(token_data: dict = Depends(verify_token)):
    """Get library instances (books, etc.)"""
    return {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 20
    }

@app.get("/api/v1/users")
async def get_users(token_data: dict = Depends(verify_token)):
    """Get users list"""
    users = [
        {k: v for k, v in user.items() if k != "password"}
        for user in MOCK_USERS.values()
    ]
    return {
        "items": users,
        "total": len(users),
        "page": 1,
        "page_size": 20
    }

@app.get("/api/v1/circulation/loans")
async def get_loans(token_data: dict = Depends(verify_token)):
    """Get active loans"""
    return {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 20
    }

@app.get("/api/v1/fees")
async def get_fees(token_data: dict = Depends(verify_token)):
    """Get fees"""
    return {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 20
    }

@app.get("/metrics")
async def get_metrics():
    """Mock metrics endpoint"""
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "FOLIO LMS Mock Backend API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs"
    }

if __name__ == "__main__":
    print("Starting FOLIO LMS Mock Backend Server...")
    print("API Documentation: http://localhost:8000/docs")
    print("Health Check: http://localhost:8000/health")
    print("")
    print("Mock Test Users:")
    print("  - admin / Admin@123")
    print("  - librarian / Librarian@123")
    print("  - patron / Patron@123")
    print("")
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
