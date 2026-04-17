// Database Connection Test Script
const { db, all } = require('./src/db.js');

console.log('\n🧪 Testing SQLite Database Connection...\n');

all('SELECT name FROM sqlite_master WHERE type="table"')
  .then(tables => {
    console.log('✅ SQLite Connection: SUCCESS');
    console.log('📊 Tables Found: ' + tables.length);
    tables.forEach(t => console.log('   - ' + t.name));
    console.log('\n✨ Database setup is complete!\n');
    process.exit(0);
  })
  .catch(err => {
    console.log('❌ SQLite Connection: FAILED');
    console.log('Error:', err.message);
    process.exit(1);
  });
