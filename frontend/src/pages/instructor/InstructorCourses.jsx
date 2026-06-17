// src/pages/instructor/InstructorCourses.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InstructorLayout from '../../components/layouts/InstructorLayout';

const InstructorCourses = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    // Load courses from localStorage
    const savedCourses = JSON.parse(localStorage.getItem('instructorCourses') || '[]');
    const defaultCourses = [
      { id: 1, title: 'React Mastery 2024', students: 45, rating: 4.8, status: 'Published', createdAt: '2024-01-15' },
      { id: 2, title: 'Node.js Advanced', students: 32, rating: 4.7, status: 'Published', createdAt: '2024-02-10' },
      { id: 3, title: 'Full Stack Development', students: 28, rating: 4.9, status: 'Draft', createdAt: '2024-03-20' }
    ];
    
    if (savedCourses.length === 0) {
      setCourses(defaultCourses);
      localStorage.setItem('instructorCourses', JSON.stringify(defaultCourses));
    } else {
      setCourses(savedCourses);
    }
  }, []);

  const getStatusBadge = (status) => {
    if (status === 'Published') {
      return { text: 'Published', color: '#48bb78', bg: '#48bb7820' };
    } else if (status === 'pending') {
      return { text: 'Pending Approval', color: '#ed8936', bg: '#ed893620' };
    }
    return { text: 'Draft', color: '#a0aec0', bg: '#a0aec020' };
  };

  return (
    <InstructorLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          My Courses
        </h1>
        <p style={{ color: '#718096' }}>Manage and track your courses</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '24px'
      }}>
        {courses.map(course => (
          <div key={course.id} style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              height: '120px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px'
            }}>
              🎓
            </div>
            <div style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: isDark ? 'white' : '#1a202c' }}>
                {course.title}
              </h3>
              <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '13px', color: '#718096' }}>
                <span>👥 {course.students || 0} students</span>
                <span>⭐ {course.rating || 0}</span>
                <span style={{
                  background: getStatusBadge(course.status).bg,
                  color: getStatusBadge(course.status).color,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '11px'
                }}>
                  {getStatusBadge(course.status).text}
                </span>
              </div>
              <button
                onClick={() => navigate(`/instructor/courses/${course.id}/edit`)}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Manage Course
              </button>
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px',
          background: isDark ? '#16213e' : 'white',
          borderRadius: '16px'
        }}>
          <p style={{ fontSize: '18px', color: '#718096' }}>No courses yet.</p>
          <button
            onClick={() => navigate('/instructor/courses/create')}
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Create Your First Course
          </button>
        </div>
      )}
    </InstructorLayout>
  );
};

export default InstructorCourses;