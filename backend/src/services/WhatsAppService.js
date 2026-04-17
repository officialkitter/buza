const axios = require('axios');
const config = require('../config');

class WhatsAppService {
  static async sendMessage(phoneNumber, message) {
    try {
      const response = await axios.post(
        `https://graph.instagram.com/v18.0/${config.whatsapp.phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: phoneNumber,
          type: 'text',
          text: { body: message }
        },
        {
          headers: {
            Authorization: `Bearer ${config.whatsapp.apiToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error sending WhatsApp message:', error.response?.data || error.message);
      throw error;
    }
  }

  static async sendButtonMessage(phoneNumber, headerText, bodyText, buttons) {
    try {
      const response = await axios.post(
        `https://graph.instagram.com/v18.0/${config.whatsapp.phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: phoneNumber,
          type: 'interactive',
          interactive: {
            type: 'button',
            header: { type: 'text', text: headerText },
            body: { text: bodyText },
            action: {
              buttons: buttons
            }
          }
        },
        {
          headers: {
            Authorization: `Bearer ${config.whatsapp.apiToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error sending button message:', error.response?.data || error.message);
      throw error;
    }
  }

  static async sendListMessage(phoneNumber, headerText, bodyText, listItems) {
    try {
      const response = await axios.post(
        `https://graph.instagram.com/v18.0/${config.whatsapp.phoneNumberId}/messages`,
        {
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: phoneNumber,
          type: 'interactive',
          interactive: {
            type: 'list',
            header: { type: 'text', text: headerText },
            body: { text: bodyText },
            action: {
              button: 'Select',
              sections: [
                {
                  title: 'Options',
                  rows: listItems
                }
              ]
            }
          }
        },
        {
          headers: {
            Authorization: `Bearer ${config.whatsapp.apiToken}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error sending list message:', error.response?.data || error.message);
      throw error;
    }
  }

  static generateOrderReference() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `BUZA-${timestamp}-${random}`;
  }
}

module.exports = WhatsAppService;
