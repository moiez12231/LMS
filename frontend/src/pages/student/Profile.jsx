// src/pages/student/Profile.jsx
import React, { useState, useEffect } from 'react';
import StudentLayout from '../../components/layouts/StudentLayout';

const StudentProfile = () => {
  const [isDark, setIsDark] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({ name: '', email: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '+92 300 1234567',
    bio: 'Passionate learner interested in web development.',
    education: 'Computer Science Student'
  });

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const userData = JSON.parse(userStr);
      setUser(userData);
      setFormData(prev => ({
        ...prev,
        name: userData.name || '',
        email: userData.email || ''
      }));
    }
  }, []);

  const stats = [
    { label: 'Courses Enrolled', value: '4' },
    { label: 'Certificates', value: '2' },
    { label: 'Hours Spent', value: '28' },
    { label: 'Avg Score', value: '86%' }
  ];

  const handleSave = () => {
    // Update localStorage
    const updatedUser = { ...user, name: formData.name };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <StudentLayout>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
            My Profile
          </h1>
          <p style={{ color: '#718096' }}>Manage your personal information</p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px',
          marginBottom: '30px'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              background: isDark ? '#16213e' : 'white',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>{stat.value}</p>
              <p style={{ fontSize: '12px', color: '#718096' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Profile Form */}
        <div style={{
          background: isDark ? '#16213e' : 'white',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: isDark ? 'white' : '#1a202c' }}>
              Personal Information
            </h2>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              style={{
                padding: '8px 20px',
                background: isEditing ? '#48bb78' : '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                disabled={!isEditing}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                disabled={!isEditing}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                disabled={!isEditing}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Education
              </label>
              <input
                type="text"
                value={formData.education}
                onChange={(e) => setFormData({...formData, education: e.target.value})}
                disabled={!isEditing}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
                Bio
              </label>
              <textarea
                rows="4"
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                disabled={!isEditing}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  background: isDark ? '#0f3460' : 'white',
                  color: isDark ? 'white' : '#1a202c',
                  outline: 'none',
                  resize: 'vertical'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default StudentProfile;