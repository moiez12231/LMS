// src/pages/instructor/GradeAssignments.jsx
import React, { useState, useEffect } from 'react';
import InstructorLayout from '../../components/layouts/InstructorLayout';

const GradeAssignments = () => {
  const [isDark, setIsDark] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const submissions = [
    {
      id: 1,
      studentName: 'John Doe',
      studentEmail: 'john@student.com',
      assignmentTitle: 'React Components Assignment',
      course: 'React Mastery 2024',
      submittedAt: '2024-05-09',
      status: 'pending',
      fileUrl: '#'
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      studentEmail: 'jane@student.com',
      assignmentTitle: 'Node.js API Project',
      course: 'Node.js Advanced',
      submittedAt: '2024-05-08',
      status: 'pending',
      fileUrl: '#'
    }
  ];

  const handleGrade = (submission) => {
    setSelectedSubmission(submission);
    setShowModal(true);
  };

  const handleSubmitGrade = () => {
    alert(`Graded ${selectedSubmission?.studentName} - Score: ${grade}`);
    setShowModal(false);
    setGrade('');
    setFeedback('');
  };

  return (
    <InstructorLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Grade Assignments
        </h1>
        <p style={{ color: '#718096' }}>Review and grade student submissions</p>
      </div>

      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '16px',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: isDark ? '#0f3460' : '#f7fafc' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left' }}>Student</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Assignment</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Course</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Submitted</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map(sub => (
              <tr key={sub.id} style={{ borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}` }}>
                <td style={{ padding: '15px' }}>
                  <div>
                    <p style={{ fontWeight: '500', color: isDark ? 'white' : '#1a202c' }}>{sub.studentName}</p>
                    <p style={{ fontSize: '12px', color: '#718096' }}>{sub.studentEmail}</p>
                  </div>
                </td>
                <td style={{ padding: '15px', color: isDark ? 'white' : '#1a202c' }}>{sub.assignmentTitle}</td>
                <td style={{ padding: '15px', color: '#718096' }}>{sub.course}</td>
                <td style={{ padding: '15px', color: '#718096' }}>{sub.submittedAt}</td>
                <td style={{ padding: '15px' }}>
                  <button
                    onClick={() => handleGrade(sub)}
                    style={{
                      padding: '6px 16px',
                      background: '#667eea',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Grade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Grade Modal */}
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
              Grade Assignment
            </h2>
            <p style={{ marginBottom: '5px', fontWeight: '600' }}>Student: {selectedSubmission?.studentName}</p>
            <p style={{ marginBottom: '20px', fontSize: '13px', color: '#718096' }}>{selectedSubmission?.assignmentTitle}</p>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Score (out of 100)</label>
              <input
                type="number"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c'
                }}
                placeholder="Enter score"
              />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Feedback</label>
              <textarea
                rows="3"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  resize: 'vertical'
                }}
                placeholder="Provide feedback to student..."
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
                onClick={handleSubmitGrade}
                style={{
                  padding: '8px 20px',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Submit Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </InstructorLayout>
  );
};

export default GradeAssignments;