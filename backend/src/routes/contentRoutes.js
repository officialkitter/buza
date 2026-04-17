const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ContentController = require('../controllers/ContentController');

// Configure multer for file uploads
const uploadDir = path.join(__dirname, '../../uploads');

// Create uploads directory if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'video/mp4', 'video/mpeg', 'video/quicktime', 'video/webm'
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and videos are allowed.'));
    }
  }
});

// Hero Content Routes
router.get('/hero', ContentController.getHeroContent);
router.put('/hero', ContentController.updateHeroContent);

// Page Sections Routes
router.get('/sections/:pageName', ContentController.getPageSections);
router.get('/sections/:pageName/:sectionKey', ContentController.getPageSection);
router.put('/sections/:pageName/:sectionKey', ContentController.updatePageSection);

// Media Routes
router.post('/media/upload', upload.single('file'), ContentController.uploadMedia);
router.get('/media', ContentController.getAllMedia);
router.delete('/media/:id', ContentController.deleteMedia);

// Website Settings Routes
router.get('/settings', ContentController.getWebsiteSettings);
router.put('/settings', ContentController.updateWebsiteSetting);

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, message: 'File too large. Max 50MB allowed.' });
    }
  }
  if (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
  next();
});

module.exports = router;
