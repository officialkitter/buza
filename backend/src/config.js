require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'buza_db',
    user: process.env.DB_USER || 'buza_user',
    password: process.env.DB_PASSWORD || ''
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your_secret_key'
  },
  whatsapp: {
    businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
    phoneNumberId: process.env.WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
    apiToken: process.env.WHATSAPP_API_TOKEN,
    webhookToken: process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin_password'
  },
  urls: {
    api: process.env.API_URL || 'http://localhost:5000',
    frontend: process.env.FRONTEND_URL || 'http://localhost:3000'
  }
};

module.exports = config;
