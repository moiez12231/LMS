// src/routes/assignmentRoutes.js
const express = require('express');
const {
    createAssignment,
    getCourseAssignments,
    getAssignmentById,
    submitAssignment,
    gradeAssignment,
    getMySubmissions
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Student routes
router.get('/my-submissions', authorize('student'), getMySubmissions);
router.post('/:id/submit', authorize('student'), submitAssignment);

// Instructor/Admin routes
router.post('/', authorize('instructor', 'admin'), createAssignment);
router.put('/:id/grade/:submissionId', authorize('instructor', 'admin'), gradeAssignment);

// Common routes
router.get('/course/:courseId', getCourseAssignments);
router.get('/:id', getAssignmentById);

module.exports = router;