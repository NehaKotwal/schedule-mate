import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
};

export const courses = {
  getAll: () => api.get('/courses'),
  getOfferings: (courseId) => api.get(`/courses/${courseId}/offerings`),
};

export const schedules = {
  getAll: () => api.get('/schedules'),
  create: (data) => api.post('/schedules', data),
  addCourse: (scheduleId, offeringId) => api.post(`/schedules/${scheduleId}/courses`, { offering_id: offeringId }),
  removeCourse: (scheduleId, offeringId) => api.delete(`/schedules/${scheduleId}/courses/${offeringId}`),
};

export default api;
