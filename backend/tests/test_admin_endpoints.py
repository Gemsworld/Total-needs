"""
Admin Dashboard API Tests for Total Needs Nigeria
Tests admin endpoints: stats, verifications, vendors, users, logs
"""
import pytest
import requests
import os
from datetime import datetime, timezone, timedelta

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Admin session token - should be set via environment variable for testing
ADMIN_TOKEN = os.environ.get('TEST_ADMIN_TOKEN', '')


class TestAdminAuthentication:
    """Test admin authentication and access control"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        """Skip tests if no admin token is configured"""
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_admin_check_with_valid_token(self):
        """Admin check returns is_admin: true for admin user"""
        response = requests.get(
            f"{BASE_URL}/api/admin/check",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data.get("is_admin") is True
        assert data.get("email") == "admin@totalneeds.ng"
        print(f"PASS: Admin check returned is_admin={data['is_admin']}")
    
    def test_admin_check_without_token(self):
        """Admin check returns 401 without authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/check")
        assert response.status_code == 401
        assert "Not authenticated" in response.json()["detail"]
        print("PASS: Unauthorized access correctly returns 401")
    
    def test_admin_endpoint_with_invalid_token(self):
        """Admin endpoints return 401 with invalid token"""
        response = requests.get(
            f"{BASE_URL}/api/admin/stats",
            headers={"Authorization": "Bearer invalid_token_xyz"}
        )
        assert response.status_code == 401
        print("PASS: Invalid token correctly returns 401")


class TestAdminStats:
    """Test admin statistics endpoint"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_get_admin_stats(self):
        """Admin stats returns complete statistics"""
        response = requests.get(
            f"{BASE_URL}/api/admin/stats",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        # Verify required fields
        assert "total_vendors" in data
        assert "verified_vendors" in data
        assert "pending_verifications" in data
        assert "total_users" in data
        assert "total_reviews" in data
        assert "total_bookings" in data
        assert "subscriptions" in data
        assert "recent_activity" in data
        
        # Verify subscription breakdown
        assert "free" in data["subscriptions"]
        assert "premium" in data["subscriptions"]
        assert "pro" in data["subscriptions"]
        
        # Verify recent activity
        assert "vendors" in data["recent_activity"]
        assert "reviews" in data["recent_activity"]
        assert "bookings" in data["recent_activity"]
        
        print(f"PASS: Stats returned - {data['total_vendors']} vendors, {data['total_users']} users")
    
    def test_stats_unauthorized_access(self):
        """Stats endpoint returns 401 without authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/stats")
        assert response.status_code == 401
        print("PASS: Stats unauthorized access returns 401")


class TestAdminVerifications:
    """Test admin verifications endpoint"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_get_all_verifications(self):
        """Get all verifications returns paginated list"""
        response = requests.get(
            f"{BASE_URL}/api/admin/verifications",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert "verifications" in data
        assert "total" in data
        assert "skip" in data
        assert "limit" in data
        assert isinstance(data["verifications"], list)
        print(f"PASS: Verifications returned - {data['total']} total")
    
    def test_filter_verifications_by_status(self):
        """Filter verifications by pending status"""
        response = requests.get(
            f"{BASE_URL}/api/admin/verifications?status=pending",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data["verifications"], list)
        # All returned verifications should be pending
        for v in data["verifications"]:
            assert v["status"] == "pending"
        print(f"PASS: Filtered verifications by pending - {len(data['verifications'])} results")
    
    def test_verifications_pagination(self):
        """Test pagination parameters"""
        response = requests.get(
            f"{BASE_URL}/api/admin/verifications?skip=0&limit=5",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["skip"] == 0
        assert data["limit"] == 5
        assert len(data["verifications"]) <= 5
        print("PASS: Pagination works correctly")


class TestAdminVendors:
    """Test admin vendors management endpoint"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_get_all_vendors(self):
        """Get all vendors returns paginated list"""
        response = requests.get(
            f"{BASE_URL}/api/admin/vendors",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert "vendors" in data
        assert "total" in data
        assert "skip" in data
        assert "limit" in data
        assert isinstance(data["vendors"], list)
        
        # Verify vendor structure
        if data["vendors"]:
            vendor = data["vendors"][0]
            assert "vendor_id" in vendor
            assert "business_name" in vendor
            assert "category" in vendor
        
        print(f"PASS: Vendors returned - {data['total']} total")
    
    def test_search_vendors_by_name(self):
        """Search vendors by business name"""
        response = requests.get(
            f"{BASE_URL}/api/admin/vendors?search=barber",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data["vendors"], list)
        print(f"PASS: Search vendors by name - {len(data['vendors'])} results")
    
    def test_vendors_pagination(self):
        """Test vendors pagination"""
        response = requests.get(
            f"{BASE_URL}/api/admin/vendors?skip=0&limit=2",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["skip"] == 0
        assert data["limit"] == 2
        assert len(data["vendors"]) <= 2
        print("PASS: Vendors pagination works correctly")


class TestAdminUsers:
    """Test admin users management endpoint"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_get_all_users(self):
        """Get all users returns paginated list"""
        response = requests.get(
            f"{BASE_URL}/api/admin/users",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert "users" in data
        assert "total" in data
        assert isinstance(data["users"], list)
        
        # Verify user structure
        if data["users"]:
            user = data["users"][0]
            assert "user_id" in user
            assert "email" in user
            assert "name" in user
            assert "role" in user
        
        print(f"PASS: Users returned - {data['total']} total")
    
    def test_search_users_by_name_or_email(self):
        """Search users by name or email"""
        response = requests.get(
            f"{BASE_URL}/api/admin/users?search=test",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data["users"], list)
        print(f"PASS: Search users - {len(data['users'])} results")
    
    def test_users_pagination(self):
        """Test users pagination"""
        response = requests.get(
            f"{BASE_URL}/api/admin/users?skip=0&limit=3",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["skip"] == 0
        assert data["limit"] == 3
        assert len(data["users"]) <= 3
        print("PASS: Users pagination works correctly")


class TestAdminLogs:
    """Test admin activity logs endpoint"""
    
    @pytest.fixture(autouse=True)
    def skip_if_no_token(self):
        if not ADMIN_TOKEN:
            pytest.skip("TEST_ADMIN_TOKEN environment variable not set")
    
    def test_get_admin_logs(self):
        """Get admin activity logs"""
        response = requests.get(
            f"{BASE_URL}/api/admin/logs",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert "logs" in data
        assert "total" in data
        assert isinstance(data["logs"], list)
        print(f"PASS: Admin logs returned - {data['total']} total")
    
    def test_logs_pagination(self):
        """Test logs pagination parameter"""
        response = requests.get(
            f"{BASE_URL}/api/admin/logs?limit=10",
            headers={"Authorization": f"Bearer {ADMIN_TOKEN}"}
        )
        assert response.status_code == 200
        data = response.json()
        assert len(data["logs"]) <= 10
        print("PASS: Logs pagination works correctly")


class TestAdminUnauthorizedAccess:
    """Test that non-admin users cannot access admin endpoints"""
    
    def test_stats_requires_authentication(self):
        """Stats endpoint requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/stats")
        assert response.status_code == 401
        print("PASS: Stats requires authentication")
    
    def test_verifications_requires_authentication(self):
        """Verifications endpoint requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/verifications")
        assert response.status_code == 401
        print("PASS: Verifications requires authentication")
    
    def test_vendors_requires_authentication(self):
        """Admin vendors endpoint requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/vendors")
        assert response.status_code == 401
        print("PASS: Admin vendors requires authentication")
    
    def test_users_requires_authentication(self):
        """Users endpoint requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/users")
        assert response.status_code == 401
        print("PASS: Users requires authentication")
    
    def test_logs_requires_authentication(self):
        """Logs endpoint requires authentication"""
        response = requests.get(f"{BASE_URL}/api/admin/logs")
        assert response.status_code == 401
        print("PASS: Logs requires authentication")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
