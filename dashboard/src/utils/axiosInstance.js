import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3000/", // your backend API URL
  withCredentials: true, // send HTTP-only cookies automatically
});

// ✅ Response interceptor for auto token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // hit refresh token route
        await axiosInstance.get("/refresh");
        // retry original request
        return axiosInstance(originalRequest);
      } catch (err) {
        console.error("Token refresh failed:", err);
        // optional: redirect to login or show message
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;