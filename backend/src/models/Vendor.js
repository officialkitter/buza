const { run, get, all } = require('../db');

class Vendor {
  static async create(data) {
    const { name, phone, email, location, vendor_type } = data;
    const result = await run(
      'INSERT INTO vendors (name, phone, email, location, vendor_type) VALUES (?, ?, ?, ?, ?)',
      [name, phone, email, location, vendor_type]
    );
    return { id: result.lastInsertRowid, ...data };
  }

  static async findById(id) {
    return await get('SELECT * FROM vendors WHERE id = ?', [id]);
  }

  static async findAll() {
    return await all('SELECT * FROM vendors WHERE status = ? ORDER BY created_at DESC', ['active']);
  }

  static async update(id, data) {
    const { name, email, location, status } = data;
    await run(
      'UPDATE vendors SET name = ?, email = ?, location = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, email, location, status, id]
    );
    return await this.findById(id);
  }

  static async delete(id) {
    await run('UPDATE vendors SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', ['inactive', id]);
    return await this.findById(id);
  }
}

module.exports = Vendor;
