import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor - let React Router handle auth redirects via ProtectedRoute
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Return error to caller; ProtectedRoute will handle 401 via React Router
    return Promise.reject(error);
  },
);

export default instance;
