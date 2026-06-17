// src/pages/student/Courses.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '../../components/layouts/StudentLayout';

const StudentCourses = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  // Mock enrolled courses data
  const enrolledCourses = [
    {
      id: 1,
      title: 'React Mastery 2024',
      description: 'Learn React from basics to advanced with hooks and context',
      instructor: 'Sarah Johnson',
      duration: '32 hours',
      progress: 75,
      thumbnail: '⚛️',
      level: 'Intermediate'
    },
    {
      id: 2,
      title: 'Node.js Advanced',
      description: 'Build scalable backend applications with Node.js',
      instructor: 'Michael Chen',
      duration: '28 hours',
      progress: 45,
      thumbnail: '🟢',
      level: 'Advanced'
    },
    {
      id: 3,
      title: 'Full Stack Development',
      description: 'Master MERN stack and become a full stack developer',
      instructor: 'David Wilson',
      duration: '45 hours',
      progress: 90,
      thumbnail: '💻',
      level: 'Beginner'
    }
  ];

  const filteredCourses = enrolledCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <StudentLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          My Courses
        </h1>
        <p style={{ color: '#718096' }}>Continue your learning journey</p>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="🔍 Search your courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '12px 16px',
            border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
            borderRadius: '10px',
            background: isDark ? '#16213e' : 'white',
            color: isDark ? 'white' : '#1a202c',
            outline: 'none'
          }}
        />
      </div>

      {/* Courses Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {filteredCourses.map(course => (
          <div
            key={course.id}
            onClick={() => navigate(`/student/courses/${course.id}`)}
            style={{
              background: isDark ? '#16213e' : 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            }}
          >
            <div style={{
              height: '140px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '64px'
            }}>
              {course.thumbnail}
            </div>
            <div style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: isDark ? 'white' : '#1a202c' }}>
                {course.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#718096', marginBottom: '12px' }}>
                {course.instructor}
              </p>
              <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '12px', color: '#718096' }}>
                <span>⏱️ {course.duration}</span>
                <span>📊 {course.level}</span>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div style={{ background: isDark ? '#0f3460' : '#e2e8f0', borderRadius: '10px', height: '6px', overflow: 'hidden' }}>
                  <div style={{ width: `${course.progress}%`, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px',
          background: isDark ? '#16213e' : 'white',
          borderRadius: '16px'
        }}>
          <p style={{ fontSize: '18px', color: '#718096' }}>No courses found</p>
        </div>
      )}
    </StudentLayout>
  );
};

export default StudentCourses;