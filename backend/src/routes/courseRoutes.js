



// src/routes/courseRoutes.js
const express = require('express');
const {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    addLecture
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Routes
router.route('/')
    .get(getCourses)                           // Get all courses
    .post(authorize('instructor', 'admin'), createCourse);  // Create course

router.route('/:id')
    .get(getCourseById)                        // Get single course
    .put(authorize('instructor', 'admin'), updateCourse)    // Update course
    .delete(authorize('instructor', 'admin'), deleteCourse); // Delete course

router.post('/:id/lectures', authorize('instructor', 'admin'), addLecture);

module.exports = router;