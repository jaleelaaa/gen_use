"""Test the GET /users/{user_id} fix"""
import requests
import json

BASE_URL = "http://localhost:8000/api/v1"

print("="*70)
print("TESTING GET /users/{user_id} FIX")
print("="*70)

# Login as admin
print("\n[1] Logging in as admin...")
response = requests.post(
    f"{BASE_URL}/auth/login",
    json={"username": "admin", "password": "Admin@123"}
)

if response.status_code != 200:
    print(f"[FAIL] Login failed: {response.status_code}")
    exit(1)

token = response.json()["access_token"]
print("[OK] Login successful")

# Get list of users to find IDs
print("\n[2] Getting list of users...")
users_response = requests.get(
    f"{BASE_URL}/users/",
    headers={"Authorization": f"Bearer {token}"}
)

if users_response.status_code != 200:
    print(f"[FAIL] Could not get user list: {users_response.status_code}")
    exit(1)

data = users_response.json()
print(f"[OK] Found {len(data['data'])} users")

# Test GET /users/{user_id} for all users
print("\n[3] Testing GET /users/{{user_id}} for all users...")
print("-" * 70)

test_results = []
for user in data['data']:
    user_id = user['id']
    username = user['username']

    user_response = requests.get(
        f"{BASE_URL}/users/{user_id}",
        headers={"Authorization": f"Bearer {token}"}
    )

    if user_response.status_code == 200:
        user_data = user_response.json()
        roles = user_data.get('roles', [])
        role_names = [r['display_name'] for r in roles] if roles else ['No roles']

        print(f"[PASS] {username:15} (ID: {user_id[:8]}...) - {', '.join(role_names)}")
        test_results.append((username, True, user_response.status_code))
    else:
        print(f"[FAIL] {username:15} (ID: {user_id[:8]}...) - Status: {user_response.status_code}")
        print(f"       Response: {user_response.text[:100]}")
        test_results.append((username, False, user_response.status_code))

# Test with a specific user ID to get detailed response
print("\n[4] Testing detailed response for first user...")
print("-" * 70)
first_user_id = data['data'][0]['id']
detailed_response = requests.get(
    f"{BASE_URL}/users/{first_user_id}",
    headers={"Authorization": f"Bearer {token}"}
)

if detailed_response.status_code == 200:
    user_detail = detailed_response.json()
    print(f"[OK] Got user details successfully")
    print(f"  - Username: {user_detail.get('username')}")
    print(f"  - Email: {user_detail.get('email')}")
    print(f"  - User Type: {user_detail.get('user_type')}")
    print(f"  - Active: {user_detail.get('active')}")
    print(f"  - Roles: {[r['display_name'] for r in user_detail.get('roles', [])]}")
    print(f"  - Has Addresses: {len(user_detail.get('addresses', [])) > 0}")
    print(f"  - Has Personal Info: {'personal' in user_detail}")
else:
    print(f"[FAIL] Status: {detailed_response.status_code}")
    print(f"Response: {detailed_response.text}")

# Summary
print("\n" + "="*70)
print("TEST SUMMARY")
print("="*70)
total = len(test_results)
passed = sum(1 for _, success, _ in test_results if success)
failed = total - passed

print(f"Total Users Tested: {total}")
print(f"Passed: {passed}")
print(f"Failed: {failed}")

if failed == 0:
    print("\n[SUCCESS] All tests passed! The bug is FIXED! \u2705")
else:
    print(f"\n[WARNING] {failed} test(s) failed")

print("="*70)
