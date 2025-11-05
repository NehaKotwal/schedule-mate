/**
 * Application-wide constants and configuration
 * Centralized location for all constant values used throughout the application
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
};

// Application Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  COURSES: '/courses',
  SCHEDULES: '/schedules',
  PROFILE: '/profile',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  LAST_SCHEDULE: 'last_schedule',
  PREFERENCES: 'preferences',
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You need to login to access this resource.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  CONFLICT: 'There was a conflict with the request.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unknown error occurred.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  REGISTER: 'Registration successful!',
  LOGOUT: 'Logged out successfully.',
  SCHEDULE_CREATED: 'Schedule created successfully!',
  SCHEDULE_UPDATED: 'Schedule updated successfully!',
  SCHEDULE_DELETED: 'Schedule deleted successfully!',
  COURSE_ADDED: 'Course added to schedule!',
  COURSE_REMOVED: 'Course removed from schedule!',
  PROFILE_UPDATED: 'Profile updated successfully!',
};

// Days of Week
export const DAYS_OF_WEEK = ['M', 'T', 'W', 'Th', 'F'];

export const DAYS_OF_WEEK_FULL = {
  M: 'Monday',
  T: 'Tuesday',
  W: 'Wednesday',
  Th: 'Thursday',
  F: 'Friday',
  S: 'Saturday',
  Su: 'Sunday',
};

// Quarters
export const QUARTERS = ['Winter', 'Spring', 'Summer', 'Fall'];

// Academic Years
export const ACADEMIC_YEARS = (() => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 1; i <= currentYear + 2; i++) {
    years.push(i);
  }
  return years;
})();

// Department Codes
export const DEPARTMENTS = [
  { code: 'CSE', name: 'Computer Science & Engineering' },
  { code: 'MATH', name: 'Mathematics' },
  { code: 'PHYS', name: 'Physics' },
  { code: 'CHEM', name: 'Chemistry' },
  { code: 'BIOL', name: 'Biology' },
  { code: 'EE', name: 'Electrical Engineering' },
  { code: 'ME', name: 'Mechanical Engineering' },
  { code: 'AMATH', name: 'Applied Mathematics' },
  { code: 'INFO', name: 'Informatics' },
  { code: 'STAT', name: 'Statistics' },
];

// Credit Limits
export const CREDIT_LIMITS = {
  MIN_CREDITS: 10,
  MAX_CREDITS: 18,
  WARNING_CREDITS: 15,
  RECOMMENDED_MIN: 12,
  RECOMMENDED_MAX: 16,
};

// Time Slots
export const TIME_SLOTS = [
  { start: '08:00', end: '09:00', label: '8:00 AM - 9:00 AM' },
  { start: '09:00', end: '10:00', label: '9:00 AM - 10:00 AM' },
  { start: '10:00', end: '11:00', label: '10:00 AM - 11:00 AM' },
  { start: '11:00', end: '12:00', label: '11:00 AM - 12:00 PM' },
  { start: '12:00', end: '13:00', label: '12:00 PM - 1:00 PM' },
  { start: '13:00', end: '14:00', label: '1:00 PM - 2:00 PM' },
  { start: '14:00', end: '15:00', label: '2:00 PM - 3:00 PM' },
  { start: '15:00', end: '16:00', label: '3:00 PM - 4:00 PM' },
  { start: '16:00', end: '17:00', label: '4:00 PM - 5:00 PM' },
  { start: '17:00', end: '18:00', label: '5:00 PM - 6:00 PM' },
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50, 100],
};

// Animation Durations (in milliseconds)
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  FADE_IN: 300,
  SLIDE_IN: 400,
  BOUNCE: 600,
};

// Breakpoints for Responsive Design
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  DESKTOP: 1024,
  LARGE_DESKTOP: 1440,
};

// Theme Colors
export const COLORS = {
  PRIMARY: '#4b2e83', // UW Purple
  SECONDARY: '#667eea',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#3b82f6',
  LIGHT: '#f8f9fa',
  DARK: '#1f2937',
  GRADIENT_START: '#667eea',
  GRADIENT_END: '#764ba2',
};

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  PASSWORD_MAX_LENGTH: 128,
  EMAIL_MAX_LENGTH: 255,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  SCHEDULE_NAME_MIN_LENGTH: 1,
  SCHEDULE_NAME_MAX_LENGTH: 100,
};

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'MM/DD/YYYY',
  LONG: 'MMMM DD, YYYY',
  TIME_12H: 'h:mm A',
  TIME_24H: 'HH:mm',
  DATETIME: 'MM/DD/YYYY h:mm A',
  ISO: 'YYYY-MM-DDTHH:mm:ss',
};

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf'],
};

// Search
export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
  DEBOUNCE_DELAY: 300, // milliseconds
  MAX_RESULTS: 50,
};

// Ratings
export const RATINGS = {
  MIN_RATING: 1,
  MAX_RATING: 5,
  DEFAULT_RATING: 3,
};

// Cache TTL (Time To Live in milliseconds)
export const CACHE_TTL = {
  COURSES: 5 * 60 * 1000, // 5 minutes
  SCHEDULES: 2 * 60 * 1000, // 2 minutes
  USER_DATA: 10 * 60 * 1000, // 10 minutes
  DEPARTMENTS: 60 * 60 * 1000, // 1 hour
};

// Feature Flags
export const FEATURES = {
  ENABLE_DARK_MODE: false,
  ENABLE_NOTIFICATIONS: false,
  ENABLE_ANALYTICS: false,
  ENABLE_FEEDBACK: false,
  ENABLE_EXPORT: false,
};

// Application Metadata
export const APP_INFO = {
  NAME: 'UW Course Planner',
  VERSION: '1.0.0',
  DESCRIPTION: 'Course scheduling application for University of Washington students',
  AUTHOR: 'Neha Kotwal',
  COPYRIGHT: `© ${new Date().getFullYear()} UW Course Planner`,
  GITHUB: 'https://github.com/NehaKotwal/UWPlanner',
};

// Regular Expressions
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  UW_EMAIL: /^[^\s@]+@uw\.edu$/i,
  COURSE_CODE: /^[A-Z]{2,5}\s?\d{3}[A-Z]?$/,
  PHONE: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
  URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  ME: '/auth/me',

  // Courses
  COURSES: '/courses',
  COURSE_DETAIL: (id) => `/courses/${id}`,
  COURSE_OFFERINGS: (id) => `/courses/${id}/offerings`,

  // Schedules
  SCHEDULES: '/schedules',
  SCHEDULE_DETAIL: (id) => `/schedules/${id}`,
  SCHEDULE_COURSES: (id) => `/schedules/${id}/courses`,
  SCHEDULE_COURSE_DELETE: (scheduleId, offeringId) =>
    `/schedules/${scheduleId}/courses/${offeringId}`,

  // Ratings
  RATINGS: '/ratings',
  RATING_DETAIL: (id) => `/ratings/${id}`,

  // Departments
  DEPARTMENTS: '/departments',
};

// HTTP Headers
export const HEADERS = {
  JSON: { 'Content-Type': 'application/json' },
  FORM_DATA: { 'Content-Type': 'multipart/form-data' },
  AUTH: (token) => ({ 'Authorization': `Bearer ${token}` }),
};

// Toast Notification Configuration
export const TOAST = {
  POSITION: 'top-right',
  AUTO_CLOSE: 3000, // milliseconds
  HIDE_PROGRESS_BAR: false,
  CLOSE_ON_CLICK: true,
  PAUSEON_HOVER: true,
  DRAGGABLE: true,
};

// Loading States
export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

// Sort Options
export const SORT_OPTIONS = {
  COURSES: [
    { value: 'code_asc', label: 'Course Code (A-Z)' },
    { value: 'code_desc', label: 'Course Code (Z-A)' },
    { value: 'credits_asc', label: 'Credits (Low to High)' },
    { value: 'credits_desc', label: 'Credits (High to Low)' },
    { value: 'title_asc', label: 'Title (A-Z)' },
    { value: 'title_desc', label: 'Title (Z-A)' },
  ],
  SCHEDULES: [
    { value: 'name_asc', label: 'Name (A-Z)' },
    { value: 'name_desc', label: 'Name (Z-A)' },
    { value: 'date_asc', label: 'Date Created (Oldest)' },
    { value: 'date_desc', label: 'Date Created (Newest)' },
  ],
};

// Filter Options
export const FILTER_OPTIONS = {
  CREDITS: [
    { value: 'all', label: 'All Credits' },
    { value: '1-3', label: '1-3 Credits' },
    { value: '4-5', label: '4-5 Credits' },
    { value: '6+', label: '6+ Credits' },
  ],
  DAYS: [
    { value: 'all', label: 'All Days' },
    { value: 'MWF', label: 'MWF' },
    { value: 'TTh', label: 'TTh' },
    { value: 'MW', label: 'MW' },
  ],
  TIME: [
    { value: 'all', label: 'All Times' },
    { value: 'morning', label: 'Morning (8AM-12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM-5PM)' },
    { value: 'evening', label: 'Evening (5PM+)' },
  ],
};

export default {
  API_CONFIG,
  ROUTES,
  STORAGE_KEYS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  DAYS_OF_WEEK,
  DAYS_OF_WEEK_FULL,
  QUARTERS,
  ACADEMIC_YEARS,
  DEPARTMENTS,
  CREDIT_LIMITS,
  TIME_SLOTS,
  PAGINATION,
  ANIMATION,
  BREAKPOINTS,
  COLORS,
  VALIDATION,
  DATE_FORMATS,
  FILE_UPLOAD,
  SEARCH,
  RATINGS,
  CACHE_TTL,
  FEATURES,
  APP_INFO,
  REGEX,
  API_ENDPOINTS,
  HEADERS,
  TOAST,
  LOADING_STATES,
  SORT_OPTIONS,
  FILTER_OPTIONS,
};
