// // src/pages/auth/Login.jsx
// import React, { useState, useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   // If already logged in, redirect to appropriate dashboard
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const userStr = localStorage.getItem('user');
    
//     if (token && userStr) {
//       try {
//         const user = JSON.parse(userStr);
//         if (user.role === 'student') {
//           navigate('/student/dashboard');
//         } else if (user.role === 'instructor') {
//           navigate('/instructor/dashboard');
//         } else if (user.role === 'admin') {
//           navigate('/admin/dashboard');
//         }
//       } catch(e) {
//         console.error('Error parsing user data');
//       }
//     }
//   }, [navigate]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);
    
//     // Demo login - accepts any email/password
//     // But we need to preserve the role from registration
//     setTimeout(() => {
//       // Check if user already exists in localStorage (from registration)
//       const existingUserStr = localStorage.getItem('user');
      
//       if (existingUserStr) {
//         // User already registered - use their existing role
//         const existingUser = JSON.parse(existingUserStr);
        
//         // For demo, just check if email matches (in real app, verify password too)
//         if (existingUser.email === email) {
//           localStorage.setItem('token', 'demo-token-' + Date.now());
//           localStorage.setItem('user', JSON.stringify(existingUser));
          
//           // Redirect based on role
//           if (existingUser.role === 'student') {
//             navigate('/student/dashboard');
//           } else if (existingUser.role === 'instructor') {
//             navigate('/instructor/dashboard');
//           } else if (existingUser.role === 'admin') {
//             navigate('/admin/dashboard');
//           }
//           setLoading(false);
//           return;
//         }
//       }
      
//       // New user login (demo mode) - default to student
//       if (email && password) {
//         const userData = {
//           id: Date.now(),
//           name: email.split('@')[0],
//           email: email,
//           role: 'student'  // Default role for new logins
//         };
        
//         localStorage.setItem('token', 'demo-token-' + Date.now());
//         localStorage.setItem('user', JSON.stringify(userData));
//         navigate('/student/dashboard');
//       } else {
//         setError('Please enter email and password');
//       }
//       setLoading(false);
//     }, 800);
//   };

//   // Demo accounts helper
//   const demoAccounts = [
//     { role: 'Student', email: 'student@lms.com', password: '123456' },
//     { role: 'Instructor', email: 'instructor@lms.com', password: '123456' },
//     { role: 'Admin', email: 'admin@lms.com', password: '123456' }
//   ];

//   const fillDemoAccount = (demoEmail, demoPassword) => {
//     setEmail(demoEmail);
//     setPassword(demoPassword);
//     setError('');
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       padding: '20px'
//     }}>
//       <div style={{
//         background: 'white',
//         padding: '40px',
//         borderRadius: '20px',
//         width: '100%',
//         maxWidth: '450px',
//         boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
//       }}>
//         <div style={{ textAlign: 'center', marginBottom: '30px' }}>
//           <div style={{
//             width: '60px',
//             height: '60px',
//             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//             borderRadius: '15px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             margin: '0 auto 15px',
//             fontSize: '30px'
//           }}>
//             🎓
//           </div>
//           <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px', color: '#1a202c' }}>
//             Welcome Back!
//           </h1>
//           <p style={{ color: '#718096', fontSize: '14px' }}>
//             Login to continue your learning journey
//           </p>
//         </div>

//         {/* Demo Accounts Helper */}
//         <div style={{
//           background: '#ebf8ff',
//           borderRadius: '12px',
//           padding: '15px',
//           marginBottom: '25px'
//         }}>
//           <p style={{ fontSize: '13px', fontWeight: '600', color: '#2c5282', marginBottom: '10px' }}>
//             Demo Accounts (click to auto-fill):
//           </p>
//           {demoAccounts.map((account, idx) => (
//             <button
//               key={idx}
//               onClick={() => fillDemoAccount(account.email, account.password)}
//               style={{
//                 display: 'block',
//                 width: '100%',
//                 textAlign: 'left',
//                 padding: '8px 12px',
//                 background: '#e6fffa',
//                 border: 'none',
//                 borderRadius: '8px',
//                 marginBottom: '8px',
//                 cursor: 'pointer',
//                 fontSize: '13px',
//                 color: '#234e52'
//               }}
//             >
//               {account.role === 'Student' && '🎓'} 
//               {account.role === 'Instructor' && '👨‍🏫'} 
//               {account.role === 'Admin' && '👑'} 
//               {account.role}: {account.email} / {account.password}
//             </button>
//           ))}
//         </div>
        
//         {error && (
//           <div style={{
//             background: '#fed7d7',
//             borderRadius: '10px',
//             padding: '12px',
//             marginBottom: '20px',
//             color: '#c53030',
//             fontSize: '14px',
//             textAlign: 'center'
//           }}>
//             ❌ {error}
//           </div>
//         )}
        
//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: '15px' }}>
//             <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#4a5568' }}>
//               Email Address
//             </label>
//             <input
//               type="email"
//               placeholder="you@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '2px solid #e2e8f0',
//                 borderRadius: '10px',
//                 fontSize: '14px',
//                 outline: 'none'
//               }}
//               required
//             />
//           </div>

//           <div style={{ marginBottom: '25px' }}>
//             <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#4a5568' }}>
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               style={{
//                 width: '100%',
//                 padding: '12px',
//                 border: '2px solid #e2e8f0',
//                 borderRadius: '10px',
//                 fontSize: '14px',
//                 outline: 'none'
//               }}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: '100%',
//               padding: '14px',
//               background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//               color: 'white',
//               border: 'none',
//               borderRadius: '10px',
//               fontSize: '16px',
//               fontWeight: '600',
//               cursor: 'pointer',
//               opacity: loading ? 0.7 : 1
//             }}
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>
        
//         <p style={{ textAlign: 'center', marginTop: '20px' }}>
//           Don't have an account? <Link to="/register" style={{ color: '#667eea', textDecoration: 'none' }}>Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// src/pages/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Call real login API
    const result = await login(email, password);

    if (result.success) {
      // Redirect based on role
      const user = result.user;
      if (user.role === 'student') {
        navigate('/student/dashboard');
      } else if (user.role === 'instructor') {
        navigate('/instructor/dashboard');
      } else if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  // Demo accounts for quick testing
  const demoAccounts = [
    { role: 'Student', email: 'student@test.com', password: '123456' },
    { role: 'Instructor', email: 'instructor@test.com', password: '123456' },
    { role: 'Admin', email: 'admin@lms.com', password: '123456' }
  ];

  const fillDemoAccount = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '450px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            fontSize: '30px'
          }}>
            🎓
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px', color: '#1a202c' }}>
            Welcome Back!
          </h1>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            Login to continue your learning journey
          </p>
        </div>

        {/* Demo Accounts Helper */}
        <div style={{
          background: '#ebf8ff',
          borderRadius: '12px',
          padding: '15px',
          marginBottom: '25px'
        }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#2c5282', marginBottom: '10px' }}>
            Demo Accounts (click to auto-fill):
          </p>
          {demoAccounts.map((account, idx) => (
            <button
              key={idx}
              onClick={() => fillDemoAccount(account.email, account.password)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '8px 12px',
                background: '#e6fffa',
                border: 'none',
                borderRadius: '8px',
                marginBottom: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                color: '#234e52'
              }}
            >
              {account.role === 'Student' && '🎓'} 
              {account.role === 'Instructor' && '👨‍🏫'} 
              {account.role === 'Admin' && '👑'} 
              {account.role}: {account.email} / {account.password}
            </button>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: '#fed7d7',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '20px',
            color: '#c53030',
            fontSize: '14px',
            textAlign: 'center'
          }}>
            ❌ {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#4a5568' }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '14px',
                outline: 'none'
              }}
              placeholder="you@example.com"
              required
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#4a5568' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #e2e8f0',
                borderRadius: '10px',
                fontSize: '14px',
                outline: 'none'
              }}
              placeholder="••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/register" style={{ color: '#667eea', textDecoration: 'none', fontSize: '14px' }}>
            Don't have an account? <strong>Register</strong>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;