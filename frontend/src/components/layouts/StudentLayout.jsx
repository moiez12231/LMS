// src/components/layouts/StudentLayout.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';

const StudentLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar onLogout={handleLogout} />
      <div style={{ flex: 1, marginLeft: '260px' }}>
        <main style={{ padding: '24px' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;