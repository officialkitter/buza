const WhatsAppService = require('./WhatsAppService');
const Customer = require('../models/Customer');
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const MenuItem = require('../models/MenuItem');
const Vendor = require('../models/Vendor');

class ChatbotService {
  static async handleIncomingMessage(phoneNumber, messageText) {
    try {
      const customer = await Customer.findOrCreate(phoneNumber);
      const messageUpper = messageText.toUpperCase().trim();

      // Greetings
      if (messageUpper.includes('HI') || messageUpper.includes('HELLO') || messageUpper.includes('START')) {
        return await this.sendGreeting(phoneNumber);
      }

      // Menu request
      if (messageUpper.includes('MENU') || messageUpper.includes('FOOD')) {
        return await this.sendMenuOptions(phoneNumber);
      }

      // Help/Info
      if (messageUpper.includes('HELP') || messageUpper.includes('INFO')) {
        return await this.sendHelpInfo(phoneNumber);
      }

      // Default response
      await WhatsAppService.sendMessage(
        phoneNumber,
        'Thank you for messaging BUZA! 👋\n\nReply with:\n📋 MENU - View our food options\n❓ HELP - Get assistance\n🔄 ORDER - Check your order status'
      );

      return { success: true };
    } catch (error) {
      console.error('Error handling message:', error);
      throw error;
    }
  }

  static async sendGreeting(phoneNumber) {
    const message = `Welcome to BUZA! 🍽️\n\nYour WhatsApp food ordering platform at UDOM with FREE DELIVERY!\n\n📋 Available Food:\n• Rice & Stews\n• Chips & Snacks\n• Fast Food\n• Local Meals\n\nReply with MENU to browse our options!`;

    await WhatsAppService.sendMessage(phoneNumber, message);
    return { success: true };
  }

  static async sendMenuOptions(phoneNumber) {
    try {
      const vendors = await Vendor.findAll();
      const categories = ['Rice', 'Chips', 'Fast Food', 'Local Meals'];

      let message = 'Our Menu Categories:\n\n';
      categories.forEach((cat, idx) => {
        message += `${idx + 1}. ${cat}\n`;
      });
      message += '\nReply with the category number or vendor name!';

      await WhatsAppService.sendMessage(phoneNumber, message);
      return { success: true };
    } catch (error) {
      console.error('Error sending menu:', error);
      throw error;
    }
  }

  static async sendHelpInfo(phoneNumber) {
    const message = `BUZA Help Center 📞\n\nHow to order:\n1️⃣ Browse menu\n2️⃣ Select your food\n3️⃣ Confirm order\n4️⃣ Choose payment method\n5️⃣ Wait for delivery\n\nPayment Methods:\n💳 M-Pesa\n💳 Tigo Pesa\n💳 Airtel Money\n💳 HaloPesa\n💵 Cash on Delivery\n\nNeed more help? Contact us!`;

    await WhatsAppService.sendMessage(phoneNumber, message);
    return { success: true };
  }

  static async sendOrderConfirmation(phoneNumber, orderData) {
    const message = `✅ Order Confirmed!\n\nOrder Reference: ${orderData.order_number}\nTotal: TZS ${orderData.total_amount}\n\nVendor will prepare your order shortly!\n\nPayment method: ${orderData.payment_method}`;

    await WhatsAppService.sendMessage(phoneNumber, message);
  }

  static async sendPaymentInstructions(phoneNumber, orderData) {
    let paymentMessage = `💰 Payment Instructions\n\nOrder: ${orderData.order_number}\nAmount: TZS ${orderData.total_amount}\n\n`;

    switch (orderData.payment_method) {
      case 'mpesa':
        paymentMessage += '📱 M-Pesa:\n1. Open M-Pesa menu\n2. Select "Lipa Na M-Pesa Online"\n3. Reference: ' + orderData.order_number;
        break;
      case 'tigo':
        paymentMessage += '📱 Tigo Pesa:\n1. Dial *150#\n2. Select "Send Money"\n3. Amount & Reference';
        break;
      case 'airtel':
        paymentMessage += '📱 Airtel Money:\n1. Dial *150#\n2. Select "Send Money"\n3. Amount & Reference';
        break;
      case 'cash':
        paymentMessage += '💵 Cash on Delivery:\nPay directly to driver upon delivery.';
        break;
    }

    await WhatsAppService.sendMessage(phoneNumber, paymentMessage);
  }
}

module.exports = ChatbotService;
