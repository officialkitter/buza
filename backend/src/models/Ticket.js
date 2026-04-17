const { run, get, all } = require('../db');

class Ticket {
  static async create(data) {
    const { subject, message, customer_phone } = data;
    const result = await run(
      'INSERT INTO support_tickets (subject, message, customer_phone, status) VALUES (?, ?, ?, ?)',
      [subject, message, customer_phone, 'open']
    );
    return this.findById(result.lastInsertRowid);
  }

  static async findById(id) {
    return await get('SELECT * FROM support_tickets WHERE id = ?', [id]);
  }

  static async findByPhone(customer_phone) {
    return await all(
      'SELECT * FROM support_tickets WHERE customer_phone = ? ORDER BY created_at DESC',
      [customer_phone]
    );
  }

  static async findAll() {
    return await all(
      'SELECT * FROM support_tickets ORDER BY created_at DESC'
    );
  }

  static async updateStatus(id, status, notes = null) {
    const resolvedAt = status === 'resolved' ? new Date().toISOString() : null;
    const updateQuery = notes 
      ? 'UPDATE support_tickets SET status = ?, notes = ?, resolved_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
      : 'UPDATE support_tickets SET status = ?, resolved_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?';
    
    const params = notes 
      ? [status, notes, resolvedAt, id]
      : [status, resolvedAt, id];
    
    await run(updateQuery, params);
    return await this.findById(id);
  }
}

module.exports = Ticket;
