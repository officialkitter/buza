const { run, all } = require('../db');

class OrderItem {
  static async create(order_id, items) {
    try {
      for (const item of items) {
        await run(
          'INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?)',
          [order_id, item.menu_item_id, item.quantity, item.unit_price, item.subtotal]
        );
      }
      return true;
    } catch (error) {
      throw error;
    }
  }

  static async findByOrder(order_id) {
    return await all('SELECT * FROM order_items WHERE order_id = ?', [order_id]);
  }
}

module.exports = OrderItem;
