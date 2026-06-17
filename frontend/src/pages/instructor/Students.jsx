// src/pages/instructor/Students.jsx
import React, { useState, useEffect } from 'react';
import InstructorLayout from '../../components/layouts/InstructorLayout';

const InstructorStudents = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const students = [
    { id: 1, name: 'John Doe', email: 'john@student.com', course: 'React Mastery 2024', progress: 75, enrolled: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@student.com', course: 'React Mastery 2024', progress: 45, enrolled: '2024-02-10' },
    { id: 3, name: 'Mike Johnson', email: 'mike@student.com', course: 'Node.js Advanced', progress: 80, enrolled: '2024-01-20' }
  ];

  return (
    <InstructorLayout>
      <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>My Students</h1>
      <p style={{ color: '#718096', marginBottom: '30px' }}>Track your students' progress</p>

      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '16px',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: isDark ? '#0f3460' : '#f7fafc' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left' }}>Student</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Course</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Progress</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Enrolled</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id} style={{ borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}` }}>
                <td style={{ padding: '15px' }}>
                  <p style={{ fontWeight: '500', color: isDark ? 'white' : '#1a202c' }}>{student.name}</p>
                  <p style={{ fontSize: '12px', color: '#718096' }}>{student.email}</p>
                </td>
                <td style={{ padding: '15px', color: isDark ? 'white' : '#1a202c' }}>{student.course}</td>
                <td style={{ padding: '15px', width: '150px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ flex: 1, background: isDark ? '#0f3460' : '#e2e8f0', borderRadius: '10px', height: '6px' }}>
                      <div style={{ width: `${student.progress}%`, background: '#667eea', height: '6px', borderRadius: '10px' }} />
                    </div>
                    <span style={{ fontSize: '12px' }}>{student.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: '15px', color: '#718096' }}>{student.enrolled}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </InstructorLayout>
  );
};

export default InstructorStudents;