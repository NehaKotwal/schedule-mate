/**
 * Local Storage Management Utilities
 * Provides safe and convenient methods for working with browser localStorage
 * Handles serialization, deserialization, and error handling
 */

import { STORAGE_KEYS } from './constants';

/**
 * Check if localStorage is available
 * @returns {boolean} True if localStorage is available
 */
export const isLocalStorageAvailable = () => {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * Get item from localStorage
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if key doesn't exist
 * @returns {*} Stored value or default value
 */
export const getItem = (key, defaultValue = null) => {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage is not available');
    return defaultValue;
  }

  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error getting item from localStorage: ${key}`, error);
    return defaultValue;
  }
};

/**
 * Set item in localStorage
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @returns {boolean} True if successful
 */
export const setItem = (key, value) => {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage is not available');
    return false;
  }

  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    console.error(`Error setting item in localStorage: ${key}`, error);
    return false;
  }
};

/**
 * Remove item from localStorage
 * @param {string} key - Storage key
 * @returns {boolean} True if successful
 */
export const removeItem = (key) => {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage is not available');
    return false;
  }

  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing item from localStorage: ${key}`, error);
    return false;
  }
};

/**
 * Clear all items from localStorage
 * @returns {boolean} True if successful
 */
export const clear = () => {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage is not available');
    return false;
  }

  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing localStorage', error);
    return false;
  }
};

/**
 * Get all keys from localStorage
 * @returns {string[]} Array of storage keys
 */
export const getAllKeys = () => {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage is not available');
    return [];
  }

  try {
    return Object.keys(localStorage);
  } catch (error) {
    console.error('Error getting all keys from localStorage', error);
    return [];
  }
};

/**
 * Check if key exists in localStorage
 * @param {string} key - Storage key
 * @returns {boolean} True if key exists
 */
export const hasItem = (key) => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    return localStorage.getItem(key) !== null;
  } catch (error) {
    console.error(`Error checking if item exists in localStorage: ${key}`, error);
    return false;
  }
};

/**
 * Get multiple items from localStorage
 * @param {string[]} keys - Array of storage keys
 * @returns {Object} Object with key-value pairs
 */
export const getMultiple = (keys) => {
  const result = {};
  keys.forEach((key) => {
    result[key] = getItem(key);
  });
  return result;
};

/**
 * Set multiple items in localStorage
 * @param {Object} items - Object with key-value pairs
 * @returns {boolean} True if all items were set successfully
 */
export const setMultiple = (items) => {
  let success = true;
  Object.entries(items).forEach(([key, value]) => {
    if (!setItem(key, value)) {
      success = false;
    }
  });
  return success;
};

/**
 * Remove multiple items from localStorage
 * @param {string[]} keys - Array of storage keys
 * @returns {boolean} True if all items were removed successfully
 */
export const removeMultiple = (keys) => {
  let success = true;
  keys.forEach((key) => {
    if (!removeItem(key)) {
      success = false;
    }
  });
  return success;
};

/**
 * Get access token from localStorage
 * @returns {string|null} Access token or null
 */
export const getAccessToken = () => {
  return getItem(STORAGE_KEYS.ACCESS_TOKEN);
};

/**
 * Set access token in localStorage
 * @param {string} token - Access token
 * @returns {boolean} True if successful
 */
export const setAccessToken = (token) => {
  return setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
};

/**
 * Remove access token from localStorage
 * @returns {boolean} True if successful
 */
export const removeAccessToken = () => {
  return removeItem(STORAGE_KEYS.ACCESS_TOKEN);
};

/**
 * Get refresh token from localStorage
 * @returns {string|null} Refresh token or null
 */
export const getRefreshToken = () => {
  return getItem(STORAGE_KEYS.REFRESH_TOKEN);
};

/**
 * Set refresh token in localStorage
 * @param {string} token - Refresh token
 * @returns {boolean} True if successful
 */
export const setRefreshToken = (token) => {
  return setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
};

/**
 * Remove refresh token from localStorage
 * @returns {boolean} True if successful
 */
export const removeRefreshToken = () => {
  return removeItem(STORAGE_KEYS.REFRESH_TOKEN);
};

/**
 * Get user data from localStorage
 * @returns {Object|null} User data or null
 */
export const getUserData = () => {
  return getItem(STORAGE_KEYS.USER_DATA);
};

/**
 * Set user data in localStorage
 * @param {Object} userData - User data object
 * @returns {boolean} True if successful
 */
export const setUserData = (userData) => {
  return setItem(STORAGE_KEYS.USER_DATA, userData);
};

/**
 * Remove user data from localStorage
 * @returns {boolean} True if successful
 */
export const removeUserData = () => {
  return removeItem(STORAGE_KEYS.USER_DATA);
};

/**
 * Clear all authentication data
 * @returns {boolean} True if successful
 */
export const clearAuthData = () => {
  return removeMultiple([
    STORAGE_KEYS.ACCESS_TOKEN,
    STORAGE_KEYS.REFRESH_TOKEN,
    STORAGE_KEYS.USER_DATA,
  ]);
};

/**
 * Get theme preference from localStorage
 * @returns {string} Theme preference ('light' or 'dark')
 */
export const getTheme = () => {
  return getItem(STORAGE_KEYS.THEME, 'light');
};

/**
 * Set theme preference in localStorage
 * @param {string} theme - Theme name ('light' or 'dark')
 * @returns {boolean} True if successful
 */
export const setTheme = (theme) => {
  return setItem(STORAGE_KEYS.THEME, theme);
};

/**
 * Get language preference from localStorage
 * @returns {string} Language code
 */
export const getLanguage = () => {
  return getItem(STORAGE_KEYS.LANGUAGE, 'en');
};

/**
 * Set language preference in localStorage
 * @param {string} language - Language code
 * @returns {boolean} True if successful
 */
export const setLanguage = (language) => {
  return setItem(STORAGE_KEYS.LANGUAGE, language);
};

/**
 * Get last accessed schedule ID from localStorage
 * @returns {number|null} Schedule ID or null
 */
export const getLastSchedule = () => {
  return getItem(STORAGE_KEYS.LAST_SCHEDULE);
};

/**
 * Set last accessed schedule ID in localStorage
 * @param {number} scheduleId - Schedule ID
 * @returns {boolean} True if successful
 */
export const setLastSchedule = (scheduleId) => {
  return setItem(STORAGE_KEYS.LAST_SCHEDULE, scheduleId);
};

/**
 * Get user preferences from localStorage
 * @returns {Object} User preferences object
 */
export const getPreferences = () => {
  return getItem(STORAGE_KEYS.PREFERENCES, {});
};

/**
 * Set user preferences in localStorage
 * @param {Object} preferences - Preferences object
 * @returns {boolean} True if successful
 */
export const setPreferences = (preferences) => {
  return setItem(STORAGE_KEYS.PREFERENCES, preferences);
};

/**
 * Update a single preference
 * @param {string} key - Preference key
 * @param {*} value - Preference value
 * @returns {boolean} True if successful
 */
export const updatePreference = (key, value) => {
  const preferences = getPreferences();
  preferences[key] = value;
  return setPreferences(preferences);
};

/**
 * Get storage size in bytes
 * @returns {number} Storage size in bytes
 */
export const getStorageSize = () => {
  if (!isLocalStorageAvailable()) {
    return 0;
  }

  try {
    let size = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        size += localStorage[key].length + key.length;
      }
    }
    return size;
  } catch (error) {
    console.error('Error calculating storage size', error);
    return 0;
  }
};

/**
 * Get storage size in human-readable format
 * @returns {string} Storage size (e.g., "2.5 KB")
 */
export const getStorageSizeFormatted = () => {
  const size = getStorageSize();

  if (size === 0) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.floor(Math.log(size) / Math.log(1024));
  const value = (size / Math.pow(1024, index)).toFixed(2);

  return `${value} ${units[index]}`;
};

/**
 * Check if storage is near quota limit
 * @param {number} threshold - Threshold percentage (0-100)
 * @returns {boolean} True if storage is near limit
 */
export const isStorageNearLimit = (threshold = 80) => {
  const maxSize = 5 * 1024 * 1024; // Assume 5MB limit
  const currentSize = getStorageSize();
  const percentage = (currentSize / maxSize) * 100;
  return percentage >= threshold;
};

/**
 * Export all localStorage data
 * @returns {Object} All localStorage data
 */
export const exportData = () => {
  if (!isLocalStorageAvailable()) {
    return {};
  }

  try {
    const data = {};
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        data[key] = getItem(key);
      }
    }
    return data;
  } catch (error) {
    console.error('Error exporting localStorage data', error);
    return {};
  }
};

/**
 * Import data into localStorage
 * @param {Object} data - Data to import
 * @param {boolean} clearExisting - Whether to clear existing data first
 * @returns {boolean} True if successful
 */
export const importData = (data, clearExisting = false) => {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    if (clearExisting) {
      clear();
    }

    Object.entries(data).forEach(([key, value]) => {
      setItem(key, value);
    });

    return true;
  } catch (error) {
    console.error('Error importing data to localStorage', error);
    return false;
  }
};

/**
 * Set item with expiration time
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 * @param {number} expirationMs - Expiration time in milliseconds
 * @returns {boolean} True if successful
 */
export const setItemWithExpiration = (key, value, expirationMs) => {
  const now = new Date();
  const item = {
    value: value,
    expiry: now.getTime() + expirationMs,
  };
  return setItem(key, item);
};

/**
 * Get item with expiration check
 * @param {string} key - Storage key
 * @returns {*} Stored value or null if expired
 */
export const getItemWithExpiration = (key) => {
  const item = getItem(key);

  if (!item) {
    return null;
  }

  const now = new Date();

  if (now.getTime() > item.expiry) {
    removeItem(key);
    return null;
  }

  return item.value;
};

/**
 * Subscribe to storage changes
 * @param {Function} callback - Callback function
 * @returns {Function} Unsubscribe function
 */
export const subscribeToChanges = (callback) => {
  const handler = (event) => {
    if (event.storageArea === localStorage) {
      callback({
        key: event.key,
        oldValue: event.oldValue,
        newValue: event.newValue,
      });
    }
  };

  window.addEventListener('storage', handler);

  // Return unsubscribe function
  return () => {
    window.removeEventListener('storage', handler);
  };
};

export default {
  isLocalStorageAvailable,
  getItem,
  setItem,
  removeItem,
  clear,
  getAllKeys,
  hasItem,
  getMultiple,
  setMultiple,
  removeMultiple,
  getAccessToken,
  setAccessToken,
  removeAccessToken,
  getRefreshToken,
  setRefreshToken,
  removeRefreshToken,
  getUserData,
  setUserData,
  removeUserData,
  clearAuthData,
  getTheme,
  setTheme,
  getLanguage,
  setLanguage,
  getLastSchedule,
  setLastSchedule,
  getPreferences,
  setPreferences,
  updatePreference,
  getStorageSize,
  getStorageSizeFormatted,
  isStorageNearLimit,
  exportData,
  importData,
  setItemWithExpiration,
  getItemWithExpiration,
  subscribeToChanges,
};
