// src/api.js

import axios from 'axios';

// 1. Define the base URL of your Django backend
const API_URL = 'http://127.0.0.1:8000/api/';

const api = axios.create({
    // 🏆 REPLACE BASE URL WITH YOUR LIVE RENDER BACKEND URL 🏆
    baseURL: "https://django-instaclone-backend.onrender.com/api/", 
    withCredentials: true,
});

// 2. Interceptor to add the token to every request header
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token'); // Get the token from local storage
  if (token) {
    // Add the Authorization header
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// 3. Login function
export const login = (username, password) => {
  return axios.post('http://127.0.0.1:8000/api-token-auth/', { username, password });
};

// 4. Logout function
export const logout = () => {
  localStorage.removeItem('token');
  // Optional: You could make a request to revoke the token here if implemented on the backend
};

export default api;