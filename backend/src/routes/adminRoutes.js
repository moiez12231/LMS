// src/routes/adminRoutes.js
const express = require('express');
const {
    getStats,
    getAllUsers,
    updateUserRole,
    deleteUser,
    getAllCourses,
    getPendingCourses,
    approveCourse,
    rejectCourse
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes require authentication AND admin role
router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);
router.get('/courses', getAllCourses);
router.get('/courses/pending', getPendingCourses);
router.put('/courses/:id/approve', approveCourse);
router.put('/courses/:id/reject', rejectCourse);

module.exports = router;