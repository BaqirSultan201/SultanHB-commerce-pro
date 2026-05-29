#!/usr/bin/env python3
"""
Admin/CRM API Test Suite for Sultan HB Solutions
Tests all admin authentication and CRM endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Load base URL from environment
BASE_URL = "https://hb-commerce-pro.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

# Admin credentials from .env
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "SultanHB@2025"

# Global session to preserve cookies
session = requests.Session()
session_no_auth = requests.Session()

# Store test data
test_lead_id = None

def print_test_header(test_num, test_name):
    print(f"\n{'='*80}")
    print(f"TEST #{test_num}: {test_name}")
    print(f"{'='*80}")

def print_result(success, message):
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status}: {message}")
    return success

def test_1_login_wrong_creds():
    """Test 1: POST /api/admin/login with wrong credentials"""
    print_test_header(1, "Admin Login - Wrong Credentials")
    
    payload = {
        "username": "admin",
        "password": "wrong"
    }
    
    try:
        response = session_no_auth.post(
            f"{API_BASE}/admin/login",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 401:
            return print_result(False, f"Expected status 401, got {response.status_code}")
        
        data = response.json()
        
        if data.get('error') != 'Invalid credentials':
            return print_result(False, f"Expected error='Invalid credentials', got '{data.get('error')}'")
        
        return print_result(True, "Wrong credentials correctly rejected with 401")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_2_login_correct_creds():
    """Test 2: POST /api/admin/login with correct credentials"""
    print_test_header(2, "Admin Login - Correct Credentials")
    
    payload = {
        "username": ADMIN_USERNAME,
        "password": ADMIN_PASSWORD
    }
    
    try:
        response = session.post(
            f"{API_BASE}/admin/login",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        print(f"Cookies: {session.cookies.get_dict()}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        # Check for cookie
        if 'shb_admin' not in session.cookies:
            return print_result(False, "Cookie 'shb_admin' not set")
        
        print(f"✓ Cookie 'shb_admin' set: {session.cookies.get('shb_admin')}")
        
        return print_result(True, "Login successful with correct credentials and cookie set")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_3_admin_me_with_cookie():
    """Test 3: GET /api/admin/me with cookie"""
    print_test_header(3, "Admin Me - With Cookie")
    
    try:
        response = session.get(
            f"{API_BASE}/admin/me",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        if data.get('username') != 'admin':
            return print_result(False, f"Expected username='admin', got '{data.get('username')}'")
        
        return print_result(True, "Admin session verified successfully")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_4_admin_me_without_cookie():
    """Test 4: GET /api/admin/me without cookie"""
    print_test_header(4, "Admin Me - Without Cookie")
    
    try:
        response = session_no_auth.get(
            f"{API_BASE}/admin/me",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 401:
            return print_result(False, f"Expected status 401, got {response.status_code}")
        
        data = response.json()
        
        if data.get('error') != 'Unauthorized':
            return print_result(False, f"Expected error='Unauthorized', got '{data.get('error')}'")
        
        return print_result(True, "Unauthorized access correctly rejected")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_5_admin_stats():
    """Test 5: GET /api/admin/stats with cookie"""
    print_test_header(5, "Admin Stats - With Cookie")
    
    try:
        response = session.get(
            f"{API_BASE}/admin/stats",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text[:500]}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        # Verify required fields
        required_fields = ['total', 'new', 'contacted', 'inProgress', 'completed', 'timeline', 'services']
        missing = [f for f in required_fields if f not in data]
        if missing:
            return print_result(False, f"Missing required fields: {missing}")
        
        # Verify timeline structure (14 days)
        timeline = data.get('timeline', [])
        if not isinstance(timeline, list):
            return print_result(False, f"Timeline should be a list, got {type(timeline)}")
        
        if len(timeline) != 14:
            return print_result(False, f"Timeline should have 14 entries, got {len(timeline)}")
        
        # Verify timeline entries have 'd' and 'c' fields
        for entry in timeline:
            if 'd' not in entry or 'c' not in entry:
                return print_result(False, f"Timeline entry missing 'd' or 'c': {entry}")
        
        # Verify services structure
        services = data.get('services', [])
        if not isinstance(services, list):
            return print_result(False, f"Services should be a list, got {type(services)}")
        
        # Verify services entries have '_id' and 'count' fields
        for svc in services:
            if '_id' not in svc or 'count' not in svc:
                return print_result(False, f"Service entry missing '_id' or 'count': {svc}")
        
        print(f"✓ Stats: total={data['total']}, new={data['new']}, contacted={data['contacted']}, inProgress={data['inProgress']}, completed={data['completed']}")
        print(f"✓ Timeline: {len(timeline)} days")
        print(f"✓ Services: {len(services)} entries")
        
        return print_result(True, "Admin stats endpoint working correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_6_submit_fresh_contact():
    """Test 6: Submit a fresh contact via POST /api/contact"""
    print_test_header(6, "Submit Fresh Contact Lead")
    
    global test_lead_id
    
    payload = {
        "name": "CRM Test User",
        "email": "crm@test.com",
        "phone": "+44 7700 900000",
        "service": "Amazon Seller Services",
        "message": "This is a CRM test lead with adequate length."
    }
    
    try:
        response = session_no_auth.post(
            f"{API_BASE}/contact",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        if not data.get('id'):
            return print_result(False, "Missing 'id' field in response")
        
        test_lead_id = data['id']
        print(f"✓ Lead ID: {test_lead_id}")
        
        return print_result(True, f"Fresh contact lead submitted successfully: {test_lead_id}")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_7_honeypot_spam():
    """Test 7: Submit honeypot spam"""
    print_test_header(7, "Submit Honeypot Spam")
    
    payload = {
        "name": "Bot",
        "email": "b@b.com",
        "message": "spam content here",
        "hp": "http://spam.com"
    }
    
    try:
        response = session_no_auth.post(
            f"{API_BASE}/contact",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        if data.get('id') != 'noop':
            return print_result(False, f"Expected id='noop', got '{data.get('id')}'")
        
        return print_result(True, "Honeypot spam silently rejected with id='noop'")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_8_invalid_email():
    """Test 8: Submit invalid email"""
    print_test_header(8, "Submit Invalid Email")
    
    payload = {
        "name": "X",
        "email": "notanemail",
        "message": "valid message length"
    }
    
    try:
        response = session_no_auth.post(
            f"{API_BASE}/contact",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            return print_result(False, f"Expected status 400, got {response.status_code}")
        
        data = response.json()
        
        if data.get('error') != 'Invalid email':
            return print_result(False, f"Expected error='Invalid email', got '{data.get('error')}'")
        
        return print_result(True, "Invalid email correctly rejected")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_9_short_message():
    """Test 9: Submit too-short message"""
    print_test_header(9, "Submit Too-Short Message")
    
    payload = {
        "name": "X",
        "email": "a@b.com",
        "message": "hi"
    }
    
    try:
        response = session_no_auth.post(
            f"{API_BASE}/contact",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            return print_result(False, f"Expected status 400, got {response.status_code}")
        
        data = response.json()
        
        if data.get('error') != 'Message too short':
            return print_result(False, f"Expected error='Message too short', got '{data.get('error')}'")
        
        return print_result(True, "Too-short message correctly rejected")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_10_get_leads():
    """Test 10: GET /api/admin/leads with cookie"""
    print_test_header(10, "Get Admin Leads - All")
    
    try:
        response = session.get(
            f"{API_BASE}/admin/leads",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response (first 500 chars): {response.text[:500]}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if 'items' not in data:
            return print_result(False, "Missing 'items' field in response")
        
        items = data['items']
        
        if not isinstance(items, list):
            return print_result(False, f"Expected 'items' to be a list, got {type(items)}")
        
        print(f"✓ Total leads: {len(items)}")
        
        # Find the test lead from test 6
        if test_lead_id:
            found = False
            for item in items:
                if item.get('id') == test_lead_id:
                    found = True
                    print(f"✓ Found test lead: {item.get('name')} ({item.get('email')})")
                    
                    # Verify status is 'new'
                    if item.get('status') != 'new':
                        return print_result(False, f"Expected status='new', got '{item.get('status')}'")
                    
                    # Verify notes is empty string
                    if item.get('notes') != '':
                        return print_result(False, f"Expected notes='', got '{item.get('notes')}'")
                    
                    print(f"✓ Status: {item.get('status')}")
                    print(f"✓ Notes: '{item.get('notes')}'")
                    break
            
            if not found:
                return print_result(False, f"Test lead (ID: {test_lead_id}) not found in leads list")
        
        return print_result(True, f"Admin leads endpoint working - returned {len(items)} leads")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_11_get_leads_filtered():
    """Test 11: GET /api/admin/leads?status=new with cookie"""
    print_test_header(11, "Get Admin Leads - Filtered by Status")
    
    try:
        response = session.get(
            f"{API_BASE}/admin/leads?status=new",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response (first 500 chars): {response.text[:500]}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if 'items' not in data:
            return print_result(False, "Missing 'items' field in response")
        
        items = data['items']
        
        print(f"✓ Total 'new' leads: {len(items)}")
        
        # Verify all items have status='new'
        for item in items:
            if item.get('status') != 'new':
                return print_result(False, f"Found lead with status='{item.get('status')}', expected 'new'")
        
        return print_result(True, f"Status filter working - returned {len(items)} 'new' leads")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_12_search_leads():
    """Test 12: GET /api/admin/leads?q=CRM with cookie"""
    print_test_header(12, "Get Admin Leads - Search Query")
    
    try:
        response = session.get(
            f"{API_BASE}/admin/leads?q=CRM",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response (first 500 chars): {response.text[:500]}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if 'items' not in data:
            return print_result(False, "Missing 'items' field in response")
        
        items = data['items']
        
        print(f"✓ Search results: {len(items)} leads")
        
        # Verify the test lead from test 6 is found
        if test_lead_id:
            found = False
            for item in items:
                if item.get('id') == test_lead_id:
                    found = True
                    print(f"✓ Found test lead via search: {item.get('name')}")
                    break
            
            if not found:
                return print_result(False, f"Test lead (ID: {test_lead_id}) not found in search results for 'CRM'")
        
        return print_result(True, f"Search working - found {len(items)} leads matching 'CRM'")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_13_update_lead():
    """Test 13: PATCH /api/admin/leads/<id> with cookie"""
    print_test_header(13, "Update Lead - With Cookie")
    
    if not test_lead_id:
        return print_result(False, "No test lead ID available")
    
    payload = {
        "status": "contacted",
        "notes": "Called client on Monday"
    }
    
    try:
        response = session.patch(
            f"{API_BASE}/admin/leads/{test_lead_id}",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        # Verify the update by fetching the lead again
        verify_response = session.get(f"{API_BASE}/admin/leads", timeout=10)
        verify_data = verify_response.json()
        
        found = False
        for item in verify_data.get('items', []):
            if item.get('id') == test_lead_id:
                found = True
                if item.get('status') != 'contacted':
                    return print_result(False, f"Status not updated: expected 'contacted', got '{item.get('status')}'")
                if item.get('notes') != 'Called client on Monday':
                    return print_result(False, f"Notes not updated: expected 'Called client on Monday', got '{item.get('notes')}'")
                print(f"✓ Status updated to: {item.get('status')}")
                print(f"✓ Notes updated to: {item.get('notes')}")
                break
        
        if not found:
            return print_result(False, f"Lead not found after update")
        
        return print_result(True, "Lead updated successfully")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_14_update_lead_no_auth():
    """Test 14: PATCH /api/admin/leads/<id> without cookie"""
    print_test_header(14, "Update Lead - Without Cookie")
    
    if not test_lead_id:
        return print_result(False, "No test lead ID available")
    
    payload = {
        "status": "completed",
        "notes": "Unauthorized attempt"
    }
    
    try:
        response = session_no_auth.patch(
            f"{API_BASE}/admin/leads/{test_lead_id}",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 401:
            return print_result(False, f"Expected status 401, got {response.status_code}")
        
        data = response.json()
        
        if data.get('error') != 'Unauthorized':
            return print_result(False, f"Expected error='Unauthorized', got '{data.get('error')}'")
        
        return print_result(True, "Unauthorized update correctly rejected")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_15_delete_lead():
    """Test 15: DELETE /api/admin/leads/<id> with cookie"""
    print_test_header(15, "Delete Lead - With Cookie")
    
    if not test_lead_id:
        return print_result(False, "No test lead ID available")
    
    try:
        response = session.delete(
            f"{API_BASE}/admin/leads/{test_lead_id}",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        # Verify the lead is deleted by fetching leads again
        verify_response = session.get(f"{API_BASE}/admin/leads", timeout=10)
        verify_data = verify_response.json()
        
        for item in verify_data.get('items', []):
            if item.get('id') == test_lead_id:
                return print_result(False, f"Lead still exists after deletion")
        
        print(f"✓ Lead {test_lead_id} successfully deleted")
        
        return print_result(True, "Lead deleted successfully")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_16_logout():
    """Test 16: POST /api/admin/logout with cookie"""
    print_test_header(16, "Admin Logout")
    
    try:
        response = session.post(
            f"{API_BASE}/admin/logout",
            timeout=10
        )
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        print(f"Cookies after logout: {session.cookies.get_dict()}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not data.get('ok'):
            return print_result(False, "Expected ok=true in response")
        
        # Verify cookie is cleared (should be empty or expired)
        # Note: The cookie might still exist but with empty value or maxAge=0
        
        # Verify we can't access admin endpoints anymore
        verify_response = session.get(f"{API_BASE}/admin/me", timeout=10)
        
        if verify_response.status_code != 401:
            return print_result(False, f"Expected 401 after logout, got {verify_response.status_code}")
        
        print(f"✓ Session invalidated - GET /api/admin/me returns 401")
        
        return print_result(True, "Logout successful and session cleared")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def main():
    print(f"\n{'#'*80}")
    print(f"# Sultan HB Solutions - Admin/CRM API Test Suite")
    print(f"# Base URL: {BASE_URL}")
    print(f"# API Base: {API_BASE}")
    print(f"# Time: {datetime.now().isoformat()}")
    print(f"{'#'*80}\n")
    
    results = []
    
    # Run all tests in order
    results.append(("Test 1: Login Wrong Creds", test_1_login_wrong_creds()))
    results.append(("Test 2: Login Correct Creds", test_2_login_correct_creds()))
    results.append(("Test 3: Admin Me With Cookie", test_3_admin_me_with_cookie()))
    results.append(("Test 4: Admin Me Without Cookie", test_4_admin_me_without_cookie()))
    results.append(("Test 5: Admin Stats", test_5_admin_stats()))
    results.append(("Test 6: Submit Fresh Contact", test_6_submit_fresh_contact()))
    results.append(("Test 7: Honeypot Spam", test_7_honeypot_spam()))
    results.append(("Test 8: Invalid Email", test_8_invalid_email()))
    results.append(("Test 9: Short Message", test_9_short_message()))
    results.append(("Test 10: Get Leads", test_10_get_leads()))
    results.append(("Test 11: Get Leads Filtered", test_11_get_leads_filtered()))
    results.append(("Test 12: Search Leads", test_12_search_leads()))
    results.append(("Test 13: Update Lead", test_13_update_lead()))
    results.append(("Test 14: Update Lead No Auth", test_14_update_lead_no_auth()))
    results.append(("Test 15: Delete Lead", test_15_delete_lead()))
    results.append(("Test 16: Logout", test_16_logout()))
    
    # Summary
    print(f"\n{'='*80}")
    print("TEST SUMMARY")
    print(f"{'='*80}")
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\n{'='*80}")
    print(f"TOTAL: {passed}/{total} tests passed")
    print(f"{'='*80}\n")
    
    # Exit with appropriate code
    sys.exit(0 if passed == total else 1)

if __name__ == "__main__":
    main()
