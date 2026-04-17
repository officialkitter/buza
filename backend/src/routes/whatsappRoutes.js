const express = require('express');
const ChatbotService = require('../services/ChatbotService');
const config = require('../config');

const router = express.Router();

// Webhook verification for WhatsApp
router.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === config.whatsapp.webhookToken) {
      res.status(200).send(challenge);
    } else {
      res.sendStatus(403);
    }
  }
});

// Webhook for incoming WhatsApp messages
router.post('/webhook', async (req, res) => {
  const body = req.body;

  try {
    if (body.object) {
      if (
        body.entry &&
        body.entry[0].changes &&
        body.entry[0].changes[0].value.messages &&
        body.entry[0].changes[0].value.messages[0]
      ) {
        const message = body.entry[0].changes[0].value.messages[0];
        const phoneNumber = message.from;
        const messageText = message.text?.body || '';

        // Handle incoming message
        await ChatbotService.handleIncomingMessage(phoneNumber, messageText);
      }
      res.sendStatus(200);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.sendStatus(200); // Return 200 to prevent WhatsApp retries
  }
});

module.exports = router;
