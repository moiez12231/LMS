// src/components/common/Sidebar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, FileText, User, LogOut, Sun, Moon } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', isDark);
    if (isDark) {
      document.body.style.backgroundColor = '#1a1a2e';
      document.body.style.color = '#e2e8f0';
    } else {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const menuItems = [
    { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/student/courses', icon: BookOpen, label: 'My Courses' },
    { path: '/student/assignments', icon: FileText, label: 'Assignments' },
    { path: '/student/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div style={{
      width: '260px',
      height: '100vh',
      background: isDark ? '#16213e' : 'white',
      borderRight: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px',
        borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
        fontSize: '20px',
        fontWeight: 'bold',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        🎓 LMS Portal
      </div>

      {/* Menu Items */}
      <nav style={{ flex: 1, padding: '20px 0' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 24px',
              color: isActive ? '#667eea' : (isDark ? '#cbd5e0' : '#4a5568'),
              background: isActive ? (isDark ? '#0f3460' : '#f0f0ff') : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.2s'
            })}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Dark Mode Toggle */}
      <div style={{ padding: '0 20px 10px 20px' }}>
        <button
          onClick={toggleDarkMode}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            width: '100%',
            padding: '10px 16px',
            background: isDark ? '#0f3460' : '#f0f0f0',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            color: isDark ? '#cbd5e0' : '#4a5568',
            transition: 'all 0.2s'
          }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>

      {/* Logout Button */}
      <div style={{ padding: '20px', borderTop: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}` }}>
        <button
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            width: '100%',
            padding: '10px 16px',
            background: 'none',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#e53e3e',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = isDark ? '#2d3748' : '#fff5f5'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;