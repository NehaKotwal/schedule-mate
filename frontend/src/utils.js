/**
 * Utility functions for the UW Course Planner application
 * These functions provide common operations used throughout the app
 */

/**
 * Format time string from 24-hour format to 12-hour format with AM/PM
 * @param {string} time - Time in HH:MM format
 * @returns {string} Formatted time string
 */
export const formatTime = (time) => {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minutes} ${ampm}`;
};

/**
 * Parse day of week abbreviations into full day names
 * @param {string} dayString - Day abbreviation string (e.g., "MWF", "TTh")
 * @returns {string[]} Array of full day names
 */
export const parseDays = (dayString) => {
  if (!dayString) return [];

  const dayMap = {
    'M': 'Monday',
    'T': 'Tuesday',
    'W': 'Wednesday',
    'Th': 'Thursday',
    'F': 'Friday'
  };

  const days = [];
  let i = 0;
  while (i < dayString.length) {
    if (i < dayString.length - 1 && dayString.substring(i, i + 2) === 'Th') {
      days.push(dayMap['Th']);
      i += 2;
    } else {
      days.push(dayMap[dayString[i]]);
      i += 1;
    }
  }
  return days;
};

/**
 * Get display string for days of week
 * @param {string} dayString - Day abbreviation string
 * @returns {string} Formatted day string
 */
export const formatDays = (dayString) => {
  return parseDays(dayString).join(', ');
};

/**
 * Calculate total credits for a list of courses
 * @param {Array} courses - Array of course objects with credits property
 * @returns {number} Total credits
 */
export const calculateTotalCredits = (courses) => {
  if (!courses || courses.length === 0) return 0;
  return courses.reduce((total, course) => total + (course.credits || 0), 0);
};

/**
 * Check if a course section is full
 * @param {Object} offering - Course offering object
 * @returns {boolean} True if section is full
 */
export const isSectionFull = (offering) => {
  if (!offering || !offering.capacity) return false;
  return offering.enrolled >= offering.capacity;
};

/**
 * Get availability status for a course section
 * @param {Object} offering - Course offering object
 * @returns {Object} Object with status and message
 */
export const getAvailabilityStatus = (offering) => {
  if (!offering) return { status: 'unknown', message: 'Unknown' };

  const available = offering.capacity - offering.enrolled;
  const percentage = (available / offering.capacity) * 100;

  if (percentage === 0) {
    return { status: 'full', message: 'Full' };
  } else if (percentage <= 10) {
    return { status: 'low', message: `Only ${available} seats left` };
  } else if (percentage <= 30) {
    return { status: 'medium', message: `${available} seats available` };
  } else {
    return { status: 'high', message: `${available} seats available` };
  }
};

/**
 * Sort courses by code (e.g., CSE 142, CSE 143, MATH 126)
 * @param {Array} courses - Array of course objects
 * @returns {Array} Sorted array of courses
 */
export const sortCoursesByCode = (courses) => {
  if (!courses) return [];
  return [...courses].sort((a, b) => {
    const aCode = a.code || '';
    const bCode = b.code || '';
    return aCode.localeCompare(bCode);
  });
};

/**
 * Filter courses by department
 * @param {Array} courses - Array of course objects
 * @param {string} department - Department code (e.g., "CSE", "MATH")
 * @returns {Array} Filtered array of courses
 */
export const filterCoursesByDepartment = (courses, department) => {
  if (!courses || !department) return courses;
  return courses.filter(course => course.code.startsWith(department));
};

/**
 * Search courses by title or code
 * @param {Array} courses - Array of course objects
 * @param {string} query - Search query
 * @returns {Array} Filtered array of courses
 */
export const searchCourses = (courses, query) => {
  if (!courses || !query) return courses;
  const lowerQuery = query.toLowerCase();
  return courses.filter(course =>
    (course.code && course.code.toLowerCase().includes(lowerQuery)) ||
    (course.title && course.title.toLowerCase().includes(lowerQuery)) ||
    (course.description && course.description.toLowerCase().includes(lowerQuery))
  );
};

/**
 * Group offerings by time slot
 * @param {Array} offerings - Array of course offerings
 * @returns {Object} Offerings grouped by time slot
 */
export const groupOfferingsByTime = (offerings) => {
  if (!offerings) return {};

  return offerings.reduce((groups, offering) => {
    const timeKey = `${offering.day_of_week} ${offering.start_time}-${offering.end_time}`;
    if (!groups[timeKey]) {
      groups[timeKey] = [];
    }
    groups[timeKey].push(offering);
    return groups;
  }, {});
};

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is valid
 */
export const isValidEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate UW email (must end with uw.edu)
 * @param {string} email - Email address to validate
 * @returns {boolean} True if email is a valid UW email
 */
export const isValidUWEmail = (email) => {
  if (!email) return false;
  return isValidEmail(email) && email.toLowerCase().endsWith('@uw.edu');
};

/**
 * Get current quarter based on date
 * @returns {string} Current quarter (e.g., "Winter 2025")
 */
export const getCurrentQuarter = () => {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const year = now.getFullYear();

  if (month >= 1 && month <= 3) {
    return `Winter ${year}`;
  } else if (month >= 4 && month <= 6) {
    return `Spring ${year}`;
  } else if (month >= 7 && month <= 9) {
    return `Summer ${year}`;
  } else {
    return `Fall ${year}`;
  }
};

/**
 * Format quarter and year for display
 * @param {string} quarter - Quarter name
 * @param {number} year - Year
 * @returns {string} Formatted quarter string
 */
export const formatQuarter = (quarter, year) => {
  if (!quarter && !year) return getCurrentQuarter();
  if (!year) return quarter;
  if (!quarter) return year.toString();
  return `${quarter} ${year}`;
};

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Debounce function to limit rate of function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function to limit rate of function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Format error message for display
 * @param {Error|string} error - Error object or string
 * @returns {string} Formatted error message
 */
export const formatErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred';

  if (typeof error === 'string') return error;

  if (error.response && error.response.data) {
    return error.response.data.error || error.response.data.message || 'An error occurred';
  }

  return error.message || 'An error occurred';
};

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncate string to specified length
 * @param {string} str - String to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated string
 */
export const truncate = (str, length) => {
  if (!str || str.length <= length) return str;
  return str.substring(0, length) + '...';
};

/**
 * Check if two objects are equal
 * @param {Object} obj1 - First object
 * @param {Object} obj2 - Second object
 * @returns {boolean} True if objects are equal
 */
export const isEqual = (obj1, obj2) => {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
};

/**
 * Get unique values from array
 * @param {Array} arr - Input array
 * @returns {Array} Array with unique values
 */
export const getUnique = (arr) => {
  return [...new Set(arr)];
};

/**
 * Group array of objects by key
 * @param {Array} arr - Array of objects
 * @param {string} key - Key to group by
 * @returns {Object} Grouped object
 */
export const groupBy = (arr, key) => {
  if (!arr || !key) return {};
  return arr.reduce((groups, item) => {
    const groupKey = item[key];
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(item);
    return groups;
  }, {});
};

/**
 * Check if value is empty (null, undefined, empty string, empty array, empty object)
 * @param {*} value - Value to check
 * @returns {boolean} True if value is empty
 */
export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};
