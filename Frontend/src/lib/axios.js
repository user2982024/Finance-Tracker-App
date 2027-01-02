import axios from "axios";

// Centralized Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,

  // Include session cookies in cross-origin requests.
  withCredentials: true,

  // Maximum time to wait for a response.
  timeout: 15000,

  // Expected response format.
  headers: {
    Accept: "application/json",
  },
});

export default api;
