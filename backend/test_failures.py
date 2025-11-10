"""Quick investigation of failed tests"""
import requests
import json

BASE_URL = "http://localhost:8000/api/v1"

# Test 1: Token Refresh
print("="*60)
print("TEST 1: Token Refresh")
print("="*60)

# Login to get refresh token
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={"username": "admin", "password": "Admin@123"}
)
print(f"Login status: {response.status_code}")
if response.status_code == 200:
    tokens = response.json()
    refresh_token = tokens["refresh_token"]
    print(f"Got refresh token: {refresh_token[:30]}...")

    # Try refresh as query parameter
    print("\nAttempting refresh (query parameter)...")
    refresh_response = requests.post(
        f"{BASE_URL}/auth/refresh",
        params={"refresh_token": refresh_token}
    )
    print(f"Refresh status: {refresh_response.status_code}")
    print(f"Response: {refresh_response.text[:200]}")

# Test 2: Get User by ID
print("\n" + "="*60)
print("TEST 2: Get User by ID")
print("="*60)

# Get admin token
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={"username": "admin", "password": "Admin@123"}
)
if response.status_code == 200:
    token = response.json()["access_token"]

    # Get users list to find an ID
    users_response = requests.get(
        f"{BASE_URL}/users/",
        headers={"Authorization": f"Bearer {token}"}
    )
    print(f"List users status: {users_response.status_code}")

    if users_response.status_code == 200:
        data = users_response.json()
        print(f"Response structure: {list(data.keys())}")

        if "data" in data and len(data["data"]) > 0:
            user_id = data["data"][0]["id"]
            print(f"Testing with user ID: {user_id}")

            # Try to get user by ID
            user_response = requests.get(
                f"{BASE_URL}/users/{user_id}",
                headers={"Authorization": f"Bearer {token}"}
            )
            print(f"Get user by ID status: {user_response.status_code}")
            print(f"Response: {user_response.text[:200]}")

# Test 3: Tenant Header Validation
print("\n" + "="*60)
print("TEST 3: Tenant Header Validation")
print("="*60)

# Get admin token
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={"username": "admin", "password": "Admin@123"}
)
if response.status_code == 200:
    token = response.json()["access_token"]

    # Try with explicit tenant header
    tenant_response = requests.get(
        f"{BASE_URL}/users/",
        headers={
            "Authorization": f"Bearer {token}",
            "X-Tenant-ID": "default"
        }
    )
    print(f"With X-Tenant-ID header status: {tenant_response.status_code}")
    print(f"Response: {tenant_response.text[:200]}")

    # Try without tenant header
    no_tenant_response = requests.get(
        f"{BASE_URL}/users/",
        headers={"Authorization": f"Bearer {token}"}
    )
    print(f"\nWithout tenant header status: {no_tenant_response.status_code}")
    print(f"Response: {no_tenant_response.text[:200]}")

print("\n" + "="*60)
print("INVESTIGATION COMPLETE")
print("="*60)
