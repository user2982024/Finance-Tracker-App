import api, { clearCsrfToken } from "../lib/axios";
import { refreshCsrfToken } from "./csrf.service";

// Register a new user.
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);

  // Registration regenerates the session.
  // Retrieve the CSRF token belonging to the new session.
  await refreshCsrfToken();

  return response.data;
};

// Login an existing user.
export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  // Login regenerates the session.
  // Retrieve the new session's CSRF token.
  await refreshCsrfToken();

  return response.data;
};

// Retrieve the currently authenticated user.
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

// Logout the currently authenticated user.
export const logoutUser = async () => {
  try {
    const response = await api.post("/auth/logout");

    return response.data;
  } finally {
    // Clear the in-memory token even if logout fails.
    clearCsrfToken();
  }
};

// Verify the authenticated user's email.
export const verifyEmail = async (verificationCode) => {
  const response = await api.post("/auth/verify-email", {
    verificationCode,
  });

  return response.data;
};

// Resend email verification.
export const resendVerification = async () => {
  const response = await api.post("/auth/resend-verification");

  return response.data;
};

// Request a password reset email.
export const forgotPassword = async (email) => {
  const response = await api.post("/auth/forgot-password", {
    email,
  });

  return response.data;
};

// Reset the user's password.
export const resetPassword = async (token, newPassword) => {
  const response = await api.post("/auth/reset-password", {
    token,
    newPassword,
  });

  return response.data;
};
