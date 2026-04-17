const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const PromotionController = require('../controllers/PromotionController');

// Public routes
router.post('/verify', PromotionController.verifyPromoCode);

// Admin routes (should be protected with admin middleware in production)
router.post('/', PromotionController.createPromotion);
router.get('/', PromotionController.getAllPromotions);
router.get('/:id', PromotionController.getPromotion);
router.put('/:id', PromotionController.updatePromotion);
router.delete('/:id', PromotionController.deletePromotion);
router.post('/assign/user', PromotionController.assignPromotionToUser);

module.exports = router;
