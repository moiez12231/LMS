// src/controllers/adminController.js
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Assignment = require('../models/Assignment');
const { notifyCourseApproval } = require('../services/notificationService');
// @desc    Get platform statistics
// @route   GET /api/admin/stats
const getStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalInstructors = await User.countDocuments({ role: 'instructor' });
        const totalCourses = await Course.countDocuments();
        const totalEnrollments = await Enrollment.countDocuments();
        const pendingCourses = await Course.countDocuments({ status: 'pending' });

        res.json({
            success: true,
            stats: {
                totalStudents,
                totalInstructors,
                totalCourses,
                totalEnrollments,
                pendingCourses
            }
        });
    } catch (error) {
        console.log('Get stats error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json({ success: true, count: users.length, users });
    } catch (error) {
        console.log('Get users error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.json({ success: true, message: 'User role updated', user });
    } catch (error) {
        console.log('Update role error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        console.log('Delete user error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all courses (admin view)
// @route   GET /api/admin/courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().populate('instructor', 'name email');
        res.json({ success: true, count: courses.length, courses });
    } catch (error) {
        console.log('Get courses error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get pending courses
// @route   GET /api/admin/courses/pending
const getPendingCourses = async (req, res) => {
    try {
        const courses = await Course.find({ status: 'pending' }).populate('instructor', 'name email');
        res.json({ success: true, count: courses.length, courses });
    } catch (error) {
        console.log('Get pending courses error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Approve course
// @route   PUT /api/admin/courses/:id/approve
const approveCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            { status: 'approved' },
            { new: true }
        );

        notifyCourseApproval(
    course.instructor,
    course.title,
    'rejected'
);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.json({ success: true, message: 'Course approved', course });
    } catch (error) {
        console.log('Approve course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Reject course
// @route   PUT /api/admin/courses/:id/reject
const rejectCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            { status: 'rejected' },
            { new: true }
        );
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }
        res.json({ success: true, message: 'Course rejected', course });
    } catch (error) {
        console.log('Reject course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getStats,
    getAllUsers,
    updateUserRole,
    deleteUser,
    getAllCourses,
    getPendingCourses,
    approveCourse,
    rejectCourse
};