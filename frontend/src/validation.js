/**
 * Form validation functions
 * Provides comprehensive validation for user inputs throughout the application
 */

import { VALIDATION, REGEX } from './constants';

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {Object} Validation result with isValid and error message
 */
export const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return { isValid: false, error: 'Email is required' };
  }

  if (email.length > VALIDATION.EMAIL_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Email must be less than ${VALIDATION.EMAIL_MAX_LENGTH} characters`,
    };
  }

  if (!REGEX.EMAIL.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate UW email format
 * @param {string} email - Email address to validate
 * @returns {Object} Validation result
 */
export const validateUWEmail = (email) => {
  const emailValidation = validateEmail(email);
  if (!emailValidation.isValid) {
    return emailValidation;
  }

  if (!REGEX.UW_EMAIL.test(email)) {
    return {
      isValid: false,
      error: 'Please use a valid UW email address (@uw.edu)',
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
export const validatePassword = (password) => {
  if (!password || password.length === 0) {
    return { isValid: false, error: 'Password is required' };
  }

  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`,
    };
  }

  if (password.length > VALIDATION.PASSWORD_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Password must be less than ${VALIDATION.PASSWORD_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate password confirmation
 * @param {string} password - Original password
 * @param {string} confirmPassword - Confirmation password
 * @returns {Object} Validation result
 */
export const validatePasswordConfirmation = (password, confirmPassword) => {
  if (!confirmPassword || confirmPassword.length === 0) {
    return { isValid: false, error: 'Please confirm your password' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate name (first name, last name)
 * @param {string} name - Name to validate
 * @param {string} fieldName - Name of the field (for error messages)
 * @returns {Object} Validation result
 */
export const validateName = (name, fieldName = 'Name') => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (name.length < VALIDATION.NAME_MIN_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${VALIDATION.NAME_MIN_LENGTH} characters`,
    };
  }

  if (name.length > VALIDATION.NAME_MAX_LENGTH) {
    return {
      isValid: false,
      error: `${fieldName} must be less than ${VALIDATION.NAME_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate schedule name
 * @param {string} name - Schedule name to validate
 * @returns {Object} Validation result
 */
export const validateScheduleName = (name) => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: 'Schedule name is required' };
  }

  if (name.length < VALIDATION.SCHEDULE_NAME_MIN_LENGTH) {
    return {
      isValid: false,
      error: `Schedule name must be at least ${VALIDATION.SCHEDULE_NAME_MIN_LENGTH} character`,
    };
  }

  if (name.length > VALIDATION.SCHEDULE_NAME_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Schedule name must be less than ${VALIDATION.SCHEDULE_NAME_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate course code format
 * @param {string} code - Course code to validate
 * @returns {Object} Validation result
 */
export const validateCourseCode = (code) => {
  if (!code || code.trim().length === 0) {
    return { isValid: false, error: 'Course code is required' };
  }

  if (!REGEX.COURSE_CODE.test(code)) {
    return {
      isValid: false,
      error: 'Please enter a valid course code (e.g., CSE 142)',
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {Object} Validation result
 */
export const validatePhone = (phone) => {
  if (!phone || phone.trim().length === 0) {
    return { isValid: false, error: 'Phone number is required' };
  }

  if (!REGEX.PHONE.test(phone)) {
    return {
      isValid: false,
      error: 'Please enter a valid phone number',
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {Object} Validation result
 */
export const validateURL = (url) => {
  if (!url || url.trim().length === 0) {
    return { isValid: false, error: 'URL is required' };
  }

  if (!REGEX.URL.test(url)) {
    return {
      isValid: false,
      error: 'Please enter a valid URL',
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate required field
 * @param {*} value - Value to validate
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateRequired = (value, fieldName = 'This field') => {
  if (value === null || value === undefined) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (typeof value === 'string' && value.trim().length === 0) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (Array.isArray(value) && value.length === 0) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true, error: null };
};

/**
 * Validate number range
 * @param {number} value - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateNumberRange = (value, min, max, fieldName = 'Value') => {
  if (value === null || value === undefined) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  const num = Number(value);

  if (isNaN(num)) {
    return { isValid: false, error: `${fieldName} must be a number` };
  }

  if (num < min || num > max) {
    return {
      isValid: false,
      error: `${fieldName} must be between ${min} and ${max}`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate file upload
 * @param {File} file - File to validate
 * @param {Array} allowedTypes - Allowed MIME types
 * @param {number} maxSize - Maximum file size in bytes
 * @returns {Object} Validation result
 */
export const validateFile = (file, allowedTypes, maxSize) => {
  if (!file) {
    return { isValid: false, error: 'Please select a file' };
  }

  if (allowedTypes && !allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: 'File type not allowed',
    };
  }

  if (maxSize && file.size > maxSize) {
    const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(2);
    return {
      isValid: false,
      error: `File size must be less than ${maxSizeMB}MB`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate date format
 * @param {string|Date} date - Date to validate
 * @returns {Object} Validation result
 */
export const validateDate = (date) => {
  if (!date) {
    return { isValid: false, error: 'Date is required' };
  }

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) {
    return { isValid: false, error: 'Invalid date format' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate date range
 * @param {string|Date} startDate - Start date
 * @param {string|Date} endDate - End date
 * @returns {Object} Validation result
 */
export const validateDateRange = (startDate, endDate) => {
  const startValidation = validateDate(startDate);
  if (!startValidation.isValid) {
    return { isValid: false, error: 'Invalid start date' };
  }

  const endValidation = validateDate(endDate);
  if (!endValidation.isValid) {
    return { isValid: false, error: 'Invalid end date' };
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start > end) {
    return { isValid: false, error: 'End date must be after start date' };
  }

  return { isValid: true, error: null };
};

/**
 * Validate array length
 * @param {Array} arr - Array to validate
 * @param {number} min - Minimum length
 * @param {number} max - Maximum length
 * @param {string} fieldName - Name of the field
 * @returns {Object} Validation result
 */
export const validateArrayLength = (arr, min, max, fieldName = 'Items') => {
  if (!Array.isArray(arr)) {
    return { isValid: false, error: `${fieldName} must be an array` };
  }

  if (arr.length < min) {
    return {
      isValid: false,
      error: `You must select at least ${min} ${fieldName.toLowerCase()}`,
    };
  }

  if (max && arr.length > max) {
    return {
      isValid: false,
      error: `You can select at most ${max} ${fieldName.toLowerCase()}`,
    };
  }

  return { isValid: true, error: null };
};

/**
 * Validate login form
 * @param {Object} formData - Form data with email and password
 * @returns {Object} Validation result with errors object
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Validate registration form
 * @param {Object} formData - Form data
 * @returns {Object} Validation result with errors object
 */
export const validateRegistrationForm = (formData) => {
  const errors = {};

  const emailValidation = validateUWEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  const passwordValidation = validatePassword(formData.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  const confirmPasswordValidation = validatePasswordConfirmation(
    formData.password,
    formData.confirmPassword
  );
  if (!confirmPasswordValidation.isValid) {
    errors.confirmPassword = confirmPasswordValidation.error;
  }

  const firstNameValidation = validateName(formData.firstName, 'First name');
  if (!firstNameValidation.isValid) {
    errors.firstName = firstNameValidation.error;
  }

  const lastNameValidation = validateName(formData.lastName, 'Last name');
  if (!lastNameValidation.isValid) {
    errors.lastName = lastNameValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Sanitize string input (remove HTML tags)
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeInput = (input) => {
  if (!input || typeof input !== 'string') return input;

  // Remove HTML tags
  return input.replace(/<[^>]*>/g, '');
};

/**
 * Validate and sanitize form input
 * @param {string} input - Input to validate and sanitize
 * @param {Function} validator - Validation function
 * @returns {Object} Validation result with sanitized value
 */
export const validateAndSanitize = (input, validator) => {
  const sanitized = sanitizeInput(input);
  const validation = validator(sanitized);

  return {
    ...validation,
    value: sanitized,
  };
};

export default {
  validateEmail,
  validateUWEmail,
  validatePassword,
  validatePasswordConfirmation,
  validateName,
  validateScheduleName,
  validateCourseCode,
  validatePhone,
  validateURL,
  validateRequired,
  validateNumberRange,
  validateFile,
  validateDate,
  validateDateRange,
  validateArrayLength,
  validateLoginForm,
  validateRegistrationForm,
  sanitizeInput,
  validateAndSanitize,
};
