// src/pages/student/CourseDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentLayout from '../../components/layouts/StudentLayout';

const StudentCourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [activeLecture, setActiveLecture] = useState(0);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    // Load course based on ID
    loadCourse();
  }, [id]);

  const loadCourse = () => {
    // Mock database of courses
    const coursesData = {
      1: {
        id: 1,
        title: 'React Mastery 2024',
        description: 'Master React.js from fundamentals to advanced concepts. Build real-world applications with hooks, context API, and Redux.',
        instructor: 'Sarah Johnson',
        instructorBio: 'Senior Frontend Developer with 8+ years of experience',
        duration: '32 hours',
        enrolledStudents: 1245,
        rating: 4.8,
        level: 'Intermediate',
        thumbnail: '⚛️',
        syllabus: [
          { id: 1, title: 'Introduction to React', duration: '2h 30m', completed: true },
          { id: 2, title: 'Components & Props', duration: '3h', completed: true },
          { id: 3, title: 'State & Lifecycle', duration: '4h', completed: false },
          { id: 4, title: 'Hooks Deep Dive', duration: '5h', completed: false },
          { id: 5, title: 'Context API', duration: '3h', completed: false },
          { id: 6, title: 'React Router', duration: '4h', completed: false },
          { id: 7, title: 'Redux Toolkit', duration: '6h', completed: false }
        ]
      },
      2: {
        id: 2,
        title: 'Node.js Advanced',
        description: 'Build scalable backend applications with Node.js, Express, and MongoDB. Learn REST APIs, authentication, and deployment.',
        instructor: 'Michael Chen',
        instructorBio: 'Backend Architect with 10+ years experience',
        duration: '28 hours',
        enrolledStudents: 892,
        rating: 4.7,
        level: 'Advanced',
        thumbnail: '🟢',
        syllabus: [
          { id: 1, title: 'Node.js Fundamentals', duration: '2h', completed: true },
          { id: 2, title: 'Express.js Framework', duration: '3h', completed: true },
          { id: 3, title: 'MongoDB Integration', duration: '4h', completed: false },
          { id: 4, title: 'REST API Design', duration: '4h', completed: false },
          { id: 5, title: 'JWT Authentication', duration: '3h', completed: false },
          { id: 6, title: 'Error Handling', duration: '2h', completed: false },
          { id: 7, title: 'Deployment', duration: '2h', completed: false }
        ]
      },
      3: {
        id: 3,
        title: 'Full Stack Development',
        description: 'Master the MERN stack and become a full stack developer. Build complete applications from scratch.',
        instructor: 'David Wilson',
        instructorBio: 'Full Stack Developer & Tech Educator',
        duration: '45 hours',
        enrolledStudents: 2156,
        rating: 4.9,
        level: 'Beginner',
        thumbnail: '💻',
        syllabus: [
          { id: 1, title: 'MERN Overview', duration: '1h', completed: true },
          { id: 2, title: 'MongoDB Basics', duration: '3h', completed: true },
          { id: 3, title: 'Express.js API', duration: '4h', completed: true },
          { id: 4, title: 'React Frontend', duration: '5h', completed: false },
          { id: 5, title: 'Connecting Frontend to Backend', duration: '3h', completed: false },
          { id: 6, title: 'Authentication Flow', duration: '4h', completed: false },
          { id: 7, title: 'Final Project', duration: '8h', completed: false }
        ]
      }
    };

    // Get course by id, or show 404 if not found
    const foundCourse = coursesData[id];
    if (foundCourse) {
      setCourse(foundCourse);
    } else {
      // Course not found - show error
      setCourse(null);
    }
    setLoading(false);
  };

  const overallProgress = course ? (course.syllabus.filter(l => l.completed).length / course.syllabus.length) * 100 : 0;

  if (loading) {
    return (
      <StudentLayout>
        <div style={{ textAlign: 'center', padding: '50px' }}>Loading course...</div>
      </StudentLayout>
    );
  }

  if (!course) {
    return (
      <StudentLayout>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h1>❌ Course Not Found</h1>
          <p>The course you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/student/courses')}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Back to Courses
          </button>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      {/* Back Button */}
      <button 
        onClick={() => navigate('/student/courses')}
        style={{
          background: 'none',
          border: 'none',
          color: '#667eea',
          cursor: 'pointer',
          marginBottom: '20px',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}
      >
        ← Back to Courses
      </button>

      {/* Course Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '30px',
        color: 'white',
        marginBottom: '30px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '10px' }}>{course.thumbnail}</div>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>{course.title}</h1>
        <p style={{ opacity: 0.9, marginBottom: '15px' }}>{course.description}</p>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', flexWrap: 'wrap' }}>
          <span>👨‍🏫 {course.instructor}</span>
          <span>⏱️ {course.duration}</span>
          <span>👥 {course.enrolledStudents} students</span>
          <span>⭐ {course.rating} rating</span>
          <span>📊 {course.level}</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>
        {/* Video Player Section */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px', color: isDark ? 'white' : '#1a202c' }}>
            🎬 Current Lecture
          </h2>
          <div style={{
            background: '#000',
            borderRadius: '12px',
            padding: '60px 20px',
            textAlign: 'center',
            marginBottom: '15px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>🎥</div>
            <p style={{ color: 'white' }}>{course.syllabus[activeLecture]?.title || 'Select a lecture'}</p>
          </div>
          <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: isDark ? 'white' : '#1a202c' }}>
            {course.syllabus[activeLecture]?.title}
          </p>
          <p style={{ fontSize: '12px', color: '#718096', marginBottom: '15px' }}>
            Duration: {course.syllabus[activeLecture]?.duration}
          </p>
          <button style={{
            width: '100%',
            padding: '10px',
            background: course.syllabus[activeLecture]?.completed ? '#48bb78' : '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            {course.syllabus[activeLecture]?.completed ? '✅ Completed' : 'Mark as Completed'}
          </button>
        </div>

        {/* Syllabus Section */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '15px', color: isDark ? 'white' : '#1a202c' }}>
            📖 Course Syllabus
          </h2>
          
          {/* Progress Overview */}
          <div style={{
            background: isDark ? '#0f3460' : '#f7fafc',
            borderRadius: '12px',
            padding: '15px',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '14px', color: isDark ? '#cbd5e0' : '#4a5568' }}>Overall Progress</span>
              <span style={{ fontSize: '14px', fontWeight: '600', color: isDark ? 'white' : '#1a202c' }}>{Math.round(overallProgress)}%</span>
            </div>
            <div style={{ background: isDark ? '#1a4a7a' : '#e2e8f0', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: `${overallProgress}%`, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: '100%' }} />
            </div>
            <p style={{ fontSize: '12px', color: '#718096', marginTop: '8px' }}>
              {course.syllabus.filter(l => l.completed).length} of {course.syllabus.length} lectures completed
            </p>
          </div>

          {/* Lecture List */}
          {course.syllabus.map((lecture, index) => (
            <div
              key={lecture.id}
              onClick={() => setActiveLecture(index)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                cursor: 'pointer',
                background: activeLecture === index ? (isDark ? '#0f3460' : '#f7fafc') : 'transparent',
                borderRadius: '8px',
                marginBottom: '5px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span>{lecture.completed ? '✅' : '📹'}</span>
                  <span style={{ 
                    fontWeight: activeLecture === index ? '600' : '400',
                    color: isDark ? 'white' : '#1a202c'
                  }}>
                    {lecture.title}
                  </span>
                </div>
                <p style={{ fontSize: '11px', color: '#718096', marginTop: '3px' }}>{lecture.duration}</p>
              </div>
              {lecture.completed && (
                <span style={{ fontSize: '12px', color: '#48bb78' }}>Completed</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </StudentLayout>
  );
};

export default StudentCourseDetail;