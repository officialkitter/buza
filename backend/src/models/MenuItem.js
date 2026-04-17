const { run, get, all } = require('../db');

class MenuItem {
  static async create(data) {
    const { vendor_id, name, description, price, category, image_url } = data;
    const result = await run(
      'INSERT INTO menu_items (vendor_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [vendor_id, name, description, price, category, image_url]
    );
    return { id: result.lastInsertRowid, ...data };
  }

  static async findById(id) {
    return await get('SELECT * FROM menu_items WHERE id = ?', [id]);
  }

  static async findByVendor(vendor_id) {
    return await all('SELECT * FROM menu_items WHERE vendor_id = ? AND available = 1 ORDER BY category, name', [vendor_id]);
  }

  static async findAll() {
    return await all('SELECT * FROM menu_items WHERE available = 1 ORDER BY category, name');
  }

  static async update(id, data) {
    const { name, description, price, category, available } = data;
    await run(
      'UPDATE menu_items SET name = ?, description = ?, price = ?, category = ?, available = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, description, price, category, available ? 1 : 0, id]
    );
    return await this.findById(id);
  }

  static async delete(id) {
    await run('UPDATE menu_items SET available = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [id]);
    return await this.findById(id);
  }
}

module.exports = MenuItem;
