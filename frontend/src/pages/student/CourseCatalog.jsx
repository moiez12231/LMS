// src/pages/student/CourseCatalog.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CourseCatalog = () => {
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState([1, 2]); // IDs of enrolled courses

  const availableCourses = [
    {
      id: 5,
      title: 'Python for Beginners',
      description: 'Learn Python programming from scratch',
      instructor: 'Alex Turner',
      duration: '25 hours',
      price: 'Free',
      rating: 4.7,
      level: 'Beginner'
    },
    {
      id: 6,
      title: 'Data Science Fundamentals',
      description: 'Introduction to data science and analytics',
      instructor: 'Maria Garcia',
      duration: '40 hours',
      price: '$49',
      rating: 4.9,
      level: 'Intermediate'
    },
    {
      id: 7,
      title: 'Digital Marketing Mastery',
      description: 'Complete digital marketing course',
      instructor: 'James Wilson',
      duration: '30 hours',
      price: 'Free',
      rating: 4.6,
      level: 'Beginner'
    }
  ];

  const handleEnroll = (courseId) => {
    setEnrolledCourses([...enrolledCourses, courseId]);
    alert('Successfully enrolled in course!');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '20px 40px'
      }}>
        <h1 style={{ fontSize: '24px', marginBottom: '5px' }}>📚 Course Catalog</h1>
        <p>Discover new courses to enhance your skills</p>
      </div>

      {/* Content */}
      <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {availableCourses.map(course => {
            const isEnrolled = enrolledCourses.includes(course.id);
            
            return (
              <div key={course.id} className="card">
                <div style={{
                  height: '120px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px',
                  marginBottom: '16px'
                }}>
                  🎓
                </div>
                
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{course.title}</h3>
                <p style={{ fontSize: '13px', color: '#718096', marginBottom: '8px' }}>{course.instructor}</p>
                <p style={{ fontSize: '13px', color: '#4a5568', marginBottom: '12px' }}>{course.description}</p>
                
                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', fontSize: '12px', color: '#718096' }}>
                  <span>⏱️ {course.duration}</span>
                  <span>⭐ {course.rating}</span>
                  <span>📊 {course.level}</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#667eea' }}>{course.price}</span>
                  
                  {isEnrolled ? (
                    <button 
                      onClick={() => navigate('/student/courses')}
                      className="btn-primary"
                      style={{ padding: '8px 16px', fontSize: '13px' }}
                    >
                      Go to Course
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleEnroll(course.id)}
                      className="btn-primary"
                      style={{ padding: '8px 16px', fontSize: '13px' }}
                    >
                      Enroll Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseCatalog;