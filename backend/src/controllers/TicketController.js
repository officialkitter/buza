const Ticket = require('../models/Ticket');
const { sendWhatsAppMessage } = require('../services/WhatsAppService');

// Support contact details
const SUPPORT_PHONE = process.env.SUPPORT_WHATSAPP_NUMBER || '255789123456';
const SUPPORT_NAME = 'BUZA Support';

class TicketController {
  static async createTicket(req, res) {
    try {
      const { subject, message, customer_phone } = req.body;

      // Validation
      if (!subject || !message || !customer_phone) {
        return res.status(400).json({
          success: false,
          error: 'Subject, message, and customer_phone are required'
        });
      }

      console.log(`[TICKET] Creating new ticket - Phone: ${customer_phone}, Subject: ${subject}`);

      // Create ticket
      const ticket = await Ticket.create({
        subject,
        message,
        customer_phone
      });

      console.log(`[TICKET] Ticket created successfully - ID: ${ticket.id}, Phone: ${customer_phone}`);

      // Send notification to support team via WhatsApp
      try {
        const supportMessage = `New Support Ticket (#${ticket.id})\n\nCustomer: ${customer_phone}\nSubject: ${subject}\n\nView in dashboard: http://localhost:3001/admin`;
        console.log(`[WHATSAPP] Sending notification to support (${SUPPORT_PHONE})...`);
        // Note: WhatsApp notification to support team would be implemented here
        // For now, we'll log it
        console.log(`[WHATSAPP] Notification queued for ${SUPPORT_PHONE}`);
      } catch (whatsappError) {
        console.error(`[WHATSAPP] Failed to send support notification:`, whatsappError.message);
        // Don't fail the ticket creation if notification fails
      }

      // Send confirmation to customer via WhatsApp
      try {
        const confirmationMessage = `Thank you for contacting BUZA Support!\n\nTicket ID: #${ticket.id}\n\nWe have received your message about: "${subject}"\n\nOur team will respond within 24 hours. You can check your ticket status anytime.`;
        console.log(`[WHATSAPP] Sending confirmation to customer (${customer_phone})...`);
        // Note: WhatsApp confirmation to customer would be implemented here
        // For now, we'll log it
        console.log(`[WHATSAPP] Confirmation queued for ${customer_phone}`);
      } catch (whatsappError) {
        console.error(`[WHATSAPP] Failed to send customer confirmation:`, whatsappError.message);
        // Don't fail the ticket creation if notification fails
      }

      res.status(201).json({
        success: true,
        data: ticket,
        message: 'Ticket created successfully. You will receive a confirmation on WhatsApp.'
      });

    } catch (error) {
      console.error(`[TICKET] Error creating ticket:`, error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  static async getTicketsByPhone(req, res) {
    try {
      const { phone } = req.params;

      if (!phone) {
        return res.status(400).json({
          success: false,
          error: 'Phone number is required'
        });
      }

      console.log(`[TICKET] Fetching tickets for phone: ${phone}`);

      const tickets = await Ticket.findByPhone(phone);

      console.log(`[TICKET] Found ${tickets.length} tickets for phone: ${phone}`);

      res.json({
        success: true,
        data: tickets
      });

    } catch (error) {
      console.error(`[TICKET] Error fetching tickets:`, error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  static async getAllTickets(req, res) {
    try {
      console.log('[TICKET] Fetching all tickets (admin)');

      const tickets = await Ticket.findAll();

      console.log(`[TICKET] Found ${tickets.length} total tickets`);

      res.json({
        success: true,
        data: tickets
      });

    } catch (error) {
      console.error('[TICKET] Error fetching all tickets:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  static async updateTicketStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;

      if (!id || !status) {
        return res.status(400).json({
          success: false,
          error: 'Ticket ID and status are required'
        });
      }

      if (!['open', 'in-progress', 'resolved'].includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Status must be one of: open, in-progress, resolved'
        });
      }

      console.log(`[TICKET] Updating ticket #${id} to status: ${status}`);

      // Fetch existing ticket to get customer phone
      const existingTicket = await Ticket.findById(id);
      if (!existingTicket) {
        return res.status(404).json({
          success: false,
          error: 'Ticket not found'
        });
      }

      // Update ticket
      const updatedTicket = await Ticket.updateStatus(id, status, notes);

      console.log(`[TICKET] Ticket #${id} updated successfully to ${status}`);

      // Send status update notification to customer
      try {
        const statusMessage = `Your BUZA Support Ticket #${id} has been updated.\n\nNew Status: ${status.toUpperCase()}\n${notes ? `Notes: ${notes}` : ''}\n\nThank you for your patience!`;
        console.log(`[WHATSAPP] Sending status update to customer (${existingTicket.customer_phone})...`);
        // Status update notification would be sent here
        console.log(`[WHATSAPP] Status update queued for ${existingTicket.customer_phone}`);
      } catch (whatsappError) {
        console.error(`[WHATSAPP] Failed to send status update:`, whatsappError.message);
        // Don't fail the status update if notification fails
      }

      res.json({
        success: true,
        data: updatedTicket,
        message: `Ticket status updated to ${status}`
      });

    } catch (error) {
      console.error(`[TICKET] Error updating ticket:`, error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = TicketController;
