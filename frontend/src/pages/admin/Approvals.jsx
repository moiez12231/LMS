// src/pages/admin/Approvals.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminApprovals = () => {
  const [isDark, setIsDark] = useState(false);
  const [pendingCourses, setPendingCourses] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check dark mode
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    // Load mock data directly - no complex logic
    const mockData = [
      {
        id: 1,
        title: 'Python for Data Science',
        description: 'Learn Python programming for data analysis and machine learning.',
        instructor: 'Sarah Johnson',
        instructorEmail: 'sarah@instructor.com',
        submittedDate: '2024-05-01',
        lectures: 8,
        price: 49,
        level: 'Beginner'
      },
      {
        id: 2,
        title: 'UI/UX Design Masterclass',
        description: 'Master user interface and user experience design principles.',
        instructor: 'Emily Davis',
        instructorEmail: 'emily@instructor.com',
        submittedDate: '2024-05-02',
        lectures: 12,
        price: 59,
        level: 'Intermediate'
      },
      {
        id: 3,
        title: 'Advanced React Patterns',
        description: 'Learn advanced React patterns and best practices.',
        instructor: 'Michael Chen',
        instructorEmail: 'michael@instructor.com',
        submittedDate: '2024-05-03',
        lectures: 10,
        price: 79,
        level: 'Advanced'
      }
    ];
    
    setPendingCourses(mockData);
  }, []);

  const handleApprove = (courseId) => {
    const course = pendingCourses.find(c => c.id === courseId);
    alert(`✅ Course "${course?.title}" approved successfully!`);
    setPendingCourses(pendingCourses.filter(c => c.id !== courseId));
  };

  const handleReject = (courseId) => {
    const course = pendingCourses.find(c => c.id === courseId);
    if (window.confirm(`Reject "${course?.title}"?`)) {
      alert(`❌ Course "${course?.title}" rejected`);
      setPendingCourses(pendingCourses.filter(c => c.id !== courseId));
    }
  };

  return (
    <AdminLayout>
      <div style={{ padding: '20px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Pending Approvals
        </h1>
        <p style={{ color: '#718096', marginBottom: '30px' }}>
          Review and approve courses submitted by instructors
        </p>

        {pendingCourses.length === 0 ? (
          <div style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '12px',
            padding: '60px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>✅</div>
            <h2 style={{ fontSize: '20px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
              No Pending Approvals
            </h2>
            <p style={{ color: '#718096' }}>All caught up! Great job!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {pendingCourses.map((course) => (
              <div
                key={course.id}
                style={{
                  background: isDark ? '#16213e' : 'white',
                  borderRadius: '12px',
                  padding: '24px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ marginBottom: '15px' }}>
                  <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px', color: isDark ? 'white' : '#1a202c' }}>
                    📚 {course.title}
                  </h2>
                  <p style={{ color: '#718096', marginBottom: '8px' }}>{course.description}</p>
                  <p style={{ fontSize: '13px', color: '#a0aec0' }}>
                    Instructor: {course.instructor} ({course.instructorEmail})
                  </p>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '12px', color: '#a0aec0', marginTop: '10px', flexWrap: 'wrap' }}>
                    <span>📅 Submitted: {course.submittedDate}</span>
                    <span>📹 {course.lectures} lectures</span>
                    <span>💰 ${course.price}</span>
                    <span>📊 {course.level}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button
                    onClick={() => handleApprove(course.id)}
                    style={{
                      padding: '10px 24px',
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                  >
                    ✅ Approve
                  </button>
                  <button
                    onClick={() => handleReject(course.id)}
                    style={{
                      padding: '10px 24px',
                      background: '#e53e3e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminApprovals;