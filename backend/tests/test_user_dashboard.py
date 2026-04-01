"""
Test User Dashboard API Endpoints
Tests for: /api/user/dashboard-summary, /api/user/favorites, /api/user/service-requests, 
/api/user/bookings, /api/user/chat-history, /api/push/subscribe
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

class TestUserDashboardEndpoints:
    """Test user dashboard related endpoints"""
    
    def test_api_root(self):
        """Test API is running"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"API root response: {data}")
    
    def test_dashboard_summary_requires_auth(self):
        """Test dashboard summary requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/dashboard-summary")
        assert response.status_code == 401
        print("Dashboard summary correctly requires auth")
    
    def test_favorites_get_requires_auth(self):
        """Test get favorites requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/favorites")
        assert response.status_code == 401
        print("Get favorites correctly requires auth")
    
    def test_favorites_add_requires_auth(self):
        """Test add favorite requires authentication"""
        response = requests.post(f"{BASE_URL}/api/user/favorites/test_vendor_id")
        assert response.status_code == 401
        print("Add favorite correctly requires auth")
    
    def test_favorites_delete_requires_auth(self):
        """Test delete favorite requires authentication"""
        response = requests.delete(f"{BASE_URL}/api/user/favorites/test_vendor_id")
        assert response.status_code == 401
        print("Delete favorite correctly requires auth")
    
    def test_favorites_check_requires_auth(self):
        """Test check favorite status requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/favorites/test_vendor_id/check")
        assert response.status_code == 401
        print("Check favorite correctly requires auth")
    
    def test_service_requests_get_requires_auth(self):
        """Test get service requests requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/service-requests")
        assert response.status_code == 401
        print("Get service requests correctly requires auth")
    
    def test_service_requests_post_requires_auth(self):
        """Test create service request requires authentication"""
        response = requests.post(f"{BASE_URL}/api/user/service-requests", json={
            "vendor_id": "test",
            "vendor_name": "Test Vendor",
            "service_type": "Test Service",
            "message": "Test message"
        })
        assert response.status_code == 401
        print("Create service request correctly requires auth")
    
    def test_bookings_get_requires_auth(self):
        """Test get bookings requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/bookings")
        assert response.status_code == 401
        print("Get bookings correctly requires auth")
    
    def test_bookings_post_requires_auth(self):
        """Test create booking requires authentication"""
        response = requests.post(f"{BASE_URL}/api/user/bookings", json={
            "vendor_id": "test",
            "vendor_name": "Test Vendor",
            "service_type": "Test Service",
            "date": "2026-01-20",
            "time": "10:00"
        })
        assert response.status_code == 401
        print("Create booking correctly requires auth")
    
    def test_bookings_cancel_requires_auth(self):
        """Test cancel booking requires authentication"""
        response = requests.patch(f"{BASE_URL}/api/user/bookings/test_booking_id/cancel")
        assert response.status_code == 401
        print("Cancel booking correctly requires auth")
    
    def test_chat_history_requires_auth(self):
        """Test chat history requires authentication"""
        response = requests.get(f"{BASE_URL}/api/user/chat-history")
        assert response.status_code == 401
        print("Chat history correctly requires auth")
    
    def test_push_subscribe_requires_auth(self):
        """Test push subscribe requires authentication"""
        response = requests.post(f"{BASE_URL}/api/push/subscribe", json={
            "endpoint": "https://test.endpoint.com",
            "keys": {"p256dh": "test", "auth": "test"}
        })
        assert response.status_code == 401
        print("Push subscribe correctly requires auth")
    
    def test_push_unsubscribe_requires_auth(self):
        """Test push unsubscribe requires authentication"""
        response = requests.delete(f"{BASE_URL}/api/push/unsubscribe")
        assert response.status_code == 401
        print("Push unsubscribe correctly requires auth")


class TestVendorEndpoints:
    """Test vendor endpoints used by user dashboard"""
    
    def test_get_vendor_by_id(self):
        """Test getting vendor by ID"""
        # First get a vendor from featured list
        response = requests.get(f"{BASE_URL}/api/vendors/featured/list")
        assert response.status_code == 200
        vendors = response.json()
        
        if vendors and len(vendors) > 0:
            vendor_id = vendors[0].get("vendor_id")
            if vendor_id:
                response = requests.get(f"{BASE_URL}/api/vendors/{vendor_id}")
                assert response.status_code == 200
                vendor = response.json()
                assert "vendor_id" in vendor
                assert "business_name" in vendor
                print(f"Got vendor: {vendor.get('business_name')}")
        else:
            print("No featured vendors found, skipping vendor detail test")
    
    def test_search_vendors(self):
        """Test vendor search"""
        response = requests.post(f"{BASE_URL}/api/search", json={
            "keyword": "barber"
        })
        assert response.status_code == 200
        vendors = response.json()
        print(f"Search returned {len(vendors)} vendors")


class TestPublicEndpoints:
    """Test public endpoints that don't require auth"""
    
    def test_subscription_plans(self):
        """Test getting subscription plans"""
        response = requests.get(f"{BASE_URL}/api/subscription/plans")
        assert response.status_code == 200
        plans = response.json()
        assert "free" in plans
        assert "premium" in plans
        assert "pro" in plans
        print(f"Subscription plans: {list(plans.keys())}")
    
    def test_featured_vendors(self):
        """Test getting featured vendors"""
        response = requests.get(f"{BASE_URL}/api/vendors/featured/list")
        assert response.status_code == 200
        vendors = response.json()
        print(f"Featured vendors count: {len(vendors)}")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
