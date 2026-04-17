import React, { useEffect, useState } from 'react';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import api from '../services/api';
import '../styles/Home.css';
import '../styles/Contact.css';

const SUPPORT_WHATSAPP_NUMBER = '255789123456';
const SUPPORT_EMAIL = 'support@buza.dodoma.example';

function ContactPage() {
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ type: '', message: '' });

  // Load tickets from backend on component mount
  useEffect(() => {
    // Try to get phone from localStorage (saved during login/registration)
    const savedPhone = localStorage.getItem('buza_customer_phone');
    if (savedPhone) {
      setCustomerPhone(savedPhone);
      fetchTickets(savedPhone);
    }
  }, []);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 4000);
  };

  const fetchTickets = async (phone) => {
    try {
      setLoading(true);
      const response = await api.get(`/tickets/${phone}`);
      if (response.data.success) {
        setTickets(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
      // Fall back to localStorage if backend is unavailable
      const raw = localStorage.getItem('buza_tickets');
      if (raw) {
        try {
          setTickets(JSON.parse(raw));
        } catch (e) {
          setTickets([]);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const createTicket = async () => {
    if (!subject.trim() || !message.trim()) {
      showNotification('error', 'Please provide a subject and message');
      return;
    }

    if (!customerPhone.trim()) {
      showNotification('error', 'Please enter your phone number');
      return;
    }

    try {
      setLoading(true);
      const response = await api.post('/tickets', {
        subject: subject.trim(),
        message: message.trim(),
        customer_phone: customerPhone.trim()
      });

      if (response.data.success) {
        // Save phone number for future use
        localStorage.setItem('buza_customer_phone', customerPhone.trim());
        
        // Add new ticket to list
        setTickets([response.data.data, ...tickets]);
        
        // Clear form
        setSubject('');
        setMessage('');
        
        showNotification('success', response.data.message || 'Ticket created successfully');
      }
    } catch (error) {
      console.error('Error creating ticket:', error);
      showNotification('error', error.response?.data?.error || 'Failed to create ticket. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateTicketStatus = async (ticketId, newStatus) => {
    try {
      setLoading(true);
      const response = await api.patch(`/tickets/${ticketId}/status`, {
        status: newStatus
      });

      if (response.data.success) {
        setTickets(tickets.map(t => t.id === ticketId ? response.data.data : t));
        showNotification('success', `Ticket marked as ${newStatus}`);
      }
    } catch (error) {
      console.error('Error updating ticket:', error);
      showNotification('error', 'Failed to update ticket status');
    } finally {
      setLoading(false);
    }
  };

  const openWhatsAppForTicket = (ticket) => {
    const text = `Support request (ID: ${ticket.id}) - ${ticket.subject}\n\n${ticket.message}`;
    const url = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const sendPaymentWhatsApp = () => {
    const orderId = prompt('Enter order ID or reference (optional)');
    const amount = prompt('Enter payment amount (TZS)');
    if (!amount) {
      showNotification('error', 'Payment amount is required');
      return;
    }
    const text = `Payment notification${orderId ? ` - Order ${orderId}` : ''}: Please confirm payment of TZS ${amount}.`;
    const url = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'open':
        return 'badge badge-open';
      case 'in-progress':
        return 'badge badge-in-progress';
      case 'resolved':
        return 'badge badge-resolved';
      default:
        return 'badge';
    }
  };

  return (
    <>
      <HeaderMUI />
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Contact & Support</h2>
            <p>Reach out for support, vendor inquiries, partnerships, or payment confirmations.</p>
          </div>

          {notification.message && (
            <div className={`notification notification-${notification.type}`}>
              {notification.message}
            </div>
          )}

          <div className="contact-grid">
            <div className="contact-section">
              <h3>General Contact</h3>
              <div className="contact-info">
                <div className="info-item">
                  <strong>Email:</strong>
                  <p>{SUPPORT_EMAIL}</p>
                </div>
                <div className="info-item">
                  <strong>Phone/WhatsApp:</strong>
                  <p>+{SUPPORT_WHATSAPP_NUMBER}</p>
                </div>
                <div className="info-item">
                  <strong>Address:</strong>
                  <p>Dodoma, Tanzania</p>
                </div>
              </div>

              <div className="button-group">
                <button 
                  className="primary-btn"
                  onClick={() => window.open(`https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I need support')}`, '_blank')}
                >
                  Contact via WhatsApp
                </button>
                <button 
                  className="secondary-btn"
                  onClick={sendPaymentWhatsApp}
                >
                  Send Payment via WhatsApp
                </button>
              </div>
            </div>

            <div className="ticket-section">
              <h3>CAT — Customer Assistance Tickets</h3>
              <p>Create a support ticket and we'll respond within 24 hours.</p>

              <div className="ticket-form">
                <div className="form-group">
                  <label>Your Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g., 255789123456"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    placeholder="Brief subject of your issue"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    placeholder="Describe your issue in detail"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    disabled={loading}
                  />
                </div>

                <button
                  className="primary-btn"
                  onClick={createTicket}
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Ticket'}
                </button>
              </div>
            </div>
          </div>

          <div className="tickets-section">
            <h3>Your Support Tickets</h3>
            {!customerPhone ? (
              <div className="empty-state">
                <p>Enter your phone number above to view your support tickets.</p>
              </div>
            ) : loading && tickets.length === 0 ? (
              <div className="empty-state">
                <p>Loading your tickets...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="empty-state">
                <p>No support tickets yet.</p>
              </div>
            ) : (
              <div className="tickets-list">
                {tickets.map(ticket => (
                  <div key={ticket.id} className="ticket-card">
                    <div className="ticket-header">
                      <div className="ticket-title">
                        <strong>#{ticket.id}</strong>
                        <span>{ticket.subject}</span>
                      </div>
                      <span className={getStatusBadgeClass(ticket.status)}>
                        {ticket.status}
                      </span>
                    </div>

                    <div className="ticket-body">
                      <p>{ticket.message}</p>
                      {ticket.notes && (
                        <div className="ticket-notes">
                          <strong>Notes:</strong> {ticket.notes}
                        </div>
                      )}
                    </div>

                    <div className="ticket-footer">
                      <div className="ticket-meta">
                        <small>Created: {new Date(ticket.created_at).toLocaleString()}</small>
                        {ticket.resolved_at && (
                          <small>Resolved: {new Date(ticket.resolved_at).toLocaleString()}</small>
                        )}
                      </div>

                      <div className="ticket-actions">
                        <button
                          className="btn-secondary-small"
                          onClick={() => openWhatsAppForTicket(ticket)}
                        >
                          WhatsApp
                        </button>

                        {ticket.status !== 'resolved' && (
                          <>
                            {ticket.status === 'open' && (
                              <button
                                className="btn-secondary-small"
                                onClick={() => updateTicketStatus(ticket.id, 'in-progress')}
                                disabled={loading}
                              >
                                Mark In Progress
                              </button>
                            )}
                            <button
                              className="btn-secondary-small"
                              onClick={() => updateTicketStatus(ticket.id, 'resolved')}
                              disabled={loading}
                            >
                              Mark Resolved
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <FooterMUI />
    </>
  );
}

export default ContactPage;

