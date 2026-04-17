import axios from 'axios';

// Create a configured axios instance
const apiClient = axios.create({
  baseURL: '/api', // Proxied via Vite in development
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Global response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error logging
    console.error('API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      message: error.message,
    });

    // You could also trigger a global toast/notification here
    return Promise.reject(error);
  }
);

export default apiClient;
