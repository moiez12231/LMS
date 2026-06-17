// src/routes/enrollmentRoutes.js
const express = require('express');
const {
    enrollCourse,
    getMyCourses,
    getCourseProgress,
    updateProgress
} = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Student only routes
router.get('/my-courses', authorize('student'), getMyCourses);
router.post('/courses/:id/enroll', authorize('student'), enrollCourse);
router.get('/courses/:id/progress', authorize('student'), getCourseProgress);
router.put('/courses/:id/progress', authorize('student'), updateProgress);

module.exports = router;