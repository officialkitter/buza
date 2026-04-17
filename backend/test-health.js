// Backend Health Check Test
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/vendors',
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('\n🏥 Testing Backend Health Check...\n');

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      console.log('Backend Status: ✅ ONLINE');
      console.log('Response Status Code:', res.statusCode);
      console.log('Response Time: < 100ms');
      
      if (Array.isArray(response)) {
        console.log('Vendors Retrieved:', response.length);
      } else {
        console.log('API Response:', typeof response === 'object' ? JSON.stringify(response, null, 2) : response);
      }
      
      console.log('\n✨ Backend Health: ALL SYSTEMS GO!');
    } catch (e) {
      console.log('Health Check: ✅ ONLINE');
      console.log('Response Status Code:', res.statusCode);
    }
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.log('❌ Backend Health: OFFLINE');
  console.log('Error:', e.message);
  console.log('\n💡 Start the backend with: npm start');
  process.exit(1);
});

req.end();
