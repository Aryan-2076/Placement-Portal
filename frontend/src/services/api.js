import axios from "axios";

export const baseURL = import.meta.env.VITE_API_URL || "/api";
export const uploadsURL = import.meta.env.VITE_API_URL 
  ? import.meta.env.VITE_API_URL.replace('/api', '') + '/uploads' 
  : '/uploads';

const API = axios.create({
  baseURL: baseURL,
});

// Add token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
