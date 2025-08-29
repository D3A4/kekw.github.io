#!/usr/bin/env python3
"""
Comprehensive Backend Testing for Limithane Authentication and Order Management
Tests all authentication endpoints and order management functionality
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://multilang-host.preview.emergentagent.com/api"

class LimithaneBackendTester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.session = requests.Session()
        self.auth_token = None
        self.test_user_data = {
            "email": "test@limithane.com",
            "password": "testpass123", 
            "full_name": "Test User",
            "phone": "+90 555 123 4567"
        }
        self.created_order_id = None
        
    def log(self, message, level="INFO"):
        timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")
        
    def test_user_registration(self):
        """Test POST /api/auth/register endpoint"""
        self.log("Testing user registration...")
        
        url = f"{self.base_url}/auth/register"
        response = self.session.post(url, json=self.test_user_data)
        
        if response.status_code == 200:
            data = response.json()
            if "access_token" in data and "user" in data:
                self.auth_token = data["access_token"]
                self.log(f"✅ Registration successful - Token received: {self.auth_token[:20]}...")
                self.log(f"✅ User data: {data['user']['full_name']} ({data['user']['email']})")
                return True
            else:
                self.log("❌ Registration response missing required fields", "ERROR")
                return False
        elif response.status_code == 400:
            # User might already exist, try login instead
            self.log("⚠️ User already exists, will try login instead", "WARN")
            return self.test_user_login()
        else:
            self.log(f"❌ Registration failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_user_login(self):
        """Test POST /api/auth/login endpoint"""
        self.log("Testing user login...")
        
        url = f"{self.base_url}/auth/login"
        login_data = {
            "email": self.test_user_data["email"],
            "password": self.test_user_data["password"]
        }
        response = self.session.post(url, json=login_data)
        
        if response.status_code == 200:
            data = response.json()
            if "access_token" in data and "user" in data:
                self.auth_token = data["access_token"]
                self.log(f"✅ Login successful - Token received: {self.auth_token[:20]}...")
                self.log(f"✅ User data: {data['user']['full_name']} ({data['user']['email']})")
                return True
            else:
                self.log("❌ Login response missing required fields", "ERROR")
                return False
        else:
            self.log(f"❌ Login failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_protected_endpoint_without_token(self):
        """Test accessing protected endpoint without authentication token"""
        self.log("Testing protected endpoint access without token...")
        
        url = f"{self.base_url}/auth/me"
        response = self.session.get(url)
        
        if response.status_code == 401:
            self.log("✅ Protected endpoint correctly rejected unauthenticated request")
            return True
        else:
            self.log(f"❌ Protected endpoint should return 401, got {response.status_code}", "ERROR")
            return False
            
    def test_get_current_user(self):
        """Test GET /api/auth/me endpoint with valid token"""
        self.log("Testing get current user info...")
        
        if not self.auth_token:
            self.log("❌ No auth token available for testing", "ERROR")
            return False
            
        url = f"{self.base_url}/auth/me"
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        response = self.session.get(url, headers=headers)
        
        if response.status_code == 200:
            data = response.json()
            if "email" in data and "full_name" in data:
                self.log(f"✅ Current user info retrieved: {data['full_name']} ({data['email']})")
                return True
            else:
                self.log("❌ User info response missing required fields", "ERROR")
                return False
        else:
            self.log(f"❌ Get current user failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_create_order(self):
        """Test POST /api/orders endpoint"""
        self.log("Testing order creation...")
        
        if not self.auth_token:
            self.log("❌ No auth token available for testing", "ERROR")
            return False
            
        # Sample FiveM hosting order as specified in requirements
        order_data = {
            "items": [
                {
                    "service_name": "FiveM Server Hosting",
                    "service_category": "game_server",
                    "plan_name": "Professional Plan",
                    "price": 249.0,
                    "billing_cycle": "monthly",
                    "specifications": {
                        "slots": 64,
                        "ram": "8GB",
                        "storage": "50GB SSD",
                        "location": "Turkey"
                    }
                }
            ],
            "customer_notes": "Need server setup for roleplay community"
        }
        
        url = f"{self.base_url}/orders"
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        response = self.session.post(url, json=order_data, headers=headers)
        
        if response.status_code == 200:
            data = response.json()
            if "id" in data and "total_amount" in data:
                self.created_order_id = data["id"]
                self.log(f"✅ Order created successfully - ID: {self.created_order_id}")
                self.log(f"✅ Total amount: ₺{data['total_amount']}")
                self.log(f"✅ Status: {data['status']}")
                return True
            else:
                self.log("❌ Order creation response missing required fields", "ERROR")
                return False
        else:
            self.log(f"❌ Order creation failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_get_user_orders(self):
        """Test GET /api/orders endpoint"""
        self.log("Testing get user orders...")
        
        if not self.auth_token:
            self.log("❌ No auth token available for testing", "ERROR")
            return False
            
        url = f"{self.base_url}/orders"
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        response = self.session.get(url, headers=headers)
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                self.log(f"✅ Retrieved {len(data)} orders for user")
                if len(data) > 0:
                    self.log(f"✅ First order: ID {data[0]['id']}, Amount: ₺{data[0]['total_amount']}")
                return True
            else:
                self.log("❌ Orders response should be a list", "ERROR")
                return False
        else:
            self.log(f"❌ Get user orders failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_get_specific_order(self):
        """Test GET /api/orders/{order_id} endpoint"""
        self.log("Testing get specific order...")
        
        if not self.auth_token:
            self.log("❌ No auth token available for testing", "ERROR")
            return False
            
        if not self.created_order_id:
            self.log("❌ No order ID available for testing", "ERROR")
            return False
            
        url = f"{self.base_url}/orders/{self.created_order_id}"
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        response = self.session.get(url, headers=headers)
        
        if response.status_code == 200:
            data = response.json()
            if "id" in data and data["id"] == self.created_order_id:
                self.log(f"✅ Retrieved specific order: {data['id']}")
                self.log(f"✅ Order details: {len(data['items'])} items, ₺{data['total_amount']} total")
                return True
            else:
                self.log("❌ Specific order response missing or incorrect", "ERROR")
                return False
        else:
            self.log(f"❌ Get specific order failed - Status: {response.status_code}, Response: {response.text}", "ERROR")
            return False
            
    def test_invalid_token_access(self):
        """Test accessing protected endpoints with invalid token"""
        self.log("Testing access with invalid token...")
        
        url = f"{self.base_url}/auth/me"
        headers = {"Authorization": "Bearer invalid-token-12345"}
        response = self.session.get(url, headers=headers)
        
        if response.status_code == 401:
            self.log("✅ Invalid token correctly rejected")
            return True
        else:
            self.log(f"❌ Invalid token should return 401, got {response.status_code}", "ERROR")
            return False
            
    def run_all_tests(self):
        """Run comprehensive test suite"""
        self.log("=" * 60)
        self.log("STARTING LIMITHANE BACKEND COMPREHENSIVE TESTING")
        self.log("=" * 60)
        
        test_results = {}
        
        # Test sequence following the requirements
        tests = [
            ("User Registration", self.test_user_registration),
            ("Protected Endpoint Without Token", self.test_protected_endpoint_without_token),
            ("Get Current User Info", self.test_get_current_user),
            ("Create Order", self.test_create_order),
            ("Get User Orders", self.test_get_user_orders),
            ("Get Specific Order", self.test_get_specific_order),
            ("Invalid Token Access", self.test_invalid_token_access)
        ]
        
        for test_name, test_func in tests:
            self.log(f"\n--- Running: {test_name} ---")
            try:
                result = test_func()
                test_results[test_name] = result
                if result:
                    self.log(f"✅ {test_name}: PASSED")
                else:
                    self.log(f"❌ {test_name}: FAILED")
            except Exception as e:
                self.log(f"❌ {test_name}: ERROR - {str(e)}", "ERROR")
                test_results[test_name] = False
                
        # Summary
        self.log("\n" + "=" * 60)
        self.log("TEST SUMMARY")
        self.log("=" * 60)
        
        passed = sum(1 for result in test_results.values() if result)
        total = len(test_results)
        
        for test_name, result in test_results.items():
            status = "✅ PASSED" if result else "❌ FAILED"
            self.log(f"{test_name}: {status}")
            
        self.log(f"\nOverall: {passed}/{total} tests passed")
        
        if passed == total:
            self.log("🎉 ALL TESTS PASSED - Backend authentication and order management working correctly!")
            return True
        else:
            self.log("⚠️ SOME TESTS FAILED - Check logs above for details")
            return False

if __name__ == "__main__":
    tester = LimithaneBackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)