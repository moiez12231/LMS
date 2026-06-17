// src/routes/index.jsx
import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import StudentCourses from '../pages/student/Courses';
import StudentCourseDetail from '../pages/student/CourseDetail';
import StudentAssignments from '../pages/student/Assignments';
import StudentProfile from '../pages/student/Profile';

// Instructor Pages
import InstructorDashboard from '../pages/instructor/Dashboard';
import InstructorCourses from '../pages/instructor/InstructorCourses';
import CreateCourse from '../pages/instructor/CreateCourse';
import InstructorStudents from '../pages/instructor/Students';
import GradeAssignments from '../pages/instructor/GradeAssignments';
import InstructorProfile from '../pages/instructor/Profile';


// Add these imports after other imports
import AdminDashboard from '../pages/admin/Dashboard';
import AdminUsers from '../pages/admin/Users';
import AdminCourses from '../pages/admin/Courses';
import AdminApprovals from '../pages/admin/Approvals';
import AdminAnalytics from '../pages/admin/Analytics';
import AdminSettings from '../pages/admin/Settings';


// Simple auth check
const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

const getUserRole = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr).role;
  } catch {
    return null;
  }
};

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  
  const userRole = getUserRole();
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    if (userRole === 'student') return <Navigate to="/student/dashboard" replace />;
    if (userRole === 'instructor') return <Navigate to="/instructor/dashboard" replace />;
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Student Routes */}
      <Route path="/student/dashboard" element={
        <PrivateRoute allowedRoles={['student']}><StudentDashboard /></PrivateRoute>
      } />
      <Route path="/student/courses" element={
        <PrivateRoute allowedRoles={['student']}><StudentCourses /></PrivateRoute>
      } />
      <Route path="/student/courses/:id" element={
        <PrivateRoute allowedRoles={['student']}><StudentCourseDetail /></PrivateRoute>
      } />
      <Route path="/student/assignments" element={
        <PrivateRoute allowedRoles={['student']}><StudentAssignments /></PrivateRoute>
      } />
      <Route path="/student/profile" element={
        <PrivateRoute allowedRoles={['student']}><StudentProfile /></PrivateRoute>
      } />
      
      {/* Instructor Routes */}
      <Route path="/instructor/dashboard" element={
        <PrivateRoute allowedRoles={['instructor']}><InstructorDashboard /></PrivateRoute>
      } />
      <Route path="/instructor/courses" element={
        <PrivateRoute allowedRoles={['instructor']}><InstructorCourses /></PrivateRoute>
      } />
      <Route path="/instructor/courses/create" element={
        <PrivateRoute allowedRoles={['instructor']}><CreateCourse /></PrivateRoute>
      } />
      <Route path="/instructor/students" element={
        <PrivateRoute allowedRoles={['instructor']}><InstructorStudents /></PrivateRoute>
      } />
      <Route path="/instructor/assignments" element={
        <PrivateRoute allowedRoles={['instructor']}><GradeAssignments /></PrivateRoute>
      } />
      <Route path="/instructor/profile" element={
        <PrivateRoute allowedRoles={['instructor']}><InstructorProfile /></PrivateRoute>
      } />
      



      // Add these routes before the default route
<Route path="/admin/dashboard" element={
  <PrivateRoute allowedRoles={['admin']}><AdminDashboard /></PrivateRoute>
} />
<Route path="/admin/users" element={
  <PrivateRoute allowedRoles={['admin']}><AdminUsers /></PrivateRoute>
} />
<Route path="/admin/courses" element={
  <PrivateRoute allowedRoles={['admin']}><AdminCourses /></PrivateRoute>
} />
<Route path="/admin/approvals" element={
  <PrivateRoute allowedRoles={['admin']}><AdminApprovals /></PrivateRoute>
} />
<Route path="/admin/analytics" element={
  <PrivateRoute allowedRoles={['admin']}><AdminAnalytics /></PrivateRoute>
} />
<Route path="/admin/settings" element={
  <PrivateRoute allowedRoles={['admin']}><AdminSettings /></PrivateRoute>
} />



      {/* Default */}
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;