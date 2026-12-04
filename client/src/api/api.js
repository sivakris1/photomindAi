import axios from 'axios';

const API_BASE_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`;

const api = axios.create({
    baseURL: API_BASE_URL,
});

// Automatically attach JWT token to every outgoing request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


// Auth endpoints
export const registerUser = async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
};

export const loginUser = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
};

export const fetchPhotos = async () => {
  const response = await api.get('/photos');
  return response.data.photos || response.data;
};

export const uploadPhoto = async (file, title) => {
  const formData = new FormData();
  formData.append('image', file);
  if (title) formData.append('title', title);

  const response = await api.post('/photos/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const searchPhotos = async (query) => {
  const response = await api.post('/ai/search', { query });
  return response.data.results;
};

export const findSimilarPhotos = async (photoId) => {
  const response = await api.get(`/ai/similar/${photoId}`);
  return response.data.results;
};

export const deletePhoto = async (photoId) => {
  const response = await api.delete(`/photos/${photoId}`);
  return response.data;
};