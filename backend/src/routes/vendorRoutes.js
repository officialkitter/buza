const express = require('express');
const VendorController = require('../controllers/VendorController');

const router = express.Router();

router.get('/vendors', VendorController.getAllVendors);
router.get('/vendors/:id', VendorController.getVendor);
router.post('/vendors', VendorController.createVendor);
router.put('/vendors/:id', VendorController.updateVendor);
router.delete('/vendors/:id', VendorController.deleteVendor);

module.exports = router;
