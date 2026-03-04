"""
Total Needs - Nigeria Business Directory API Tests
Tests for: Subscription Plans, Search, Vendors, Bookings, Analytics
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://local-artisans-6.preview.emergentagent.com')


class TestHealthAndRoot:
    """Tests for health check and root endpoint"""
    
    def test_root_endpoint(self):
        """API root endpoint returns correct data"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert data["message"] == "Total Needs API"
        assert data["status"] == "running"
        assert data["version"] == "2.0"
        print("✓ Root endpoint working correctly")


class TestSubscriptionPlans:
    """Tests for subscription plans endpoint - key feature"""
    
    def test_get_subscription_plans(self):
        """Subscription plans endpoint returns all tiers"""
        response = requests.get(f"{BASE_URL}/api/subscription/plans")
        assert response.status_code == 200
        data = response.json()
        
        # Verify all plans exist
        assert "free" in data
        assert "premium" in data
        assert "pro" in data
        
        # Verify Free plan
        assert data["free"]["name"] == "Free"
        assert data["free"]["price"] == 0
        assert "basic_profile" in data["free"]["features"]
        
        # Verify Premium plan (5000 NGN)
        assert data["premium"]["name"] == "Premium"
        assert data["premium"]["price"] == 5000
        assert "analytics" in data["premium"]["features"]
        assert "priority_search" in data["premium"]["features"]
        
        # Verify Pro plan (15000 NGN)
        assert data["pro"]["name"] == "Pro"
        assert data["pro"]["price"] == 15000
        assert "booking_calendar" in data["pro"]["features"]
        assert "verified_badge" in data["pro"]["features"]
        print("✓ Subscription plans API returns correct tiers and pricing")


class TestSearchAPI:
    """Tests for search endpoint with advanced filters"""
    
    def test_search_by_keyword(self):
        """Search API returns vendors matching keyword"""
        response = requests.post(
            f"{BASE_URL}/api/search",
            json={"keyword": "barber"}
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Search returned {len(data)} vendors for 'barber'")
    
    def test_search_with_filters(self):
        """Search API accepts advanced filters"""
        response = requests.post(
            f"{BASE_URL}/api/search",
            json={
                "keyword": "services",
                "min_rating": 3.0,
                "verified_only": False,
                "radius": 50,
                "sort_by": "rating"
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Filtered search returned {len(data)} vendors")
    
    def test_search_with_location(self):
        """Search API works with location coordinates"""
        response = requests.post(
            f"{BASE_URL}/api/search",
            json={
                "keyword": "plumber",
                "latitude": 9.0765,
                "longitude": 7.3986,
                "radius": 100
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Location-based search returned {len(data)} vendors")
    
    def test_search_sort_options(self):
        """Search API accepts different sort options"""
        for sort_option in ["relevance", "distance", "rating", "reviews"]:
            response = requests.post(
                f"{BASE_URL}/api/search",
                json={
                    "keyword": "barber",
                    "sort_by": sort_option
                }
            )
            assert response.status_code == 200
            print(f"✓ Sort by '{sort_option}' works correctly")


class TestVendorAPI:
    """Tests for vendor endpoints"""
    
    def test_get_vendor_by_id(self):
        """Vendor detail endpoint returns correct data"""
        # First search for a vendor
        search_response = requests.post(
            f"{BASE_URL}/api/search",
            json={"keyword": "barber"}
        )
        if search_response.status_code == 200 and len(search_response.json()) > 0:
            vendor_id = search_response.json()[0]["vendor_id"]
            
            # Get vendor by ID
            response = requests.get(f"{BASE_URL}/api/vendors/{vendor_id}")
            assert response.status_code == 200
            data = response.json()
            
            # Validate vendor structure
            assert "vendor_id" in data
            assert "business_name" in data
            assert "category" in data
            assert "description" in data
            assert "latitude" in data
            assert "longitude" in data
            assert "phone" in data
            assert "email" in data
            assert "rating" in data
            assert "review_count" in data
            assert "subscription_plan" in data
            print(f"✓ Vendor detail API returns complete data for {data['business_name']}")
        else:
            pytest.skip("No vendors found to test")
    
    def test_get_vendor_not_found(self):
        """Vendor endpoint returns 404 for non-existent vendor"""
        response = requests.get(f"{BASE_URL}/api/vendors/vendor_nonexistent123")
        assert response.status_code == 404
        print("✓ Vendor not found returns 404 correctly")
    
    def test_featured_vendors(self):
        """Featured vendors endpoint works"""
        response = requests.get(f"{BASE_URL}/api/vendors/featured/list")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ Featured vendors API returned {len(data)} vendors")


class TestReviewAPI:
    """Tests for review endpoints"""
    
    def test_get_vendor_reviews(self):
        """Reviews endpoint returns reviews for vendor"""
        # First search for a vendor
        search_response = requests.post(
            f"{BASE_URL}/api/search",
            json={"keyword": "barber"}
        )
        if search_response.status_code == 200 and len(search_response.json()) > 0:
            vendor_id = search_response.json()[0]["vendor_id"]
            
            # Get reviews
            response = requests.get(f"{BASE_URL}/api/reviews/vendor/{vendor_id}")
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)
            
            # If reviews exist, validate structure
            if len(data) > 0:
                review = data[0]
                assert "review_id" in review
                assert "rating" in review
                assert "comment" in review
                assert "user_name" in review
            print(f"✓ Reviews API returned {len(data)} reviews")
        else:
            pytest.skip("No vendors found to test reviews")


class TestBookingSlots:
    """Tests for booking slots endpoint (public)"""
    
    def test_get_available_slots(self):
        """Available slots endpoint returns time slots"""
        # First search for a vendor
        search_response = requests.post(
            f"{BASE_URL}/api/search",
            json={"keyword": "barber"}
        )
        if search_response.status_code == 200 and len(search_response.json()) > 0:
            vendor_id = search_response.json()[0]["vendor_id"]
            
            # Get available slots
            response = requests.get(f"{BASE_URL}/api/bookings/{vendor_id}/slots/2026-03-15")
            assert response.status_code == 200
            data = response.json()
            
            assert "date" in data
            assert "available_slots" in data
            assert "booked_slots" in data
            assert isinstance(data["available_slots"], list)
            print(f"✓ Booking slots API returned {len(data['available_slots'])} available slots")
        else:
            pytest.skip("No vendors found to test booking slots")


class TestAuthenticatedEndpoints:
    """Tests for endpoints that require authentication"""
    
    def test_auth_me_without_token(self):
        """Auth/me returns 401 without token"""
        response = requests.get(f"{BASE_URL}/api/auth/me")
        assert response.status_code == 401
        print("✓ Auth/me correctly requires authentication")
    
    def test_create_vendor_without_auth(self):
        """Create vendor returns 401 without auth"""
        response = requests.post(
            f"{BASE_URL}/api/vendors",
            json={
                "business_name": "Test Vendor",
                "category": "Barber",
                "description": "Test description",
                "address": "Test address",
                "latitude": 6.5244,
                "longitude": 3.3792,
                "phone": "+234-800-000-0000",
                "email": "test@test.com"
            }
        )
        assert response.status_code == 401
        print("✓ Create vendor correctly requires authentication")
    
    def test_create_review_without_auth(self):
        """Create review returns 401 without auth"""
        response = requests.post(
            f"{BASE_URL}/api/reviews",
            json={
                "vendor_id": "vendor_123",
                "rating": 5,
                "comment": "Test comment"
            }
        )
        assert response.status_code == 401
        print("✓ Create review correctly requires authentication")
    
    def test_subscription_current_without_auth(self):
        """Get current subscription requires auth"""
        response = requests.get(f"{BASE_URL}/api/subscription/current")
        assert response.status_code == 401
        print("✓ Current subscription correctly requires authentication")
    
    def test_conversations_without_auth(self):
        """Conversations require auth"""
        response = requests.get(f"{BASE_URL}/api/conversations")
        assert response.status_code == 401
        print("✓ Conversations correctly require authentication")


class TestPaymentIntegration:
    """Tests for payment/subscription initialization"""
    
    def test_subscription_initialize_without_auth(self):
        """Subscription initialize requires auth"""
        response = requests.post(
            f"{BASE_URL}/api/subscription/initialize",
            json={
                "plan": "premium",
                "email": "test@test.com",
                "callback_url": "http://localhost/callback"
            }
        )
        assert response.status_code == 401
        print("✓ Subscription initialize correctly requires authentication")


class TestLanguageEndpoint:
    """Tests for multi-language support endpoint"""
    
    def test_update_language_without_auth(self):
        """Language update requires auth"""
        response = requests.put(
            f"{BASE_URL}/api/users/language",
            json={"language": "yo"}
        )
        assert response.status_code == 401
        print("✓ Language update correctly requires authentication")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
