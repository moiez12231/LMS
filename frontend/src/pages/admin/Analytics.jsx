// src/pages/admin/Analytics.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminAnalytics = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const stats = {
    usersByRole: { students: 892, instructors: 45, admins: 3 },
    coursesByStatus: { approved: 42, pending: 8, draft: 12 },
    monthlyRevenue: [12500, 14800, 13200, 15600, 17800, 18900],
    popularCourses: [
      { title: 'React Mastery 2024', enrollments: 156, revenue: 7644 },
      { title: 'Node.js Advanced', enrollments: 98, revenue: 5782 },
      { title: 'Full Stack Development', enrollments: 87, revenue: 6873 },
    ]
  };

  const totalUsers = stats.usersByRole.students + stats.usersByRole.instructors + stats.usersByRole.admins;
  const totalCourses = stats.coursesByStatus.approved + stats.coursesByStatus.pending + stats.coursesByStatus.draft;
  const totalRevenue = stats.monthlyRevenue.reduce((a, b) => a + b, 0);

  return (
    <AdminLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Platform Analytics
        </h1>
        <p style={{ color: '#718096' }}>Overview of platform performance and metrics</p>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>👥</div>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#667eea' }}>{totalUsers}</p>
          <p style={{ fontSize: '13px', color: '#718096' }}>Total Users</p>
        </div>
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📚</div>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#48bb78' }}>{totalCourses}</p>
          <p style={{ fontSize: '13px', color: '#718096' }}>Total Courses</p>
        </div>
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💰</div>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#ed8936' }}>${totalRevenue.toLocaleString()}</p>
          <p style={{ fontSize: '13px', color: '#718096' }}>Total Revenue</p>
        </div>
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⭐</div>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#9f7aea' }}>4.8</p>
          <p style={{ fontSize: '13px', color: '#718096' }}>Avg Rating</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Users by Role */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
            Users by Role
          </h2>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Students</span>
              <span>{stats.usersByRole.students}</span>
            </div>
            <div style={{ background: '#e2e8f0', borderRadius: '10px', height: '24px', overflow: 'hidden' }}>
              <div style={{ width: `${(stats.usersByRole.students / totalUsers) * 100}%`, background: '#667eea', height: '24px', display: 'flex', alignItems: 'center', paddingLeft: '10px', color: 'white', fontSize: '12px' }}>
                {Math.round((stats.usersByRole.students / totalUsers) * 100)}%
              </div>
            </div>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Instructors</span>
              <span>{stats.usersByRole.instructors}</span>
            </div>
            <div style={{ background: '#e2e8f0', borderRadius: '10px', height: '24px', overflow: 'hidden' }}>
              <div style={{ width: `${(stats.usersByRole.instructors / totalUsers) * 100}%`, background: '#48bb78', height: '24px', display: 'flex', alignItems: 'center', paddingLeft: '10px', color: 'white', fontSize: '12px' }}>
                {Math.round((stats.usersByRole.instructors / totalUsers) * 100)}%
              </div>
            </div>
          </div>
        </div>

        {/* Courses by Status */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
            Courses by Status
          </h2>
          {Object.entries(stats.coursesByStatus).map(([status, count]) => (
            <div key={status} style={{ marginBottom: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span style={{ textTransform: 'capitalize' }}>{status}</span>
                <span>{count}</span>
              </div>
              <div style={{ background: '#e2e8f0', borderRadius: '10px', height: '24px', overflow: 'hidden' }}>
                <div style={{ width: `${(count / totalCourses) * 100}%`, background: status === 'approved' ? '#48bb78' : status === 'pending' ? '#ed8936' : '#a0aec0', height: '24px', display: 'flex', alignItems: 'center', paddingLeft: '10px', color: 'white', fontSize: '12px' }}>
                  {Math.round((count / totalCourses) * 100)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Courses */}
      <div style={{
        marginTop: '24px',
        background: isDark ? '#16213e' : 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
          🔥 Most Popular Courses
        </h2>
        {stats.popularCourses.map(course => (
          <div key={course.title} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '15px 0',
            borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`
          }}>
            <div>
              <p style={{ fontWeight: '500', color: isDark ? 'white' : '#1a202c' }}>{course.title}</p>
              <p style={{ fontSize: '12px', color: '#718096' }}>{course.enrollments} enrollments</p>
            </div>
            <p style={{ fontWeight: '600', color: '#667eea' }}>${course.revenue}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;