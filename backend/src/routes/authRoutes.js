const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const AuthController = require('../controllers/AuthController');

// Public routes
router.post('/register', AuthController.registerUser);
router.post('/login', AuthController.loginUser);

// Admin routes
router.post('/admin/register', AuthController.adminRegister);
router.post('/admin/login', AuthController.adminLogin);

// Protected routes (require authentication)
router.get('/profile', verifyToken, AuthController.getUserProfile);
router.put('/profile', verifyToken, AuthController.updateUserProfile);

// Admin user management
router.get('/users', verifyToken, AuthController.getAllUsers);
router.put('/users/:id/role', verifyToken, AuthController.changeUserRole);
router.get('/role-changes', verifyToken, AuthController.getRoleChanges);
router.get('/role-changes/export', verifyToken, AuthController.exportRoleChangesCsv);

// Get promotions (can be called by both authenticated and non-authenticated users)
router.get('/promotions', AuthController.getUserPromotions);

module.exports = router;
