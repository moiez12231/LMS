// src/pages/admin/Settings.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminSettings = () => {
  const [isDark, setIsDark] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'LMS Portal',
    siteEmail: 'admin@lms.com',
    registrationOpen: true,
    defaultUserRole: 'student',
    maintenanceMode: false
  });

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
  }, []);

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <AdminLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          Platform Settings
        </h1>
        <p style={{ color: '#718096' }}>Configure your LMS platform settings</p>
      </div>

      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '12px',
        padding: '24px',
        maxWidth: '600px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
            Site Name
          </label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => setSettings({...settings, siteName: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
              borderRadius: '8px',
              background: isDark ? '#0f3460' : 'white',
              color: isDark ? 'white' : '#1a202c'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
            Support Email
          </label>
          <input
            type="email"
            value={settings.siteEmail}
            onChange={(e) => setSettings({...settings, siteEmail: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
              borderRadius: '8px',
              background: isDark ? '#0f3460' : 'white',
              color: isDark ? 'white' : '#1a202c'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={settings.registrationOpen}
              onChange={(e) => setSettings({...settings, registrationOpen: e.target.checked})}
              style={{ width: '18px', height: '18px' }}
            />
            <span style={{ color: isDark ? '#cbd5e0' : '#4a5568' }}>Allow New Registrations</span>
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: isDark ? '#cbd5e0' : '#4a5568' }}>
            Default User Role
          </label>
          <select
            value={settings.defaultUserRole}
            onChange={(e) => setSettings({...settings, defaultUserRole: e.target.value})}
            style={{
              width: '100%',
              padding: '12px',
              border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
              borderRadius: '8px',
              background: isDark ? '#0f3460' : 'white',
              color: isDark ? 'white' : '#1a202c'
            }}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </div>

        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => setSettings({...settings, maintenanceMode: e.target.checked})}
              style={{ width: '18px', height: '18px' }}
            />
            <span style={{ color: isDark ? '#cbd5e0' : '#4a5568' }}>Maintenance Mode (Site will be inaccessible to users)</span>
          </label>
        </div>

        <button
          onClick={handleSave}
          style={{
            padding: '12px 24px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            width: '100%'
          }}
        >
          Save Settings
        </button>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;