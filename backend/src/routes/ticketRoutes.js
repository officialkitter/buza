const express = require('express');
const router = express.Router();
const TicketController = require('../controllers/TicketController');

// Public routes
// Create a new support ticket
router.post('/tickets', TicketController.createTicket);

// Get user's tickets by phone number
router.get('/tickets/:phone', TicketController.getTicketsByPhone);

// Admin routes (would require auth middleware in production)
// Get all tickets
router.get('/tickets', TicketController.getAllTickets);

// Update ticket status
router.patch('/tickets/:id/status', TicketController.updateTicketStatus);

module.exports = router;
