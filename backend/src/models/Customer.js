const { run, get } = require('../db');

class Customer {
  static async findOrCreate(phone_number) {
    // Check if customer exists
    let customer = await get('SELECT * FROM customers WHERE phone_number = ?', [phone_number]);
    
    if (customer) {
      return customer;
    }

    // Create new customer
    const result = await run(
      'INSERT INTO customers (phone_number) VALUES (?)',
      [phone_number]
    );
    return { id: result.lastInsertRowid, phone_number };
  }

  static async findById(id) {
    return await get('SELECT * FROM customers WHERE id = ?', [id]);
  }

  static async findByPhone(phone_number) {
    return await get('SELECT * FROM customers WHERE phone_number = ?', [phone_number]);
  }

  static async update(id, data) {
    const { first_name, last_name, location } = data;
    await run(
      'UPDATE customers SET first_name = ?, last_name = ?, location = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [first_name, last_name, location, id]
    );
    return await this.findById(id);
  }
}

module.exports = Customer;
