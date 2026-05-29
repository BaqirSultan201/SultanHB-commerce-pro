#!/usr/bin/env python3
"""
Backend test for Formspree email forwarding + rate limiting + duplicate detection
Tests POST /api/contact integration with Formspree (LIVE email sending)
"""
import requests
import time
import json
from datetime import datetime

# Base URL from .env
BASE_URL = "https://hb-commerce-pro.preview.emergentagent.com/api"

# Admin credentials
ADMIN_USER = "admin"
ADMIN_PASS = "SultanHB@2025"

# Track created lead IDs for cleanup
created_leads = []
admin_session = None

def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}")

def test_health():
    """Test 1: GET /api/health should return email:true"""
    log("TEST 1: GET /api/health - verify email field is true")
    try:
        r = requests.get(f"{BASE_URL}/health", timeout=10)
        log(f"  Status: {r.status_code}")
        data = r.json()
        log(f"  Response: {json.dumps(data, indent=2)}")
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert data.get('ok') == True, "Expected ok:true"
        assert data.get('service') == 'Sultan HB Solutions API', "Expected correct service name"
        assert 'email' in data, "Expected 'email' field in response"
        assert data.get('email') == True, "Expected email:true (FORMSPREE_FORM_ID is set)"
        
        log("  ✅ PASS: Health endpoint returns email:true")
        return True
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return False

def test_valid_submission():
    """Test 2: POST /api/contact with unique valid payload - verify emailSent:true"""
    log("\nTEST 2: POST /api/contact with valid unique payload")
    timestamp = int(time.time() * 1000)
    payload = {
        "name": "Backend Email Test",
        "email": f"test+{timestamp}@example.com",
        "phone": "+44 7700 900111",
        "service": "UK LTD Formation",
        "message": "Automated backend integration test — please ignore this lead."
    }
    log(f"  Payload: {json.dumps(payload, indent=2)}")
    
    try:
        r = requests.post(f"{BASE_URL}/contact", json=payload, timeout=15)
        log(f"  Status: {r.status_code}")
        data = r.json()
        log(f"  Response: {json.dumps(data, indent=2)}")
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert data.get('ok') == True, "Expected ok:true"
        assert 'id' in data, "Expected 'id' field"
        assert data['id'] != 'noop', "Expected real UUID, not 'noop'"
        assert data.get('emailSent') == True, "Expected emailSent:true (Formspree accepted email)"
        
        lead_id = data['id']
        created_leads.append(lead_id)
        log(f"  ✅ PASS: Valid submission created lead {lead_id} with emailSent:true")
        return lead_id, payload
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return None, None

def admin_login():
    """Admin login to get session cookie"""
    log("\nADMIN LOGIN: POST /api/admin/login")
    try:
        s = requests.Session()
        r = s.post(f"{BASE_URL}/admin/login", json={"username": ADMIN_USER, "password": ADMIN_PASS}, timeout=10)
        log(f"  Status: {r.status_code}")
        data = r.json()
        log(f"  Response: {json.dumps(data, indent=2)}")
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert data.get('ok') == True, "Expected ok:true"
        assert 'shb_admin' in s.cookies, "Expected shb_admin cookie"
        
        log("  ✅ PASS: Admin login successful")
        return s
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return None

def test_admin_verify_lead(session, lead_id):
    """Test 3: GET /api/admin/leads and verify lead has emailSent:true"""
    log(f"\nTEST 3: GET /api/admin/leads - verify lead {lead_id} has emailSent:true")
    try:
        r = session.get(f"{BASE_URL}/admin/leads", timeout=10)
        log(f"  Status: {r.status_code}")
        data = r.json()
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert 'items' in data, "Expected 'items' field"
        
        lead = next((l for l in data['items'] if l.get('id') == lead_id), None)
        assert lead is not None, f"Lead {lead_id} not found in admin/leads"
        
        log(f"  Lead found: {json.dumps(lead, indent=2)}")
        assert lead.get('emailSent') == True, "Expected emailSent:true in stored lead"
        assert lead.get('emailError') is None, "Expected emailError:null"
        assert lead.get('ip'), "Expected non-empty ip field"
        
        log(f"  ✅ PASS: Lead {lead_id} verified with emailSent:true, emailError:null, ip present")
        return True
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return False

def test_duplicate_detection(payload):
    """Test 4: POST same payload again - should return duplicate:true"""
    log("\nTEST 4: DUPLICATE DETECTION - POST same payload again")
    log(f"  Payload: {json.dumps(payload, indent=2)}")
    
    try:
        r = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        log(f"  Status: {r.status_code}")
        data = r.json()
        log(f"  Response: {json.dumps(data, indent=2)}")
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert data.get('ok') == True, "Expected ok:true"
        assert data.get('duplicate') == True, "Expected duplicate:true"
        assert 'id' in data, "Expected 'id' field"
        
        log(f"  ✅ PASS: Duplicate detection working - returned duplicate:true with id {data['id']}")
        return True
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return False

def test_honeypot():
    """Test 5: POST with honeypot field - should return id:'noop'"""
    log("\nTEST 5: HONEYPOT - POST with hp field")
    payload = {
        "name": "Bot",
        "email": "bot@spam.com",
        "message": "spam spam spam",
        "hp": "http://spammy.example.com"
    }
    log(f"  Payload: {json.dumps(payload, indent=2)}")
    
    try:
        r = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        log(f"  Status: {r.status_code}")
        data = r.json()
        log(f"  Response: {json.dumps(data, indent=2)}")
        
        assert r.status_code == 200, f"Expected 200, got {r.status_code}"
        assert data.get('ok') == True, "Expected ok:true"
        assert data.get('id') == 'noop', "Expected id:'noop' for honeypot"
        
        log("  ✅ PASS: Honeypot protection working - returned id:'noop'")
        return True
    except Exception as e:
        log(f"  ❌ FAIL: {e}")
        return False

def test_validation():
    """Test 6: Validation tests - missing fields, invalid email, short message"""
    log("\nTEST 6: VALIDATION TESTS")
    
    # Test 6a: Missing required fields
    log("  6a: Missing message field")
    try:
        r = requests.post(f"{BASE_URL}/contact", json={"name": "Test", "email": "test@example.com"}, timeout=10)
        log(f"    Status: {r.status_code}")
        data = r.json()
        log(f"    Response: {json.dumps(data, indent=2)}")
        assert r.status_code == 400, f"Expected 400, got {r.status_code}"
        assert 'error' in data, "Expected error field"
        assert 'Missing required fields' in data['error'], "Expected 'Missing required fields' error"
        log("    ✅ PASS: Missing fields validation working")
    except Exception as e:
        log(f"    ❌ FAIL: {e}")
        return False
    
    # Test 6b: Invalid email
    log("  6b: Invalid email format")
    try:
        r = requests.post(f"{BASE_URL}/contact", json={"name": "Test", "email": "not-an-email", "message": "Valid message here"}, timeout=10)
        log(f"    Status: {r.status_code}")
        data = r.json()
        log(f"    Response: {json.dumps(data, indent=2)}")
        assert r.status_code == 400, f"Expected 400, got {r.status_code}"
        assert 'error' in data, "Expected error field"
        assert 'Invalid email' in data['error'], "Expected 'Invalid email' error"
        log("    ✅ PASS: Invalid email validation working")
    except Exception as e:
        log(f"    ❌ FAIL: {e}")
        return False
    
    # Test 6c: Message too short
    log("  6c: Message too short (< 8 chars)")
    try:
        r = requests.post(f"{BASE_URL}/contact", json={"name": "Test", "email": "test@example.com", "message": "hi"}, timeout=10)
        log(f"    Status: {r.status_code}")
        data = r.json()
        log(f"    Response: {json.dumps(data, indent=2)}")
        assert r.status_code == 400, f"Expected 400, got {r.status_code}"
        assert 'error' in data, "Expected error field"
        assert 'Message too short' in data['error'], "Expected 'Message too short' error"
        log("    ✅ PASS: Message length validation working")
    except Exception as e:
        log(f"    ❌ FAIL: {e}")
        return False
    
    log("  ✅ PASS: All validation tests passed")
    return True

def test_rate_limiting():
    """Test 7: Rate limiting - verify 5 per 10 min limit (accounting for previous tests)"""
    log("\nTEST 7: RATE LIMITING - Verify 5 submissions per 10 minutes per IP")
    log("  Rate limit: 5 submissions per 10 minutes per IP")
    log("  Note: Previous tests already made 2 submissions (test 2 + test 4 duplicate)")
    log("  Expected: 3 more should succeed (total 5), then 4th should fail with 429")
    
    rate_limit_leads = []
    
    # We've already made 2 submissions (test 2 + test 4), so we can make 3 more before hitting limit
    for i in range(1, 5):
        timestamp = int(time.time() * 1000)
        payload = {
            "name": f"Rate Limit Test {i}",
            "email": f"ratelimit+{timestamp}+{i}@example.com",
            "phone": "+44 7700 900222",
            "service": "Rate Limit Test",
            "message": f"Rate limit test submission number {i} at {timestamp}"
        }
        
        log(f"\n  Submission {i}/4:")
        log(f"    Payload: {json.dumps(payload, indent=2)}")
        
        try:
            r = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
            log(f"    Status: {r.status_code}")
            data = r.json()
            log(f"    Response: {json.dumps(data, indent=2)}")
            
            if i <= 3:
                # First 3 should succeed (total of 5 including previous tests)
                assert r.status_code == 200, f"Expected 200 for submission {i}, got {r.status_code}"
                assert data.get('ok') == True, f"Expected ok:true for submission {i}"
                assert 'id' in data, f"Expected 'id' field for submission {i}"
                if data['id'] != 'noop':
                    rate_limit_leads.append(data['id'])
                    created_leads.append(data['id'])
                log(f"    ✅ Submission {i} succeeded as expected (total: {i+2}/5)")
            else:
                # 4th should fail with 429 (would be 6th total)
                assert r.status_code == 429, f"Expected 429 for submission {i}, got {r.status_code}"
                assert 'error' in data, f"Expected error field for submission {i}"
                assert 'Too many submissions' in data['error'], f"Expected rate limit error for submission {i}"
                log(f"    ✅ Submission {i} rate limited as expected (429) - exceeded 5 per 10min limit")
        except Exception as e:
            log(f"    ❌ FAIL: {e}")
            return False
        
        # Small delay between requests
        if i < 4:
            time.sleep(0.5)
    
    log(f"\n  ✅ PASS: Rate limiting working correctly")
    log(f"  - Previous tests: 2 submissions (test 2 + test 4)")
    log(f"  - This test: 3 succeeded, 4th returned 429")
    log(f"  - Total: 5 allowed, 6th blocked ✓")
    log(f"  Created {len(rate_limit_leads)} rate limit test leads for cleanup")
    return True

def cleanup_leads(session):
    """Test 8: Cleanup - delete all test leads"""
    log(f"\nTEST 8: CLEANUP - Delete {len(created_leads)} test leads")
    
    if not created_leads:
        log("  No leads to clean up")
        return True
    
    deleted = 0
    failed = 0
    
    for lead_id in created_leads:
        try:
            r = session.delete(f"{BASE_URL}/admin/leads/{lead_id}", timeout=10)
            if r.status_code == 200:
                deleted += 1
                log(f"  ✅ Deleted lead {lead_id}")
            else:
                failed += 1
                log(f"  ⚠️  Failed to delete lead {lead_id}: {r.status_code}")
        except Exception as e:
            failed += 1
            log(f"  ⚠️  Error deleting lead {lead_id}: {e}")
    
    log(f"\n  Cleanup complete: {deleted} deleted, {failed} failed")
    return True

def main():
    log("=" * 80)
    log("FORMSPREE EMAIL FORWARDING + RATE LIMITING + DUPLICATE DETECTION TEST")
    log("=" * 80)
    log(f"Base URL: {BASE_URL}")
    log(f"IMPORTANT: Test #2 will ACTUALLY send an email to sultanhbsolutions@gmail.com")
    log("=" * 80)
    
    results = []
    
    # Test 1: Health check
    results.append(("Health check (email:true)", test_health()))
    
    # Test 2: Valid submission with emailSent:true
    lead_id, payload = test_valid_submission()
    results.append(("Valid submission (emailSent:true)", lead_id is not None))
    
    if lead_id:
        # Admin login
        global admin_session
        admin_session = admin_login()
        
        if admin_session:
            # Test 3: Verify lead in admin
            results.append(("Admin verify lead (emailSent:true)", test_admin_verify_lead(admin_session, lead_id)))
            
            # Test 4: Duplicate detection
            results.append(("Duplicate detection", test_duplicate_detection(payload)))
            
            # Test 5: Honeypot
            results.append(("Honeypot protection", test_honeypot()))
            
            # Test 6: Validation
            results.append(("Validation tests", test_validation()))
            
            # Test 7: Rate limiting (do this last as it creates 5 test leads)
            results.append(("Rate limiting (5 per 10min)", test_rate_limiting()))
            
            # Test 8: Cleanup
            results.append(("Cleanup test leads", cleanup_leads(admin_session)))
    
    # Summary
    log("\n" + "=" * 80)
    log("TEST SUMMARY")
    log("=" * 80)
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        log(f"{status}: {test_name}")
    
    log("=" * 80)
    log(f"TOTAL: {passed}/{total} tests passed")
    log("=" * 80)
    
    if passed == total:
        log("🎉 ALL TESTS PASSED!")
        return 0
    else:
        log(f"⚠️  {total - passed} test(s) failed")
        return 1

if __name__ == "__main__":
    exit(main())
