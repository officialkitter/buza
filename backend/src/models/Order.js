const { run, get, all } = require('../db');

class Order {
  static async create(data) {
    const { order_number, customer_id, vendor_id, total_amount, delivery_time = '10:00', packaging_type = 'disposable', packaging_charge = 0 } = data;
    const result = await run(
      'INSERT INTO orders (order_number, customer_id, vendor_id, total_amount, delivery_time, packaging_type, packaging_charge, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [order_number, customer_id, vendor_id, total_amount, delivery_time, packaging_type, packaging_charge, 'pending']
    );
    return { id: result.lastInsertRowid, ...data, status: 'pending' };
  }

  static async findById(id) {
    return await get('SELECT * FROM orders WHERE id = ?', [id]);
  }

  static async findByOrderNumber(order_number) {
    return await get('SELECT * FROM orders WHERE order_number = ?', [order_number]);
  }

  static async findByCustomer(customer_id) {
    return await all('SELECT * FROM orders WHERE customer_id = ? ORDER BY created_at DESC', [customer_id]);
  }

  static async findAll() {
    return await all('SELECT * FROM orders ORDER BY created_at DESC');
  }

  static async updateStatus(id, status) {
    await run(
      'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, id]
    );
    return await this.findById(id);
  }

  static async updatePaymentStatus(id, payment_status, transaction_reference = null) {
    await run(
      'UPDATE orders SET payment_status = ?, transaction_reference = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [payment_status, transaction_reference, id]
    );
    return await this.findById(id);
  }

  static async getByDateRange(startDate, endDate) {
    return await all(
      'SELECT * FROM orders WHERE created_at >= ? AND created_at <= ? ORDER BY created_at DESC',
      [startDate, endDate]
    );
  }
}

module.exports = Order;
