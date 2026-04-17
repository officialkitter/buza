const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');

class OrderController {
  static async getAllOrders(req, res) {
    try {
      const orders = await Order.findAll();
      res.json({ success: true, data: orders });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getOrder(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);
      if (!order) {
        return res.status(404).json({ success: false, error: 'Order not found' });
      }

      // Fetch order items
      const order_items = await OrderItem.findByOrder(id);
      const orderData = {
        ...order,
        order_items: order_items || []
      };

      res.json({ success: true, data: orderData });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const order = await Order.updateStatus(id, status);
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updatePaymentStatus(req, res) {
    try {
      const { id } = req.params;
      const { payment_status, transaction_reference } = req.body;
      const order = await Order.updatePaymentStatus(id, payment_status, transaction_reference);
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getDailySummary(req, res) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const orders = await Order.getByDateRange(today.toISOString(), tomorrow.toISOString());
      const totalOrders = orders.length;
      const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.total_amount), 0);
      const paidOrders = orders.filter(o => o.payment_status === 'paid').length;

      res.json({ 
        success: true, 
        data: { totalOrders, totalRevenue, paidOrders, orders } 
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = OrderController;
