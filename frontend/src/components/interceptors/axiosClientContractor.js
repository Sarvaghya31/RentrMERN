// axiosClient.js
import axios from "axios";
const baseURL = import.meta.env.DEV
  ? "/api" 
  : import.meta.env.VITE_API_BASE_URL; // use full backend URL in production
const axiosClientContractor = axios.create({
  baseURL, 
  withCredentials: true,
});

// Setup interceptor to handle expired tokens
axiosClientContractor.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    // If accessToken expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // This will call the refreshToken route
        await axios.get("/api/contractor/RAT", { withCredentials: true });

        // Retry the original request
        return axiosClientContractor(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClientContractor;


