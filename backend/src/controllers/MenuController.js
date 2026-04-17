const MenuItem = require('../models/MenuItem');

class MenuController {
  static async getAllMenuItems(req, res) {
    try {
      const items = await MenuItem.findAll();
      res.json({ success: true, data: items });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getMenuItem(req, res) {
    try {
      const { id } = req.params;
      const item = await MenuItem.findById(id);
      if (!item) {
        return res.status(404).json({ success: false, error: 'Menu item not found' });
      }
      res.json({ success: true, data: item });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getMenuByVendor(req, res) {
    try {
      const { vendorId } = req.params;
      const items = await MenuItem.findByVendor(vendorId);
      res.json({ success: true, data: items });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createMenuItem(req, res) {
    try {
      const item = await MenuItem.create(req.body);
      res.status(201).json({ success: true, data: item });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateMenuItem(req, res) {
    try {
      const { id } = req.params;
      const item = await MenuItem.update(id, req.body);
      res.json({ success: true, data: item });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteMenuItem(req, res) {
    try {
      const { id } = req.params;
      const item = await MenuItem.delete(id);
      res.json({ success: true, data: item });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = MenuController;
