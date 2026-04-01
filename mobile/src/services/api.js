// API Service for React Native
import axios from 'axios';
import { API_URL } from '../config';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Vendors API
export const vendorsAPI = {
  search: (params) => api.get('/vendors/search', { params }),
  getById: (id) => api.get(`/vendors/${id}`),
  getByCategory: (category) => api.get('/vendors/search', { params: { category } }),
  getReviews: (vendorId) => api.get(`/reviews/vendor/${vendorId}`),
  submitReview: (vendorId, data) => api.post(`/reviews/vendor/${vendorId}`, data),
};

// User API
export const userAPI = {
  getDashboardSummary: () => api.get('/user/dashboard-summary'),
  getServiceRequests: () => api.get('/user/service-requests'),
  createServiceRequest: (data) => api.post('/user/service-requests', data),
  getFavorites: () => api.get('/user/favorites'),
  addFavorite: (vendorId) => api.post(`/user/favorites/${vendorId}`),
  removeFavorite: (vendorId) => api.delete(`/user/favorites/${vendorId}`),
  checkFavorite: (vendorId) => api.get(`/user/favorites/${vendorId}/check`),
  getBookings: () => api.get('/user/bookings'),
  createBooking: (data) => api.post('/user/bookings', data),
  cancelBooking: (bookingId) => api.patch(`/user/bookings/${bookingId}/cancel`),
  getChatHistory: () => api.get('/user/chat-history'),
};

// Vendor Dashboard API
export const vendorDashboardAPI = {
  getProfile: () => api.get('/vendor/profile'),
  updateProfile: (data) => api.put('/vendor/profile', data),
  getBookings: () => api.get('/vendor/bookings'),
  updateBookingStatus: (bookingId, status) => 
    api.patch(`/vendor/bookings/${bookingId}`, { status }),
  getAnalytics: () => api.get('/vendor/analytics'),
  updateSubscription: (plan) => api.post('/vendor/subscription', { plan }),
};

// Push Notifications API
export const pushAPI = {
  subscribe: (subscription) => api.post('/push/subscribe', subscription),
  unsubscribe: () => api.delete('/push/unsubscribe'),
  getStatus: () => api.get('/push/status'),
};

// Categories
export const CATEGORIES = [
  { id: 'plumbing', name: 'Plumbing', icon: 'water' },
  { id: 'electrical', name: 'Electrical Repairs', icon: 'flash' },
  { id: 'carpentry', name: 'Carpentry', icon: 'hammer' },
  { id: 'cleaning', name: 'House Cleaning', icon: 'broom' },
  { id: 'painting', name: 'Painting', icon: 'format-paint' },
  { id: 'ac_repair', name: 'AC & Refrigerator Repair', icon: 'air-conditioner' },
  { id: 'generator', name: 'Generator Repair', icon: 'lightning-bolt' },
  { id: 'hairdressing', name: 'Hairdressing', icon: 'content-cut' },
  { id: 'barbing', name: 'Barbing', icon: 'face-man' },
  { id: 'makeup', name: 'Makeup Services', icon: 'face-woman-shimmer' },
  { id: 'fitness', name: 'Fitness Training', icon: 'dumbbell' },
  { id: 'graphic_design', name: 'Graphic Design', icon: 'palette' },
  { id: 'web_dev', name: 'Web Development', icon: 'code-tags' },
  { id: 'app_dev', name: 'Mobile App Development', icon: 'cellphone' },
  { id: 'video_editing', name: 'Video Editing', icon: 'video' },
  { id: 'mechanic', name: 'Car Mechanic', icon: 'car-wrench' },
  { id: 'tutor', name: 'Home Tutor', icon: 'school' },
  { id: 'event_planner', name: 'Event Planner', icon: 'calendar-star' },
  { id: 'catering', name: 'Catering Services', icon: 'food' },
  { id: 'photography', name: 'Photography', icon: 'camera' },
];

export default api;
