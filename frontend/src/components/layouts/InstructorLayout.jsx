// src/components/layouts/InstructorLayout.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  Users, 
  FileText, 
  User, 
  LogOut,
  Sun,
  Moon
} from 'lucide-react';

const InstructorLayout = ({ children }) => {
  const navigate = useNavigate();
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

  const toggleDarkMode = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) {
      document.body.style.backgroundColor = '#1a1a2e';
      document.body.style.color = '#e2e8f0';
    } else {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { path: '/instructor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/instructor/courses', icon: BookOpen, label: 'My Courses' },
    { path: '/instructor/courses/create', icon: PlusCircle, label: 'Create Course' },
    { path: '/instructor/students', icon: Users, label: 'My Students' },
    { path: '/instructor/assignments', icon: FileText, label: 'Grade Assignments' },
    { path: '/instructor/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div style={{ display: 'flex' }}>
      {/* Sidebar */}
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
          🎓 Instructor Portal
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
              color: isDark ? '#cbd5e0' : '#4a5568'
            }}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>

        {/* User Info & Logout */}
        <div style={{ padding: '20px', borderTop: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}` }}>
          <div style={{ marginBottom: '15px', padding: '0 8px' }}>
            <p style={{ fontSize: '14px', fontWeight: '600', color: isDark ? 'white' : '#1a202c' }}>
              {user.name || 'Instructor'}
            </p>
            <p style={{ fontSize: '12px', color: '#718096' }}>Instructor</p>
          </div>
          <button
            onClick={handleLogout}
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
              color: '#e53e3e'
            }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '260px', padding: '24px' }}>
        {children}
      </div>
    </div>
  );
};

export default InstructorLayout;