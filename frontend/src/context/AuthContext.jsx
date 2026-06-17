// // src/context/AuthContext.jsx
// import React, { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   useEffect(() => {
//     // Load user from localStorage on app start
//     const token = localStorage.getItem('token');
//     const userData = localStorage.getItem('user');
    
//     console.log('AuthProvider loading:', { token, userData });
    
//     if (token && userData) {
//       try {
//         setUser(JSON.parse(userData));
//         setIsAuthenticated(true);
//       } catch(e) {
//         console.error('Error parsing user data', e);
//       }
//     }
//     setLoading(false);
//   }, []);

//   const login = (email, password, captchaAnswer, captchaId) => {
//     return new Promise((resolve, reject) => {
//       // Simulate API call
//       setTimeout(() => {
//         const userData = {
//           id: Date.now(),
//           name: email.split('@')[0],
//           email: email,
//           role: 'student'
//         };
        
//         localStorage.setItem('token', 'token-' + Date.now());
//         localStorage.setItem('user', JSON.stringify(userData));
        
//         setUser(userData);
//         setIsAuthenticated(true);
//         resolve(userData);
//       }, 800);
//     });
//   };

//   const register = (userData) => {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         const newUser = {
//           id: Date.now(),
//           name: userData.name,
//           email: userData.email,
//           role: userData.role
//         };
        
//         localStorage.setItem('token', 'token-' + Date.now());
//         localStorage.setItem('user', JSON.stringify(newUser));
        
//         setUser(newUser);
//         setIsAuthenticated(true);
//         resolve(newUser);
//       }, 800);
//     });
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//   const value = {
//     user,
//     loading,
//     isAuthenticated,
//     login,
//     register,
//     logout
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on app start
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    console.log('AuthProvider loading:', { token, userData });
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      } catch(e) {
        console.error('Error parsing user data', e);
      }
    }
    setLoading(false);
  }, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LOGIN - Calls real backend API
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const login = async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      
      // response already contains data (apiClient returns response.data)
      const { token, user: userData } = response;
      
      // Save to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update state
      setUser(userData);
      setIsAuthenticated(true);
      
      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed. Please try again.'
      };
    }
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // REGISTER - Calls real backend API
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const register = async (userData) => {
    try {
      const response = await apiClient.post('/auth/register', userData);
      
      const { token, user: userDataResponse } = response;
      
      // Save to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userDataResponse));
      
      // Update state
      setUser(userDataResponse);
      setIsAuthenticated(true);
      
      return { success: true, user: userDataResponse };
    } catch (error) {
      console.error('Register error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed. Please try again.'
      };
    }
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LOGOUT - Clear all data
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // UPDATE USER - Update user data in state and storage
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};