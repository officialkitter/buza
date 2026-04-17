require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const config = require('./config');
const { createTables } = require('./models/schema');
const { initializeUsersTable } = require('./controllers/AuthController');

// Import routes
const vendorRoutes = require('./routes/vendorRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const whatsappRoutes = require('./routes/whatsappRoutes');
const contentRoutes = require('./routes/contentRoutes');
const authRoutes = require('./routes/authRoutes');
const promotionRoutes = require('./routes/promotionRoutes');
const ticketRoutes = require('./routes/ticketRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Serve static files (uploads directory)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'BUZA Backend is running', timestamp: new Date() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/promotions', promotionRoutes);
app.use('/api', vendorRoutes);
app.use('/api', menuRoutes);
app.use('/api', orderRoutes);
app.use('/api/whatsapp', whatsappRoutes);
app.use('/api/content', contentRoutes);
app.use('/api', ticketRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, error: err.message });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// Initialize database and start server
const startServer = async () => {
  try {
    console.log('🔧 Initializing database...');
    await createTables();
    await initializeUsersTable();
    
    app.listen(config.port, () => {
      console.log(`BUZA Backend running on port ${config.port}`);
      console.log(`Environment: ${config.nodeEnv}`);
      console.log(`WhatsApp integration ready`);
      console.log(`API URL: ${config.urls.api}`);
      console.log(`Database: SQLite (${require('path').join(__dirname, '..', 'buza.db')})`);
      console.log(`Authentication enabled`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
