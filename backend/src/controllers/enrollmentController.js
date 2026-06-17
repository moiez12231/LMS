//we create these  enrollCourse,
    // getMyCourses,
    // getCourseProgress,
    // updateProgress controllers here

    // src/controllers/enrollmentController.js
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { notifyEnrollment } = require('../services/notificationService');

// @desc    Enroll in a course
// @route   POST /api/courses/:id/enroll
// @access  Student only
const enrollCourse = async (req, res) => {
    try {
        const courseId = req.params.id;
        const studentId = req.user.id;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Check if course is approved
        if (course.status !== 'approved') {
            return res.status(400).json({ success: false, message: 'Course not available for enrollment' });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
        if (existingEnrollment) {
            return res.status(400).json({ success: false, message: 'Already enrolled in this course' });
        }

        // Create enrollment
        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId
        });

        // Add student to course's enrolledStudents array
        course.enrolledStudents.push(studentId);
        await course.save();

        await notifyEnrollment(
    course.instructor,
    req.user.name || 'A student',
    course.title
);
        res.status(201).json({
            success: true,
            message: 'Successfully enrolled in course',
            enrollment
        });
    } catch (error) {
        console.log('Enroll error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get my enrolled courses
// @route   GET /api/users/my-courses
// @access  Student only
const getMyCourses = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user.id })
            .populate('course', 'title description thumbnail instructor price level')
            .populate('course.instructor', 'name');

        const courses = enrollments.map(e => ({
            ...e.course._doc,
            progress: e.progress,
            enrolledAt: e.enrolledAt,
            enrollmentId: e._id
        }));

        res.json({ success: true, count: courses.length, courses });
    } catch (error) {
        console.log('Get my courses error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get progress for a specific course
// @route   GET /api/courses/:id/progress
// @access  Student only
const getCourseProgress = async (req, res) => {
    try {
        const courseId = req.params.id;
        const studentId = req.user.id;

        const enrollment = await Enrollment.findOne({ student: studentId, course: courseId });
        if (!enrollment) {
            return res.status(404).json({ success: false, message: 'Not enrolled in this course' });
        }

        res.json({
            success: true,
            progress: enrollment.progress,
            completedLectures: enrollment.completedLectures,
            enrolledAt: enrollment.enrolledAt
        });
    } catch (error) {
        console.log('Get progress error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update lecture completion
// @route   PUT /api/courses/:id/progress
// @access  Student only
const updateProgress = async (req, res) => {
    try {
        const courseId = req.params.id;
        const studentId = req.user.id;
        const { lectureId, completed } = req.body;

        const enrollment = await Enrollment.findOne({ student: studentId, course: courseId });
        if (!enrollment) {
            return res.status(404).json({ success: false, message: 'Not enrolled in this course' });
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        // Update completed lectures
        if (completed) {
            if (!enrollment.completedLectures.includes(lectureId)) {
                enrollment.completedLectures.push(lectureId);
            }
        } else {
            enrollment.completedLectures = enrollment.completedLectures.filter(
                id => id.toString() !== lectureId
            );
        }

        // Calculate progress percentage
        const totalLectures = course.lectures.length;
        const completedCount = enrollment.completedLectures.length;
        enrollment.progress = totalLectures > 0 ? Math.round((completedCount / totalLectures) * 100) : 0;

        // Mark course as completed if progress is 100%
        if (enrollment.progress === 100 && !enrollment.completedAt) {
            enrollment.completedAt = new Date();
        }

        await enrollment.save();

        res.json({
            success: true,
            message: 'Progress updated',
            progress: enrollment.progress,
            completedLectures: enrollment.completedLectures
        });
    } catch (error) {
        console.log('Update progress error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    enrollCourse,
    getMyCourses,
    getCourseProgress,
    updateProgress
};