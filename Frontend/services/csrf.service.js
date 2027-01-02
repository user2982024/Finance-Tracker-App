import api from "../lib/axios";

// Retrieve a CSRF token from the backend.
export const fetchCsrfToken = async () => {
  const response = await api.get("/csrf/token");

  return response.data.data.csrfToken;
};
