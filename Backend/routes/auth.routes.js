
import express from "express";

import validate from "../middlewares/validate.middleware.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import csrfMiddleware from "../middlewares/csrf.middleware.js";

import {
  registerUserSchema,
  loginUserSchema,
  verifyEmailSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/auth.validator.js";

import {
  registerUserController,
  loginUserController,
  getCurrentUserController,
  logoutUserController,
  verifyEmailController,
  resendEmailVerificationController,
  forgotPasswordController,
  resetPasswordController,
} from "../controllers/auth.controller.js";

import {
  registerLimiter,
  loginLimiter,
  verifyEmailLimiter,
  resendVerificationLimiter,
  forgotPasswordLimiter,
  resetPasswordLimiter,
} from "../middlewares/rate-limit.middleware.js";

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  registerLimiter,
  csrfMiddleware,
  validate(registerUserSchema),
  registerUserController
);

// POST /api/auth/login
router.post(
  "/login",
  loginLimiter,
  csrfMiddleware,
  validate(loginUserSchema),
  loginUserController
);

// POST /api/auth/verify-email
router.post(
  "/verify-email",
  requireAuth,
  verifyEmailLimiter,
  csrfMiddleware,
  validate(verifyEmailSchema),
  verifyEmailController
);

// POST /api/auth/resend-verification
router.post(
  "/resend-verification",
  requireAuth,
  resendVerificationLimiter,
  csrfMiddleware,
  resendEmailVerificationController
);

// POST /api/auth/forgot-password
router.post(
  "/forgot-password",
  forgotPasswordLimiter,
  validate(forgotPasswordSchema),
  forgotPasswordController
);

// POST /api/auth/reset-password
router.post(
  "/reset-password",
  resetPasswordLimiter,
  validate(resetPasswordSchema),
  resetPasswordController
);

// GET /api/auth/me
router.get("/me", requireAuth, getCurrentUserController);

// POST /api/auth/logout
router.post(
  "/logout",
  requireAuth,
  csrfMiddleware,
  logoutUserController
);

export default router;
