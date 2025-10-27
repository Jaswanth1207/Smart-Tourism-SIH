// Simple test to verify React Native can connect to the server
// Run with: node test-connection.js

const axios = require('axios');

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

console.log('🚀 Testing connection to SafeTrails API...');
console.log('🌐 API Base URL:', API_BASE_URL);

async function testConnection() {
  try {
    // Test health endpoint
    console.log('\n📊 Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health check successful!');
    console.log('📋 Health response:', healthResponse.data);

    // Test registration
    console.log('\n👤 Testing registration...');
    const regData = {
      firstName: "Connection Test User",
      lastName: "Testing",
      email: `test${Date.now()}@connection.test`,
      password: "TestPassword123!",
      phone: "+1234567890"
    };

    const regResponse = await axios.post(`${API_BASE_URL}/api/auth/register`, regData, {
      headers: { 'Content-Type': 'application/json' }
    });
    console.log('✅ Registration successful!');
    console.log('🎫 Token received:', regResponse.data.token.substring(0, 20) + '...');

    // Test KYC submission
    console.log('\n📋 Testing KYC submission...');
    const kycData = {
      aadhaarNumber: `${Math.floor(Math.random() * 1000000000000)}`,
      fullName: "Connection Test User",
      dateOfBirth: "1990-01-01",
      address: "123 Test Address, Test City",
      phoneNumber: "+1234567890",
      email: regData.email,
      documentType: "AADHAAR",
      documentNumber: `AADHAAR${Math.floor(Math.random() * 1000000000000)}`,
      documentImage: "test_document_image",
      selfieImage: "test_selfie_image"
    };

    const kycResponse = await axios.post(`${API_BASE_URL}/api/auth/kyc/submit`, kycData, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${regResponse.data.token}`
      }
    });
    console.log('✅ KYC submission successful!');
    console.log('📦 KYC response:', kycResponse.data);

    console.log('\n🎉 All tests passed! Connection is working perfectly.');

  } catch (error) {
    console.log('\n❌ Connection test failed!');
    console.log('Error details:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    });
  }
}

testConnection();