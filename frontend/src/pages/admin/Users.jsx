// src/pages/admin/Users.jsx
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';

const AdminUsers = () => {
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(darkMode);
    
    // Mock users data
    const mockUsers = [
      { id: 1, name: 'John Student', email: 'john@student.com', role: 'student', status: 'active', enrolled: 3, joined: '2024-01-15' },
      { id: 2, name: 'Sarah Instructor', email: 'sarah@instructor.com', role: 'instructor', status: 'active', courses: 4, joined: '2024-01-10' },
      { id: 3, name: 'Admin User', email: 'admin@lms.com', role: 'admin', status: 'active', joined: '2024-01-01' },
      { id: 4, name: 'Mike Johnson', email: 'mike@student.com', role: 'student', status: 'active', enrolled: 2, joined: '2024-02-20' },
      { id: 5, name: 'Emily Davis', email: 'emily@instructor.com', role: 'instructor', status: 'pending', courses: 1, joined: '2024-03-01' },
    ];
    setUsers(mockUsers);
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRoleChange = (userId, newRole) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
    alert(`User role updated to ${newRole}`);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
      alert('User deleted successfully');
    }
  };

  const getRoleBadge = (role) => {
    const colors = {
      student: { bg: '#48bb7820', color: '#48bb78', label: 'Student' },
      instructor: { bg: '#667eea20', color: '#667eea', label: 'Instructor' },
      admin: { bg: '#9f7aea20', color: '#9f7aea', label: 'Admin' }
    };
    return colors[role] || colors.student;
  };

  return (
    <AdminLayout>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '10px', color: isDark ? 'white' : '#1a202c' }}>
          User Management
        </h1>
        <p style={{ color: '#718096' }}>Manage all users on the platform</p>
      </div>

      {/* Search and Filter */}
      <div style={{ marginBottom: '24px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            maxWidth: '400px',
            padding: '12px',
            border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
            borderRadius: '10px',
            background: isDark ? '#0f3460' : 'white',
            color: isDark ? 'white' : '#1a202c'
          }}
        />
        <button style={{
          padding: '12px 24px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}>
          + Add New User
        </button>
      </div>

      {/* Users Table */}
      <div style={{
        background: isDark ? '#16213e' : 'white',
        borderRadius: '12px',
        overflow: 'auto',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead style={{ background: isDark ? '#0f3460' : '#f7fafc' }}>
            <tr>
              <th style={{ padding: '15px', textAlign: 'left' }}>User</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Role</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Joined</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => {
              const roleBadge = getRoleBadge(user.role);
              return (
                <tr key={user.id} style={{ borderBottom: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}` }}>
                  <td style={{ padding: '15px' }}>
                    <div>
                      <p style={{ fontWeight: '500', color: isDark ? 'white' : '#1a202c' }}>{user.name}</p>
                      <p style={{ fontSize: '12px', color: '#718096' }}>
                        {user.role === 'student' ? `${user.enrolled} courses enrolled` : 
                         user.role === 'instructor' ? `${user.courses} courses` : 'Administrator'}
                      </p>
                    </div>
                  </td>
                  <td style={{ padding: '15px', color: '#718096' }}>{user.email}</td>
                  <td style={{ padding: '15px' }}>
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      style={{
                        padding: '6px 12px',
                        border: `1px solid ${isDark ? '#0f3460' : '#e2e8f0'}`,
                        borderRadius: '6px',
                        background: isDark ? '#0f3460' : 'white',
                        color: isDark ? 'white' : '#1a202c',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="student">Student</option>
                      <option value="instructor">Instructor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td style={{ padding: '15px' }}>
                    <span style={{
                      padding: '4px 12px',
                      background: user.status === 'active' ? '#48bb7820' : '#ed893620',
                      color: user.status === 'active' ? '#48bb78' : '#ed8936',
                      borderRadius: '20px',
                      fontSize: '12px'
                    }}>
                      {user.status === 'active' ? 'Active' : 'Pending'}
                    </span>
                  </td>
                  <td style={{ padding: '15px', color: '#718096' }}>{user.joined}</td>
                  <td style={{ padding: '15px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        style={{
                          padding: '6px 12px',
                          background: '#e53e3e',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredUsers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: '#718096' }}>No users found</p>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminUsers;