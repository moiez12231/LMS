// src/pages/admin/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminDashboard = () => {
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
    { label: 'Total Users', value: '1,245', change: '+12%', icon: '👥', color: '#667eea' },
    { label: 'Total Courses', value: '48', change: '+8%', icon: '📚', color: '#48bb78' },
    { label: 'Pending Approvals', value: '8', change: '+2', icon: '⏳', color: '#ed8936' },
    { label: 'Total Revenue', value: '$12,450', change: '+23%', icon: '💰', color: '#9f7aea' }
  ];

  const recentActivities = [
    { id: 1, action: 'New course submitted', user: 'Sarah Johnson', course: 'Python for Data Science', time: '2 hours ago', status: 'pending' },
    { id: 2, action: 'New user registered', user: 'John Doe', course: null, time: '5 hours ago', status: 'completed' },
    { id: 3, action: 'Course approved', user: 'Admin', course: 'UI/UX Design', time: '1 day ago', status: 'completed' },
  ];

  return (
    <AdminLayout>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '30px',
        color: 'white',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>
          Welcome back, Admin {user.name}! 👑
        </h1>
        <p style={{ opacity: 0.9 }}>Here's what's happening with your platform today.</p>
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
              <p style={{ color: '#48bb78', fontSize: '12px', marginTop: '5px' }}>{stat.change}</p>
            </div>
            <div style={{ fontSize: '48px' }}>{stat.icon}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Recent Activity */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
            📋 Recent Activity
          </h2>
          {recentActivities.map(activity => (
            <div key={activity.id} style={{
              borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
              padding: '15px 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <div>
                <p style={{ fontWeight: '500', color: isDark ? 'white' : '#1a202c' }}>{activity.action}</p>
                <p style={{ fontSize: '13px', color: '#718096' }}>
                  {activity.user} {activity.course && `- ${activity.course}`}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '12px', color: '#a0aec0' }}>{activity.time}</span>
                {activity.status === 'pending' && (
                  <span style={{ padding: '4px 10px', background: '#ed893620', color: '#ed8936', borderRadius: '20px', fontSize: '11px' }}>
                    Pending
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '12px',
          padding: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '18px', marginBottom: '20px', color: isDark ? 'white' : '#1a202c' }}>
            ⚡ Quick Actions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button style={{
              padding: '12px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              paddingLeft: '16px'
            }}>
              📝 Review Pending Courses
            </button>
            <button style={{
              padding: '12px',
              background: '#48bb78',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              paddingLeft: '16px'
            }}>
              👥 Add New Admin
            </button>
            <button style={{
              padding: '12px',
              background: '#ed8936',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              paddingLeft: '16px'
            }}>
              📊 Generate Report
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;