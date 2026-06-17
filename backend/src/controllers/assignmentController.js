// src/controllers/assignmentController.js
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const { notifyGrade } = require('../services/notificationService');

// @desc    Create assignment (instructor only)
// @route   POST /api/assignments
const createAssignment = async (req, res) => {
    try {
        const { title, description, courseId, dueDate, totalMarks } = req.body;

        // Check if course exists and user is instructor of that course
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: 'Course not found' });
        }

        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const assignment = await Assignment.create({
            title,
            description,
            course: courseId,
            instructor: req.user.id,
            dueDate,
            totalMarks
        });

        res.status(201).json({
            success: true,
            message: 'Assignment created successfully',
            assignment
        });
    } catch (error) {
        console.log('Create assignment error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get assignments for a course
// @route   GET /api/assignments/course/:courseId
const getCourseAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ 
            course: req.params.courseId,
            isActive: true 
        }).populate('instructor', 'name');

        res.json({ success: true, count: assignments.length, assignments });
    } catch (error) {
        console.log('Get assignments error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single assignment
// @route   GET /api/assignments/:id
const getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id)
            .populate('course', 'title')
            .populate('instructor', 'name')
            .populate('submissions.student', 'name email');

        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        res.json({ success: true, assignment });
    } catch (error) {
        console.log('Get assignment error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Submit assignment (student only)
// @route   POST /api/assignments/:id/submit
// Change submitAssignment function to handle file upload
const submitAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        // Check if already submitted
        const existingSubmission = assignment.submissions.find(
            s => s.student.toString() === req.user.id
        );

        if (existingSubmission) {
            return res.status(400).json({ success: false, message: 'Already submitted' });
        }

        // Get file URL if uploaded
        let submissionUrl = req.body.submissionUrl;
        if (req.file) {
            submissionUrl = `/uploads/assignments/${req.file.filename}`;
        }

        assignment.submissions.push({
            student: req.user.id,
            submissionUrl,
            submittedAt: new Date()
        });

        await assignment.save();

        res.json({
            success: true,
            message: 'Assignment submitted successfully',
            submissionUrl
        });
    } catch (error) {
        console.log('Submit assignment error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Grade assignment (instructor only)
// @route   PUT /api/assignments/:id/grade/:submissionId
const gradeAssignment = async (req, res) => {
    try {
        const { grade, feedback } = req.body;
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        const submission = assignment.submissions.id(req.params.submissionId);
        if (!submission) {
            return res.status(404).json({ success: false, message: 'Submission not found' });
        }

        submission.grade = grade;
        submission.feedback = feedback;
        submission.gradedBy = req.user.id;
        submission.gradedAt = new Date();

        await assignment.save();

        notifyGrade(
    submission.student,
    assignment.title,
    grade
);

        res.json({
            success: true,
            message: 'Assignment graded successfully',
            submission
        });
    } catch (error) {
        console.log('Grade assignment error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get my submissions (student)
// @route   GET /api/assignments/my-submissions
const getMySubmissions = async (req, res) => {
    try {
        const assignments = await Assignment.find({
            'submissions.student': req.user.id
        }).populate('course', 'title');

        const mySubmissions = [];

        assignments.forEach(assignment => {
            const submission = assignment.submissions.find(
                s => s.student.toString() === req.user.id
            );
            if (submission) {
                mySubmissions.push({
                    assignmentId: assignment._id,
                    title: assignment.title,
                    course: assignment.course,
                    dueDate: assignment.dueDate,
                    totalMarks: assignment.totalMarks,
                    submission: submission
                });
            }
        });

        res.json({ success: true, count: mySubmissions.length, submissions: mySubmissions });
    } catch (error) {
        console.log('Get my submissions error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createAssignment,
    getCourseAssignments,
    getAssignmentById,
    submitAssignment,
    gradeAssignment,
    getMySubmissions
};