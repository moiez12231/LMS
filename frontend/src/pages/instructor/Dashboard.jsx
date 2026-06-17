// src/pages/instructor/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InstructorLayout from '../../components/layouts/InstructorLayout';

const InstructorDashboard = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState({ name: '' });

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const stats = [
    { label: 'Total Courses', value: '3', icon: '📚', color: '#667eea' },
    { label: 'Total Students', value: '156', icon: '👥', color: '#48bb78' },
    { label: 'Pending Assignments', value: '8', icon: '📝', color: '#ed8936' },
    { label: 'Avg Rating', value: '4.8', icon: '⭐', color: '#9f7aea' }
  ];

  const recentCourses = [
    { id: 1, title: 'React Mastery 2024', students: 45, rating: 4.8, status: 'Published' },
    { id: 2, title: 'Node.js Advanced', students: 32, rating: 4.7, status: 'Published' },
    { id: 3, title: 'Full Stack Development', students: 28, rating: 4.9, status: 'Draft' }
  ];

  return (
    <InstructorLayout>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '30px',
        color: 'white',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>
          Welcome back, Instructor {user.name}! 👨‍🏫
        </h1>
        <p style={{ opacity: 0.9 }}>Manage your courses and inspire students.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {stats.map((stat, index) => (
          <div key={index} style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <div>
              <p style={{ color: '#718096', fontSize: '14px' }}>{stat.label}</p>
              <p style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '5px', color: isDark ? 'white' : '#1a202c' }}>
                {stat.value}
              </p>
            </div>
            <div style={{ fontSize: '48px' }}>{stat.icon}</div>
          </div>
        ))}
      </div>

      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', color: isDark ? 'white' : '#1a202c' }}>📖 My Recent Courses</h2>
          <button 
            onClick={() => navigate('/instructor/courses/create')}
            style={{
              padding: '8px 16px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            + Create New Course
          </button>
        </div>
        
        {recentCourses.map(course => (
          <div key={course.id} style={{
            border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontWeight: '600', marginBottom: '5px', color: isDark ? 'white' : '#1a202c' }}>
                  {course.title}
                </h3>
                <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: '#718096' }}>
                  <span>👥 {course.students} students</span>
                  <span>⭐ {course.rating}</span>
                  <span style={{
                    color: course.status === 'Published' ? '#48bb78' : '#ed8936'
                  }}>
                    {course.status}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => navigate(`/instructor/courses/${course.id}/edit`)}
                style={{
                  padding: '6px 16px',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Manage Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </InstructorLayout>
  );
};

export default InstructorDashboard;