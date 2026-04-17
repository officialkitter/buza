// WhatsApp API Test Script
const https = require('https');

const BUSINESS_ACCOUNT_ID = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
const PHONE_NUMBER_ID = process.env.WHATSAPP_BUSINESS_PHONE_NUMBER_ID;
const API_TOKEN = process.env.WHATSAPP_API_TOKEN;
const API_VERSION = process.env.WHATSAPP_API_VERSION || 'v18.0';

console.log('\n📱 Testing WhatsApp Business API Configuration...\n');

// Test 1: Check environment variables
console.log('🔧 Configuration Check:');
console.log('Business Account ID:', BUSINESS_ACCOUNT_ID ? '✅ Set' : '❌ Missing');
console.log('Phone Number ID:', PHONE_NUMBER_ID ? '✅ Set' : '❌ Missing');
console.log('API Token:', API_TOKEN ? '✅ Set' : '❌ Missing');
console.log('API Version:', API_VERSION);
console.log();

// Test 2: Test API connection
if (BUSINESS_ACCOUNT_ID && PHONE_NUMBER_ID && API_TOKEN) {
  console.log('🌐 Testing API Connection...');

  const options = {
    hostname: 'graph.facebook.com',
    path: `/${API_VERSION}/${PHONE_NUMBER_ID}`,
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json'
    }
  };

  const req = https.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      console.log('Response Status:', res.statusCode);

      if (res.statusCode === 200) {
        try {
          const response = JSON.parse(data);
          console.log('✅ API Connection: SUCCESS');
          console.log('Phone Number:', response.display_phone_number || 'N/A');
          console.log('Account Status:', response.account_mode || 'N/A');
        } catch (e) {
          console.log('✅ API Connection: SUCCESS (response received)');
        }
      } else {
        console.log('❌ API Connection: FAILED');
        console.log('Response:', data);
        console.log('\n💡 Possible issues:');
        console.log('- Invalid API token');
        console.log('- Wrong Phone Number ID');
        console.log('- Account not verified');
      }
    });
  });

  req.on('error', (e) => {
    console.log('❌ API Connection: ERROR');
    console.log('Error:', e.message);
    console.log('\n💡 Check your internet connection');
  });

  req.end();
} else {
  console.log('❌ Cannot test API - missing credentials');
  console.log('Please complete WhatsApp setup first');
}

console.log('\n📋 Next Steps:');
console.log('1. Complete Meta Developer Console setup');
console.log('2. Obtain all API credentials');
console.log('3. Update .env file');
console.log('4. Run this test again');
console.log('5. Configure webhook URL');
console.log('6. Test message sending/receiving');
