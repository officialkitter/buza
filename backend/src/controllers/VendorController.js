const Vendor = require('../models/Vendor');

class VendorController {
  static async getAllVendors(req, res) {
    try {
      const vendors = await Vendor.findAll();
      res.json({ success: true, data: vendors });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getVendor(req, res) {
    try {
      const { id } = req.params;
      const vendor = await Vendor.findById(id);
      if (!vendor) {
        return res.status(404).json({ success: false, error: 'Vendor not found' });
      }
      res.json({ success: true, data: vendor });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createVendor(req, res) {
    try {
      const vendor = await Vendor.create(req.body);
      res.status(201).json({ success: true, data: vendor });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateVendor(req, res) {
    try {
      const { id } = req.params;
      const vendor = await Vendor.update(id, req.body);
      res.json({ success: true, data: vendor });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteVendor(req, res) {
    try {
      const { id } = req.params;
      const vendor = await Vendor.delete(id);
      res.json({ success: true, data: vendor });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = VendorController;
