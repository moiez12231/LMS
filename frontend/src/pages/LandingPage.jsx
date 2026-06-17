// src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

const LandingPage = () => {
  // Check if user is already logged in
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  // If logged in, redirect to dashboard
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user.role === 'student') {
        window.location.href = '/student/dashboard';
        return null;
      }
    } catch(e) {}
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
    }}>
      {/* Navigation */}
      <nav style={{
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
          🎓 LMS Portal
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <ThemeToggle />  {/* ✅ ADDED - Dark/Light Mode Toggle */}
          <Link 
            to="/login" 
            style={{ 
              padding: '10px 20px',
              color: '#667eea', 
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '500'
            }}
          >
            Login
          </Link>
          <Link 
            to="/register" 
            style={{ 
              padding: '10px 20px', 
              background: '#667eea', 
              color: 'white', 
              textDecoration: 'none', 
              borderRadius: '8px',
              fontWeight: '500'
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '80vh', 
        textAlign: 'center', 
        color: 'white',
        padding: '20px'
      }}>
        <div>
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
            Learn Anything, Anywhere 🎓
          </h1>
          <p style={{ fontSize: '18px', marginBottom: '30px', opacity: 0.9 }}>
            Join thousands of students on the most advanced learning platform
          </p>
          <Link 
            to="/register" 
            style={{ 
              padding: '15px 30px', 
              background: '#ffd700', 
              color: '#333', 
              textDecoration: 'none', 
              borderRadius: '10px', 
              fontWeight: 'bold',
              display: 'inline-block'
            }}
          >
            🚀 Start Learning Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;