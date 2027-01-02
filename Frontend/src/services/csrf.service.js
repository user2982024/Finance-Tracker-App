import api, { setCsrfToken } from "../lib/axios";

// Retrieve a fresh CSRF token from the backend.
export const refreshCsrfToken = async () => {
  const response = await api.get("/csrf/token");

  const token = response.data?.data?.csrfToken;

  if (!token || typeof token !== "string") {
    throw new Error("Invalid CSRF token response from server.");
  }

  // Update the token stored in the Axios module.
  setCsrfToken(token);

  return token;
};
