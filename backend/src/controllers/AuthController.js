const { db, run, get } = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Create users table if it doesn't exist
const initializeUsersTable = async () => {
  try {
    await run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phone_number TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        first_name TEXT,
        last_name TEXT,
        email TEXT,
        location TEXT,
        profile_image TEXT,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create promotions table
    await run(`
      CREATE TABLE IF NOT EXISTS promotions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        discount_type TEXT DEFAULT 'percentage',
        discount_value REAL NOT NULL,
        min_order_amount REAL DEFAULT 0,
        max_uses INTEGER DEFAULT -1,
        current_uses INTEGER DEFAULT 0,
        promo_code TEXT UNIQUE,
        start_date DATETIME,
        end_date DATETIME,
        is_active INTEGER DEFAULT 1,
        apply_to_all INTEGER DEFAULT 1,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create user promotions (track which promos are available to which users)
    await run(`
      CREATE TABLE IF NOT EXISTS user_promotions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        promotion_id INTEGER NOT NULL,
        redeemed INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (promotion_id) REFERENCES promotions(id)
      )
    `);

    console.log('✓ User and promotion tables initialized');
    // Ensure users table has a role column (migrate if needed)
    try {
      await run(`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'`, [], true);
    } catch (e) {
      // ignore if column exists or ALTER not supported
    }

    // Role changes audit table
    try {
      await run(`
        CREATE TABLE IF NOT EXISTS role_changes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          changed_by INTEGER,
          from_role TEXT,
          to_role TEXT,
          reason TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);
    } catch (e) {
      console.error('Error creating role_changes table:', e);
    }
  } catch (error) {
    console.error('Error initializing user tables:', error);
    throw error;
  }
};

// Helper: send email when configured
const sendRoleChangeEmail = async (toEmail, subject, text) => {
  try {
    const nodemailer = require('nodemailer');
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.FROM_EMAIL || 'no-reply@buza.local';

    if (!host || !port || !user || !pass) return false;

    const transporter = nodemailer.createTransport({
      host,
      port: parseInt(port, 10),
      secure: port === '465' || parseInt(port, 10) === 465,
      auth: { user, pass }
    });

    await transporter.sendMail({ from, to: toEmail, subject, text });
    return true;
  } catch (e) {
    console.error('Error sending email:', e);
    return false;
  }
};

// Register User
const registerUser = async (req, res) => {
  try {
    const { phone_number, password, first_name, last_name, email, location } = req.body;

    if (!phone_number || !password) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and password are required'
      });
    }

    // Check if user exists
    const existingUser = await get('SELECT * FROM users WHERE phone_number = ?', [phone_number]);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this phone number already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const result = await run(
      `INSERT INTO users (phone_number, password, first_name, last_name, email, location)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [phone_number, hashedPassword, first_name || '', last_name || '', email || '', location || '']
    );

    // Generate JWT
    const token = jwt.sign(
      { id: result.lastID, phone_number },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: result.lastID,
        phone_number,
        first_name: first_name || '',
        last_name: last_name || ''
      },
      token
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { phone_number, password } = req.body;

    if (!phone_number || !password) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and password are required'
      });
    }

    // Find user
    const user = await get('SELECT * FROM users WHERE phone_number = ?', [phone_number]);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid phone number or password'
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid phone number or password'
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, phone_number: user.phone_number },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: user.id,
        phone_number: user.phone_number,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        location: user.location
      },
      token
    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get User Profile
const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await get('SELECT id, phone_number, first_name, last_name, email, location, profile_image FROM users WHERE id = ?', [userId]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: list users
const getAllUsers = async (req, res) => {
  try {
    // only allow admin users
    const requester = await get('SELECT role FROM users WHERE id = ?', [req.user.id]);
    if (!requester || requester.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const { all } = require('../db');
    const users = await all('SELECT id, phone_number, first_name, last_name, email, location, role, profile_image as avatar FROM users');
    res.status(200).json({ success: true, data: users || [] });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: change user role
const changeUserRole = async (req, res) => {
  try {
    const targetId = parseInt(req.params.id, 10);
    const { role } = req.body;

    if (!role) return res.status(400).json({ success: false, message: 'role required' });

    // only admins
    const requester = await get('SELECT role, email FROM users WHERE id = ?', [req.user.id]);
    if (!requester || requester.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const user = await get('SELECT id, email, role FROM users WHERE id = ?', [targetId]);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    await run('UPDATE users SET role = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [role, targetId]);

    // persist audit
    await run('INSERT INTO role_changes (user_id, changed_by, from_role, to_role) VALUES (?, ?, ?, ?)', [targetId, req.user.id, user.role || 'user', role]);

    // send confirmation email if available
    if (user.email) {
      const subject = 'BUZA role updated';
      const text = `Your BUZA account role has been changed to ${role}. If this was not you, contact support.`;
      sendRoleChangeEmail(user.email, subject, text).catch(() => {});
    }

    res.status(200).json({ success: true, message: 'Role updated' });
  } catch (error) {
    console.error('Error changing user role:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: list role changes
const getRoleChanges = async (req, res) => {
  try {
    const requester = await get('SELECT role FROM users WHERE id = ?', [req.user.id]);
    if (!requester || requester.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    const { all } = require('../db');
    const rows = await all(`SELECT rc.*, u.first_name as user_first, u.last_name as user_last, cb.first_name as changed_by_first, cb.last_name as changed_by_last
      FROM role_changes rc
      LEFT JOIN users u ON u.id = rc.user_id
      LEFT JOIN users cb ON cb.id = rc.changed_by
      ORDER BY rc.created_at DESC LIMIT 500`);
    res.status(200).json({ success: true, data: rows || [] });
  } catch (error) {
    console.error('Error fetching role changes:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin: export role changes as CSV
const exportRoleChangesCsv = async (req, res) => {
  try {
    const requester = await get('SELECT role FROM users WHERE id = ?', [req.user.id]);
    if (!requester || requester.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    const { all } = require('../db');
    const rows = await all(`SELECT rc.*, u.first_name as user_first, u.last_name as user_last, u.email as user_email, cb.first_name as changed_by_first, cb.last_name as changed_by_last
      FROM role_changes rc
      LEFT JOIN users u ON u.id = rc.user_id
      LEFT JOIN users cb ON cb.id = rc.changed_by
      ORDER BY rc.created_at DESC`);

    const csvHeader = 'id,user, user_email,from_role,to_role,changed_by,created_at\n';
    const csvRows = rows.map(r => {
      const user = `${r.user_first || ''} ${r.user_last || ''}`.trim();
      const changedBy = `${r.changed_by_first || ''} ${r.changed_by_last || ''}`.trim();
      return `${r.id},"${user}","${r.user_email || ''}",${r.from_role || ''},${r.to_role || ''},"${changedBy}","${r.created_at}"`;
    }).join('\n');

    const csv = csvHeader + csvRows;
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="role_changes.csv"');
    res.send(csv);
  } catch (error) {
    console.error('Error exporting role changes:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update User Profile
const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { first_name, last_name, email, location, profile_image } = req.body;

    await run(
      `UPDATE users SET 
        first_name = ?, last_name = ?, email = ?, location = ?, profile_image = ?,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [first_name || '', last_name || '', email || '', location || '', profile_image || null, userId]
    );

    const updatedUser = await get(
      'SELECT id, phone_number, first_name, last_name, email, location, profile_image FROM users WHERE id = ?',
      [userId]
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin Register
const adminRegister = async (req, res) => {
  try {
    const { email, phone_number, password } = req.body;

    if (!email && !phone_number) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone number is required'
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required'
      });
    }

    // Check if user exists
    const identifier = email || phone_number;
    const identifierColumn = email ? 'email' : 'phone_number';
    
    const existingUser = await get(
      `SELECT * FROM users WHERE ${identifierColumn} = ?`,
      [identifier]
    );
    
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email or phone already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert admin user
    const userPhone = phone_number || 'admin-' + Date.now();
    const result = await run(
      `INSERT INTO users (phone_number, password, email, role, first_name, last_name)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userPhone, hashedPassword, email || '', 'admin', 'Admin', 'User']
    );

    // Generate JWT
    const token = jwt.sign(
      { id: result.lastInsertRowid, phone_number: userPhone, role: 'admin' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      message: 'Admin account created successfully',
      user: {
        id: result.lastInsertRowid,
        email: email || '',
        phone_number: userPhone,
        role: 'admin'
      },
      token
    });
  } catch (error) {
    console.error('Error registering admin:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Admin Login
const adminLogin = async (req, res) => {
  try {
    const { email, phone_number, password } = req.body;

    if (!email && !phone_number) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone number is required'
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required'
      });
    }

    // Find user by email or phone
    let user;
    if (email) {
      user = await get('SELECT * FROM users WHERE email = ? AND role = ?', [email, 'admin']);
    } else {
      user = await get('SELECT * FROM users WHERE phone_number = ? AND role = ?', [phone_number, 'admin']);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials or not an admin'
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, phone_number: user.phone_number, role: 'admin' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '30d' }
    );

    res.status(200).json({
      success: true,
      message: 'Admin login successful',
      user: {
        id: user.id,
        email: user.email,
        phone_number: user.phone_number,
        role: 'admin'
      },
      token
    });
  } catch (error) {
    console.error('Error logging in admin:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Available Promotions for User
const getUserPromotions = async (req, res) => {
  try {
    const userId = req.user?.id;

    // Get all active promotions (apply_to_all = 1)
    let query = `
      SELECT * FROM promotions 
      WHERE is_active = 1 
      AND (start_date IS NULL OR start_date <= CURRENT_TIMESTAMP)
      AND (end_date IS NULL OR end_date >= CURRENT_TIMESTAMP)
    `;

    if (userId) {
      // If logged in, also get user-specific promotions
      query = `
        SELECT DISTINCT p.* FROM promotions p
        LEFT JOIN user_promotions up ON p.id = up.promotion_id AND up.user_id = ?
        WHERE p.is_active = 1 
        AND (p.start_date IS NULL OR p.start_date <= CURRENT_TIMESTAMP)
        AND (p.end_date IS NULL OR p.end_date >= CURRENT_TIMESTAMP)
        AND (p.apply_to_all = 1 OR up.promotion_id IS NOT NULL)
      `;
    }

    const { all } = require('../db');
    const promotions = await all(query, userId ? [userId] : []);

    res.status(200).json({
      success: true,
      data: promotions || []
    });
  } catch (error) {
    console.error('Error fetching promotions:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  initializeUsersTable,
  registerUser,
  loginUser,
  adminLogin,
  adminRegister,
  getUserProfile,
  updateUserProfile,
  getUserPromotions,
  getAllUsers,
  changeUserRole,
  getRoleChanges,
  exportRoleChangesCsv
};
