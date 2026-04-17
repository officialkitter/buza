const express = require('express');
const OrderController = require('../controllers/OrderController');

const router = express.Router();

router.get('/orders', OrderController.getAllOrders);
router.get('/orders/:id', OrderController.getOrder);
router.put('/orders/:id/status', OrderController.updateOrderStatus);
router.put('/orders/:id/payment', OrderController.updatePaymentStatus);
router.get('/orders/summary/daily', OrderController.getDailySummary);

module.exports = router;
