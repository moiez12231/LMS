// src/pages/admin/Courses.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminCourses = () => {
  const [isDark, setIsDark] = useState(false);
  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    // Load all courses
    const instructorCourses = JSON.parse(localStorage.getItem('instructorCourses') || '[]');
    const defaultCourses = [
      { id: 1, title: 'React Mastery 2024', instructor: 'Sarah Johnson', students: 45, status: 'approved', price: 49, createdAt: '2024-01-15' },
      { id: 2, title: 'Node.js Advanced', instructor: 'Michael Chen', students: 32, status: 'approved', price: 59, createdAt: '2024-02-10' },
      { id: 3, title: 'Full Stack Development', instructor: 'David Wilson', students: 28, status: 'draft', price: 79, createdAt: '2024-03-20' },
    ];
    
    const allCourses = [...defaultCourses, ...instructorCourses];
    setCourses(allCourses);
  }, []);

  const filteredCourses = courses.filter(course => {
    if (filter === 'all') return true;
    return course.status === filter;
  });

  const handleDeleteCourse = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(course => course.id !== courseId));
      alert('Course deleted successfully');
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      approved: { bg: '#48bb7820', color: '#48bb78', label: 'Approved' },
      pending: { bg: '#ed893620', color: '#ed8936', label: 'Pending' },
      draft: { bg: '#a0aec020', color: '#a0aec0', label: 'Draft' },
      rejected: { bg: '#e53e3e20', color: '#e53e3e', label: 'Rejected' }
    };
    return badges[status] || badges.draft;
  };

  return (
    <AdminLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Course Management
        </h1>
        <p style={{ color: '#718096' }}>Manage all courses on the platform</p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['all', 'approved', 'pending', 'draft'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: '8px 20px',
              background: filter === status ? '#667eea' : (isDark ? '#0f3460' : '#e2e8f0'),
              color: filter === status ? 'white' : (isDark ? '#cbd5e0' : '#4a5568'),
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Courses List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredCourses.map(course => {
          const statusBadge = getStatusBadge(course.status);
          return (
            <div key={course.id} style={{
              background: isDark ? '#16213e' : 'white',
              borderRadius: '12px',
              padding: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <div style={{ flex: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                  <span style={{ fontSize: '20px' }}>📚</span>
                  <h3 style={{ fontWeight: '600', color: isDark ? 'white' : '#1a202c' }}>{course.title}</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#718096', marginBottom: '5px' }}>Instructor: {course.instructor}</p>
                <div style={{ display: 'flex', gap: '15px', fontSize: '12px', color: '#a0aec0' }}>
                  <span>👥 {course.students || 0} students</span>
                  <span>💰 ${course.price || 0}</span>
                  <span>📅 {course.createdAt}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{
                  padding: '4px 12px',
                  background: statusBadge.bg,
                  color: statusBadge.color,
                  borderRadius: '20px',
                  fontSize: '12px'
                }}>
                  {statusBadge.label}
                </span>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  style={{
                    padding: '8px 16px',
                    background: '#e53e3e',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#718096' }}>No courses found</p>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminCourses;