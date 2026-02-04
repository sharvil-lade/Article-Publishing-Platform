import axios from 'axios';

/**
 * Axios Instance Configuration
 * 
 * Creates a centralized Axios instance for making HTTP requests.
 * Base URL is set to the backend API server.
 */
const api = axios.create({
    baseURL: 'http://localhost:8000',
});

/**
 * Request Interceptor
 * 
 * Automatically attaches the JWT token from localStorage to 
 * the Authorization header of every outgoing request.
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
