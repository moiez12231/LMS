// src/components/ThemeToggle.jsx
import React from 'react';
import { useTheme } from '../context/theme/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: isDarkMode ? '#4a5568' : '#e2e8f0',
        border: 'none',
        borderRadius: '40px',
        padding: '8px 16px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDarkMode ? (
        <>
          <span style={{ fontSize: '18px' }}>☀️</span>
          <span style={{ fontSize: '13px', color: '#fbbf24' }}>Light</span>
        </>
      ) : (
        <>
          <span style={{ fontSize: '18px' }}>🌙</span>
          <span style={{ fontSize: '13px', color: '#4a5568' }}>Dark</span>
        </>
      )}
    </button>
  );
};

export default ThemeToggle;