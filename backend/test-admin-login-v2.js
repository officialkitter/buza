// Admin Login Test Script v2
const http = require('http');

const adminCredentials = {
  email: 'admin@buzaplatform.com',
  password: 'YCHFB48ZHtzM6ARD'
};

const postData = JSON.stringify(adminCredentials);

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/admin/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('\n🧪 Testing Admin Login (v2)...\n');
console.log('Endpoint: POST /api/auth/admin/login');
console.log('Email:', adminCredentials.email);
console.log('\n');

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      console.log('Response Status:', res.statusCode);
      
      if (res.statusCode === 200 && response.token) {
        console.log('✅ Admin Login: SUCCESS');
        console.log('Token:', response.token.substring(0, 30) + '...');
        console.log('Admin ID:', response.userId || response.adminId || 'Created');
        console.log('\n📝 Save these credentials securely:');
        console.log('   Email: ' + adminCredentials.email);
        console.log('   Password: ' + adminCredentials.password);
      } else {
        console.log('❌ Admin Login: FAILED');
        console.log('Response:', response.message || data);
      }
    } catch (e) {
      console.log('❌ Error parsing response:', e.message);
      console.log('Raw response:', data);
    }
    process.exit(0);
  });
});

req.on('error', (e) => {
  console.log('❌ Request Error:', e.message);
  console.log('\n📝 Make sure backend is running: npm start');
  process.exit(1);
});

req.write(postData);
req.end();
