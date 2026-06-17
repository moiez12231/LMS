// src/routes/uploadRoutes.js
const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { uploadSingle } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Protected upload routes
router.use(protect);

// Upload assignment
router.post('/assignment', uploadSingle('assignment'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    res.json({
        success: true,
        message: 'File uploaded successfully',
        fileUrl: `/uploads/assignments/${req.file.filename}`
    });
});

// Upload thumbnail
router.post('/thumbnail', uploadSingle('thumbnail'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    res.json({
        success: true,
        message: 'Thumbnail uploaded successfully',
        fileUrl: `/uploads/thumbnails/${req.file.filename}`
    });
});

// Upload avatar
router.post('/avatar', uploadSingle('avatar'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    res.json({
        success: true,
        message: 'Avatar uploaded successfully',
        fileUrl: `/uploads/avatars/${req.file.filename}`
    });
});

module.exports = router;