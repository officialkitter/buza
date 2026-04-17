const bcrypt = require('bcryptjs');
const { run, get } = require('../src/db');
require('dotenv').config();

async function createAdmin() {
  try {
    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'admin_password';
    const email = process.env.ADMIN_EMAIL || 'admin@buza.local';

    const hashed = await bcrypt.hash(password, 10);

    // Check if user exists by email or phone
    const existing = await get('SELECT * FROM users WHERE email = ? OR phone_number = ?', [email, username]);
    if (existing) {
      console.log('Admin user already exists:', existing.id, existing.email || existing.phone_number);
      process.exit(0);
    }

    const result = await run(`INSERT INTO users (phone_number, password, first_name, last_name, email, role) VALUES (?, ?, ?, ?, ?, ?)
      `, [username, hashed, 'BUZA', 'Admin', email, 'admin']);

    console.log('Admin user created with id', result.lastID);
    console.log('Credentials — username/email:', email, ' password:', password);
    process.exit(0);
  } catch (e) {
    console.error('Failed to create admin:', e);
    process.exit(1);
  }
}

createAdmin();
