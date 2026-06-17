// src/services/notificationService.js
const { getIO } = require('../socket');

const sendNotification = (userId, notification) => {
    try {
        const io = getIO();
        io.to(`user_${userId}`).emit('notification', notification);
        console.log(`Notification sent to user ${userId}`);
    } catch (error) {
        console.log('Notification error:', error.message);
    }
};

const notifyEnrollment = (instructorId, studentName, courseTitle) => {
    sendNotification(instructorId, {
        type: 'enrollment',
        title: 'New Enrollment!',
        message: `${studentName} enrolled in ${courseTitle}`,
        timestamp: new Date()
    });
};

const notifyGrade = (studentId, assignmentTitle, grade) => {
    sendNotification(studentId, {
        type: 'grade',
        title: 'Assignment Graded',
        message: `Your assignment "${assignmentTitle}" received ${grade}%`,
        timestamp: new Date()
    });
};

const notifyCourseApproval = (instructorId, courseTitle, status) => {
    sendNotification(instructorId, {
        type: 'course_approval',
        title: `Course ${status}`,
        message: `Your course "${courseTitle}" has been ${status}`,
        timestamp: new Date()
    });
};

module.exports = {
    sendNotification,
    notifyEnrollment,
    notifyGrade,
    notifyCourseApproval
};