const express = require('express');
const MenuController = require('../controllers/MenuController');

const router = express.Router();

router.get('/menu', MenuController.getAllMenuItems);
router.get('/menu/:id', MenuController.getMenuItem);
router.get('/menu/vendor/:vendorId', MenuController.getMenuByVendor);
router.post('/menu', MenuController.createMenuItem);
router.put('/menu/:id', MenuController.updateMenuItem);
router.delete('/menu/:id', MenuController.deleteMenuItem);

module.exports = router;
