// src/components/forms/RegisterForm.jsx
import React, { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { validateEmail, validatePassword, validateName } from '../../utils/helpers';

const RegisterForm = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!validateName(formData.name)) {
      newErrors.name = 'Please enter a valid name (min 2 characters)';
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        type="text"
        placeholder="John Doe"
        label="Full Name"
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        error={errors.name}
        icon="👤"
        required
      />

      <Input
        type="email"
        placeholder="your@email.com"
        label="Email Address"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        error={errors.email}
        icon="📧"
        required
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">I want to join as</label>
        <select
          value={formData.role}
          onChange={(e) => handleChange('role', e.target.value)}
          className="px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
        >
          <option value="student">📚 Student - I want to learn</option>
          <option value="instructor">👨‍🏫 Instructor - I want to teach</option>
        </select>
      </div>

      <Input
        type="password"
        placeholder="Min. 6 characters"
        label="Password"
        value={formData.password}
        onChange={(e) => handleChange('password', e.target.value)}
        error={errors.password}
        icon="🔒"
        required
      />

      <Input
        type="password"
        placeholder="Confirm password"
        label="Confirm Password"
        value={formData.confirmPassword}
        onChange={(e) => handleChange('confirmPassword', e.target.value)}
        error={errors.confirmPassword}
        icon="🔒"
        required
      />

      <Button
        type="submit"
        fullWidth
        size="lg"
        isLoading={isLoading}
      >
        Create Account
      </Button>
    </form>
  );
};

export default RegisterForm;
