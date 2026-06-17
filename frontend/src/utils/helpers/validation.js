// src/utils/helpers/validation.js
import { EMAIL_REGEX, PASSWORD_MIN_LENGTH } from '../constants/app.constants';

export const validateEmail = (email) => {
  return EMAIL_REGEX.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= PASSWORD_MIN_LENGTH;
};

export const validateConfirmPassword = (password, confirmPassword) => {
  return password === confirmPassword;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const formatError = (error) => {
  if (typeof error === 'string') return error;
  return error?.response?.data?.message || error?.message || 'An error occurred';
};
