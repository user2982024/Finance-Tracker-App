import axios from "axios";

// Keep the CSRF token in memory.
let csrfToken = null;

// Store a newly retrieved CSRF token.
export const setCsrfToken = (token) => {
  csrfToken = token;
};

// Remove the CSRF token.
export const clearCsrfToken = () => {
  csrfToken = null;
};

// Create the shared Axios instance.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  timeout: 15000,

  headers: {
    Accept: "application/json",
  },
});

// Automatically attach CSRF tokens to state-changing requests.
api.interceptors.request.use((config) => {
  const method = config.method?.toLowerCase();

  const stateChangingMethods = [
    "post",
    "put",
    "patch",
    "delete",
  ];

  if (stateChangingMethods.includes(method) && csrfToken) {
    config.headers["X-CSRF-Token"] = csrfToken;
  }

  return config;
});

export default api;
