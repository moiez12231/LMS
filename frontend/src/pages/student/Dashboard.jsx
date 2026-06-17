// src/pages/student/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '../../components/layouts/StudentLayout';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'Student' });
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Load user from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }
    
    // Check dark mode
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    setLoading(false);
  }, []);

  const stats = [
    { label: 'Enrolled Courses', value: '4', icon: '📚', color: '#667eea' },
    { label: 'Hours Learned', value: '28', icon: '⏱️', color: '#48bb78' },
    { label: 'Certificates', value: '2', icon: '🏆', color: '#ed8936' },
    { label: 'Avg Score', value: '86%', icon: '📈', color: '#9f7aea' }
  ];

  const recentCourses = [
    { id: 1, title: 'React Mastery 2024', progress: 75, instructor: 'Sarah Johnson', lastAccessed: '2 hours ago' },
    { id: 2, title: 'Node.js Advanced', progress: 45, instructor: 'Michael Chen', lastAccessed: 'Yesterday' },
    { id: 3, title: 'Full Stack Development', progress: 90, instructor: 'David Wilson', lastAccessed: '3 days ago' }
  ];

  if (loading) {
    return (
      <StudentLayout>
        <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '30px',
        color: 'white',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>
          Welcome back, {user.name}! 👋
        </h1>
        <p style={{ opacity: 0.9 }}>Continue your learning journey. You're doing great!</p>
      </div>

      {/* Stats Grid */}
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
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <p style={{ color: isDark ? '#a0aec0' : '#718096', fontSize: '14px' }}>{stat.label}</p>
              <p style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '5px', color: isDark ? 'white' : '#1a202c' }}>{stat.value}</p>
            </div>
            <div style={{ fontSize: '48px' }}>{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Recent Courses */}
      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '20px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>📖 Continue Learning</h2>
        
        {recentCourses.map(course => (
          <div key={course.id} style={{
            border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontWeight: '600', marginBottom: '5px', color: isDark ? 'white' : '#1a202c' }}>{course.title}</h3>
                <p style={{ fontSize: '13px', color: isDark ? '#a0aec0' : '#718096' }}>Instructor: {course.instructor}</p>
                <p style={{ fontSize: '12px', color: isDark ? '#718096' : '#a0aec0', marginTop: '5px' }}>Last accessed: {course.lastAccessed}</p>
              </div>
              <button 
                onClick={() => navigate(`/student/courses/${course.id}`)}
                style={{
                  padding: '8px 20px',
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Continue
              </button>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px', color: isDark ? '#a0aec0' : '#718096' }}>
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div style={{ background: isDark ? '#0f3460' : '#e2e8f0', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${course.progress}%`, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: '100%' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </StudentLayout>
  );
};

export default StudentDashboard;