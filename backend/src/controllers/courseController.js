//here we make   : createCourse,
    // getCourses,
    // getCourseById,
    // updateCourse,
    // deleteCourse,
    // addLecture

    // src/controllers/courseController.js
const Course = require('../models/Course');

// @desc    Create a new course
// @route   POST /api/courses
// @access  Instructor, Admin
const createCourse = async (req, res) => {
    try {
        const { title, description, category, level, price } = req.body;

        const course = await Course.create({
            title,
            description,
            category,
            level,
            price: price || 0,
            instructor: req.user.id,  // From auth middleware
            status: 'pending'
        });

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            course
        });
    } catch (error) {
        console.log('Create course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all courses (filtered by role)
// @route   GET /api/courses
// @access  Public (but filtered)
const getCourses = async (req, res) => {
    try {
        let query = {};

        // If user is student, show only approved courses
        if (req.user.role === 'student') {
            query.status = 'approved';
        }
        // If user is instructor, show only their own courses
        else if (req.user.role === 'instructor') {
            query.instructor = req.user.id;
        }
        // Admin sees all courses

        const courses = await Course.find(query).populate('instructor', 'name email');

        res.json({
            success: true,
            count: courses.length,
            courses
        });
    } catch (error) {
        console.log('Get courses error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single course by ID
// @route   GET /api/courses/:id
// @access  Public (with restrictions)
const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id)
            .populate('instructor', 'name email');

        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Students can only see approved courses
        if (req.user.role === 'student' && course.status !== 'approved') {
            return res.status(403).json({ success: false, message: 'Course not available' });
        }

        res.json({ success: true, course });
    } catch (error) {
        console.log('Get course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Instructor (own course), Admin
const updateCourse = async (req, res) => {
    try {
        let course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Check if user is owner or admin
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const { title, description, category, level, price, status } = req.body;

        course = await Course.findByIdAndUpdate(
            req.params.id,
            { title, description, category, level, price, status },
            { new: true, runValidators: true }
        );

        res.json({ success: true, message: 'Course updated successfully', course });
    } catch (error) {
        console.log('Update course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Instructor (own course), Admin
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Check if user is owner or admin
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await course.deleteOne();

        res.json({ success: true, message: 'Course deleted successfully' });
    } catch (error) {
        console.log('Delete course error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Add lecture to course
// @route   POST /api/courses/:id/lectures
// @access  Instructor (own course)
const addLecture = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Check if user is owner
        if (course.instructor.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const { title, videoUrl, duration } = req.body;

        course.lectures.push({
            title,
            videoUrl,
            duration,
            order: course.lectures.length
        });

        await course.save();

        res.status(201).json({
            success: true,
            message: 'Lecture added successfully',
            lecture: course.lectures[course.lectures.length - 1]
        });
    } catch (error) {
        console.log('Add lecture error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    addLecture
};