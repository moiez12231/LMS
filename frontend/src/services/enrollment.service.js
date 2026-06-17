// services/enrollment.service.js
import api from './api';

export const enrollmentService = {
    enroll: (courseId) => api.post(`/courses/${courseId}/enroll`),
    getMyCourses: () => api.get('/my-courses'),
    getProgress: (courseId) => api.get(`/courses/${courseId}/progress`),
    updateProgress: (courseId, data) => api.put(`/courses/${courseId}/progress`, data)
};