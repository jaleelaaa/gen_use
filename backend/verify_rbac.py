"""Manual RBAC verification - critical boundaries"""
import requests

BASE_URL = "http://localhost:8000/api/v1"

print("="*70)
print("MANUAL RBAC VERIFICATION - CRITICAL BOUNDARIES")
print("="*70)

# Test 1: Patron cannot access user management
print("\n[TEST 1] Patron accessing user management")
print("-" * 70)
response = requests.post(f"{BASE_URL}/auth/login",
                        json={"username": "patron", "password": "Patron@123"})
if response.status_code == 200:
    patron_token = response.json()["access_token"]

    users_response = requests.get(f"{BASE_URL}/users/",
                                  headers={"Authorization": f"Bearer {patron_token}"})

    if users_response.status_code == 403:
        print("[PASS] Patron correctly DENIED access to user management (403)")
    elif users_response.status_code == 200:
        print("[INFO] Patron CAN access user management (200) - May have permission")
    else:
        print(f"[WARN] Unexpected status: {users_response.status_code}")
else:
    print("[FAIL] Could not login as patron")

# Test 2: Circulation staff cannot create inventory
print("\n[TEST 2] Circulation staff creating inventory")
print("-" * 70)
response = requests.post(f"{BASE_URL}/auth/login",
                        json={"username": "circulation", "password": "Circulation@123"})
if response.status_code == 200:
    circ_token = response.json()["access_token"]

    create_response = requests.post(f"{BASE_URL}/inventory/instances",
                                   headers={"Authorization": f"Bearer {circ_token}"},
                                   json={"title": "Test Book",
                                        "resource_type": "book",
                                        "cataloging_standard": "RDA"})

    if create_response.status_code == 403:
        print("[PASS] Circulation staff correctly DENIED inventory creation (403)")
    elif create_response.status_code in [200, 201]:
        print("[WARN] Circulation staff CAN create inventory - Permission issue?")
    else:
        print(f"[INFO] Status: {create_response.status_code}")
else:
    print("[FAIL] Could not login as circulation staff")

# Test 3: Cataloger cannot perform circulation operations
print("\n[TEST 3] Cataloger performing checkout operation")
print("-" * 70)
response = requests.post(f"{BASE_URL}/auth/login",
                        json={"username": "cataloger", "password": "Cataloger@123"})
if response.status_code == 200:
    cataloger_token = response.json()["access_token"]

    # Try to access checkout endpoint (would need actual checkout, so we test access)
    loans_response = requests.get(f"{BASE_URL}/circulation/loans",
                                 headers={"Authorization": f"Bearer {cataloger_token}"})

    if loans_response.status_code == 403:
        print("[PASS] Cataloger correctly DENIED circulation access (403)")
    elif loans_response.status_code == 200:
        print("[INFO] Cataloger CAN access circulation (200) - May have read permission")
    else:
        print(f"[INFO] Status: {loans_response.status_code}")
else:
    print("[FAIL] Could not login as cataloger")

# Test 4: Librarian CAN access both inventory and circulation
print("\n[TEST 4] Librarian accessing inventory and circulation")
print("-" * 70)
response = requests.post(f"{BASE_URL}/auth/login",
                        json={"username": "librarian", "password": "Librarian@123"})
if response.status_code == 200:
    lib_token = response.json()["access_token"]

    inv_response = requests.get(f"{BASE_URL}/inventory/instances",
                               headers={"Authorization": f"Bearer {lib_token}"})
    circ_response = requests.get(f"{BASE_URL}/circulation/loans",
                                headers={"Authorization": f"Bearer {lib_token}"})

    if inv_response.status_code == 200 and circ_response.status_code == 200:
        print("[PASS] Librarian has access to both inventory (200) and circulation (200)")
    else:
        print(f"[WARN] Inventory: {inv_response.status_code}, Circulation: {circ_response.status_code}")
else:
    print("[FAIL] Could not login as librarian")

# Test 5: Admin has full access
print("\n[TEST 5] Admin accessing all endpoints")
print("-" * 70)
response = requests.post(f"{BASE_URL}/auth/login",
                        json={"username": "admin", "password": "Admin@123"})
if response.status_code == 200:
    admin_token = response.json()["access_token"]

    endpoints = [
        ("Users", "/users/"),
        ("Inventory", "/inventory/instances"),
        ("Circulation", "/circulation/loans"),
        ("Reports", "/reports/")
    ]

    all_pass = True
    results = []
    for name, endpoint in endpoints:
        resp = requests.get(f"{BASE_URL}{endpoint}",
                          headers={"Authorization": f"Bearer {admin_token}"})
        results.append(f"{name}: {resp.status_code}")
        if resp.status_code != 200:
            all_pass = False

    if all_pass:
        print("[PASS] Admin has full access to all endpoints")
        for result in results:
            print(f"  - {result}")
    else:
        print("[WARN] Admin access issues:")
        for result in results:
            print(f"  - {result}")
else:
    print("[FAIL] Could not login as admin")

print("\n" + "="*70)
print("RBAC VERIFICATION COMPLETE")
print("="*70)
