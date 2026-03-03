#!/usr/bin/env python3
import requests
import sys
import json
from datetime import datetime, timezone, timedelta
import time

class TotalNeedsAPITester:
    def __init__(self, base_url="https://local-artisans-6.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.session_token = None
        self.user_id = None
        self.vendor_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.errors = []

    def log_result(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {name}")
        if details:
            print(f"    {details}")
        if success:
            self.tests_passed += 1
        else:
            self.errors.append(f"{name}: {details}")
        print()

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None, auth_required=False):
        """Run a single API test"""
        url = f"{self.api_base}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
            
        if auth_required and self.session_token:
            test_headers['Authorization'] = f'Bearer {self.session_token}'

        print(f"🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if success:
                try:
                    response_data = response.json()
                    details += f", Response: {json.dumps(response_data, indent=2)[:200]}..."
                    self.log_result(name, True, details)
                    return True, response_data
                except:
                    self.log_result(name, True, details + " (No JSON response)")
                    return True, {}
            else:
                error_text = ""
                try:
                    error_data = response.json()
                    error_text = json.dumps(error_data)
                except:
                    error_text = response.text[:200]
                details += f", Error: {error_text}"
                self.log_result(name, False, details)
                return False, {}

        except Exception as e:
            self.log_result(name, False, f"Exception: {str(e)}")
            return False, {}

    def create_test_session(self):
        """Create a test user and session in MongoDB"""
        print("🔧 Creating test user and session...")
        try:
            import subprocess
            user_id = f"test-user-{int(time.time())}"
            session_token = f"test_session_{int(time.time())}"
            email = f"test.user.{int(time.time())}@example.com"
            
            mongo_script = f'''
use('test_database');
var userId = "{user_id}";
var sessionToken = "{session_token}";
var email = "{email}";
db.users.insertOne({{
  user_id: userId,
  email: email,
  name: "Test User",
  picture: "https://via.placeholder.com/150",
  role: "vendor",
  created_at: new Date().toISOString()
}});
db.user_sessions.insertOne({{
  user_id: userId,
  session_token: sessionToken,
  expires_at: new Date(Date.now() + 7*24*60*60*1000).toISOString(),
  created_at: new Date().toISOString()
}});
print("Session created successfully");
'''
            
            result = subprocess.run(['mongosh', '--eval', mongo_script], capture_output=True, text=True)
            if result.returncode == 0:
                self.session_token = session_token
                self.user_id = user_id
                self.log_result("Create test session", True, f"User ID: {user_id}, Session: {session_token[:20]}...")
                return True
            else:
                self.log_result("Create test session", False, f"MongoDB error: {result.stderr}")
                return False
                
        except Exception as e:
            self.log_result("Create test session", False, f"Exception: {str(e)}")
            return False

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_auth_me_without_auth(self):
        """Test /auth/me without authentication"""
        return self.run_test("Auth Me (No Auth)", "GET", "auth/me", 401)

    def test_auth_me_with_auth(self):
        """Test /auth/me with authentication"""
        return self.run_test("Auth Me (With Auth)", "GET", "auth/me", 200, auth_required=True)

    def test_create_vendor_profile(self):
        """Test creating vendor profile"""
        vendor_data = {
            "business_name": "Test Barber Shop",
            "category": "Barber",
            "description": "Professional barber services in Lagos",
            "address": "123 Allen Avenue, Ikeja, Lagos",
            "latitude": 6.5244,
            "longitude": 3.3792,
            "phone": "+234-801-234-5678",
            "email": "test@barbershop.com",
            "hours": "Mon-Sat: 9am-8pm",
            "photos": ["https://images.unsplash.com/photo-1653758265969-b048bb0b328a"]
        }
        success, response = self.run_test("Create Vendor Profile", "POST", "vendors", 200, vendor_data, auth_required=True)
        if success and 'vendor_id' in response:
            self.vendor_id = response['vendor_id']
        return success, response

    def test_get_vendor_profile(self):
        """Test getting vendor profile"""
        if not self.vendor_id:
            self.log_result("Get Vendor Profile", False, "No vendor_id available")
            return False, {}
        return self.run_test("Get Vendor Profile", "GET", f"vendors/{self.vendor_id}", 200)

    def test_update_vendor_profile(self):
        """Test updating vendor profile"""
        if not self.vendor_id:
            self.log_result("Update Vendor Profile", False, "No vendor_id available")
            return False, {}
        
        update_data = {
            "description": "Updated: Professional barber services with modern techniques",
            "hours": "Mon-Sat: 8am-9pm, Sun: 10am-6pm"
        }
        return self.run_test("Update Vendor Profile", "PUT", f"vendors/{self.vendor_id}", 200, update_data, auth_required=True)

    def test_get_my_vendor_profile(self):
        """Test getting my vendor profile"""
        return self.run_test("Get My Vendor Profile", "GET", "vendors/me/profile", 200, auth_required=True)

    def test_search_vendors(self):
        """Test vendor search functionality"""
        search_data = {
            "keyword": "barber",
            "latitude": 6.5244,
            "longitude": 3.3792,
            "radius": 50
        }
        return self.run_test("Search Vendors", "POST", "search", 200, search_data)

    def test_search_vendors_no_location(self):
        """Test vendor search without location"""
        search_data = {
            "keyword": "barber"
        }
        return self.run_test("Search Vendors (No Location)", "POST", "search", 200, search_data)

    def test_create_review(self):
        """Test creating a review"""
        if not self.vendor_id:
            self.log_result("Create Review", False, "No vendor_id available")
            return False, {}
            
        review_data = {
            "vendor_id": self.vendor_id,
            "rating": 5,
            "comment": "Excellent service! Very professional and friendly."
        }
        return self.run_test("Create Review", "POST", "reviews", 200, review_data, auth_required=True)

    def test_get_vendor_reviews(self):
        """Test getting vendor reviews"""
        if not self.vendor_id:
            self.log_result("Get Vendor Reviews", False, "No vendor_id available")
            return False, {}
        return self.run_test("Get Vendor Reviews", "GET", f"reviews/vendor/{self.vendor_id}", 200)

    def test_send_message(self):
        """Test sending a message"""
        message_data = {
            "receiver_id": "dummy_user_123",
            "content": "Hello, I'm interested in your services!"
        }
        return self.run_test("Send Message", "POST", "messages", 200, message_data, auth_required=True)

    def test_get_conversations(self):
        """Test getting conversations"""
        return self.run_test("Get Conversations", "GET", "conversations", 200, auth_required=True)

    def test_get_messages(self):
        """Test getting messages"""
        return self.run_test("Get Messages", "GET", "messages/dummy_user_123", 200, auth_required=True)

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Total Needs Backend API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print("=" * 60)

        # Basic API tests
        self.test_api_root()
        
        # Auth tests (without authentication)
        self.test_auth_me_without_auth()
        
        # Create test session for authenticated tests
        if not self.create_test_session():
            print("❌ Cannot create test session. Stopping auth-required tests.")
            self.print_summary()
            return

        # Auth tests (with authentication)
        self.test_auth_me_with_auth()
        
        # Vendor management tests
        self.test_create_vendor_profile()
        self.test_get_vendor_profile()
        self.test_update_vendor_profile()
        self.test_get_my_vendor_profile()
        
        # Search tests
        self.test_search_vendors()
        self.test_search_vendors_no_location()
        
        # Review tests
        self.test_create_review()
        self.test_get_vendor_reviews()
        
        # Messaging tests
        self.test_send_message()
        self.test_get_conversations()
        self.test_get_messages()
        
        self.print_summary()

    def print_summary(self):
        """Print test summary"""
        print("=" * 60)
        print(f"📊 Test Summary:")
        print(f"   Tests Run: {self.tests_run}")
        print(f"   Tests Passed: {self.tests_passed}")
        print(f"   Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"   Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%" if self.tests_run > 0 else "   Success Rate: 0%")
        
        if self.errors:
            print("\n❌ Failed Tests:")
            for error in self.errors:
                print(f"   • {error}")
        
        print(f"\n{'🎉 All tests passed!' if self.tests_passed == self.tests_run else '⚠️  Some tests failed. Check backend logs.'}")

def main():
    tester = TotalNeedsAPITester()
    tester.run_all_tests()
    
    # Return exit code based on test results
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())