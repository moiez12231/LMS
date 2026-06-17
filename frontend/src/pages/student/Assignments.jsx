// src/pages/student/Assignments.jsx
import React, { useState, useEffect } from 'react';
import StudentLayout from '../../components/layouts/StudentLayout';

const StudentAssignments = () => {
  const [isDark, setIsDark] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const assignments = [
    {
      id: 1,
      title: 'React Components Assignment',
      description: 'Create a reusable Button component and a Card component using React props.',
      course: 'React Mastery 2024',
      dueDate: '2024-05-15',
      totalMarks: 100,
      status: 'pending',
      grade: null
    },
    {
      id: 2,
      title: 'Node.js API Project',
      description: 'Build a RESTful API with Express.js including CRUD operations.',
      course: 'Node.js Advanced',
      dueDate: '2024-05-10',
      totalMarks: 100,
      status: 'graded',
      grade: 85
    },
    {
      id: 3,
      title: 'Full Stack E-commerce',
      description: 'Build a complete e-commerce application with MERN stack.',
      course: 'Full Stack Development',
      dueDate: '2024-05-20',
      totalMarks: 100,
      status: 'pending',
      grade: null
    }
  ];

  const getStatusBadge = (status) => {
    if (status === 'graded') {
      return { text: '✅ Graded', color: '#48bb78', bg: '#48bb7820' };
    }
    return { text: '⏳ Pending', color: '#ed8936', bg: '#ed893620' };
  };

  const handleSubmit = (assignment) => {
    setSelectedAssignment(assignment);
    setShowModal(true);
  };

  const handleFileUpload = () => {
    alert(`Assignment "${selectedAssignment?.title}" submitted successfully!`);
    setShowModal(false);
  };

  return (
    <StudentLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          📝 My Assignments
        </h1>
        <p style={{ color: '#718096' }}>Track and submit your assignments</p>
      </div>

      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '16px',
        overflow: 'hidden'
      }}>
        {assignments.map(assignment => (
          <div
            key={assignment.id}
            style={{
              borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
              padding: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px'
            }}
          >
            <div style={{ flex: 2 }}>
              <h3 style={{ fontWeight: '600', marginBottom: '5px', color: isDark ? 'white' : '#1a202c' }}>
                {assignment.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#718096', marginBottom: '5px' }}>{assignment.course}</p>
              <p style={{ fontSize: '13px', color: '#a0aec0' }}>Due: {assignment.dueDate}</p>
            </div>
            
            <div style={{ textAlign: 'center', minWidth: '100px' }}>
              <span style={{
                background: getStatusBadge(assignment.status).bg,
                color: getStatusBadge(assignment.status).color,
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {getStatusBadge(assignment.status).text}
              </span>
              {assignment.grade && (
                <p style={{ marginTop: '5px', fontSize: '14px', fontWeight: '600', color: '#48bb78' }}>
                  Grade: {assignment.grade}%
                </p>
              )}
            </div>
            
            <button
              onClick={() => handleSubmit(assignment)}
              disabled={assignment.status === 'graded'}
              style={{
                padding: '8px 20px',
                background: assignment.status === 'graded' ? '#a0aec0' : '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: assignment.status === 'graded' ? 'not-allowed' : 'pointer',
                opacity: assignment.status === 'graded' ? 0.6 : 1
              }}
            >
              {assignment.status === 'graded' ? 'Already Submitted' : 'Submit Assignment'}
            </button>
          </div>
        ))}
      </div>

      {/* Submission Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: isDark ? '#16213e' : 'white',
            borderRadius: '16px',
            padding: '30px',
            width: '90%',
            maxWidth: '500px'
          }}>
            <h2 style={{ marginBottom: '15px', color: isDark ? 'white' : '#1a202c' }}>
              Submit Assignment
            </h2>
            <p style={{ marginBottom: '10px', fontWeight: '600', color: isDark ? '#cbd5e0' : '#4a5568' }}>
              {selectedAssignment?.title}
            </p>
            <p style={{ marginBottom: '20px', fontSize: '13px', color: '#718096' }}>
              {selectedAssignment?.description}
            </p>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
                Upload File
              </label>
              <input
                type="file"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c'
                }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '8px 20px',
                  background: '#e2e8f0',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleFileUpload}
                style={{
                  padding: '8px 20px',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </StudentLayout>
  );
};

export default StudentAssignments;