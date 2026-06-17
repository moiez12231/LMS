// services/assignment.service.js
import api from './api';

export const assignmentService = {
    create: (data) => api.post('/assignments', data),
    getByCourse: (courseId) => api.get(`/assignments/course/${courseId}`),
    submit: (id, data) => api.post(`/assignments/${id}/submit`, data),
    getMySubmissions: () => api.get('/assignments/my-submissions')
};