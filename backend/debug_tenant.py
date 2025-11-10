"""Debug tenant validation"""
import requests
import json

BASE_URL = "http://localhost:8000/api/v1"

# Login
print("Logging in as admin...")
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={"username": "admin", "password": "Admin@123"}
)
token = response.json()["access_token"]

# Decode token to see tenant_id
import base64
token_parts = token.split('.')
payload = json.loads(base64.b64decode(token_parts[1] + '=='))
print(f"\nToken payload: {json.dumps(payload, indent=2)}")

# Get user info
user_response = requests.get(
    f"{BASE_URL}/auth/me",
    headers={"Authorization": f"Bearer {token}"}
)
user_data = user_response.json()
print(f"\nUser data:")
print(f"  - username: {user_data.get('username')}")
print(f"  - tenant_id from user: {user_data.get('tenant_id')}")

# Get list of tenants
print("\nQuerying database for tenant info...")
exec_response = requests.get(
    f"{BASE_URL}/users/",
    headers={"Authorization": f"Bearer {token}"}
)
print(f"Query without header: {exec_response.status_code}")

# Now try with explicit header using the tenant ID from JWT
tenant_id_from_token = payload.get('tenant_id')
print(f"\nTrying with X-Tenant-ID header: {tenant_id_from_token}")
tenant_response = requests.get(
    f"{BASE_URL}/users/",
    headers={
        "Authorization": f"Bearer {token}",
        "X-Tenant-ID": tenant_id_from_token
    }
)
print(f"Query with header: {tenant_response.status_code}")
if tenant_response.status_code != 200:
    print(f"Response: {tenant_response.text}")

# Try with string "default"
print(f"\nTrying with X-Tenant-ID header: 'default'")
tenant_response2 = requests.get(
    f"{BASE_URL}/users/",
    headers={
        "Authorization": f"Bearer {token}",
        "X-Tenant-ID": "default"
    }
)
print(f"Query with 'default': {tenant_response2.status_code}")
if tenant_response2.status_code != 200:
    print(f"Response: {tenant_response2.text}")
