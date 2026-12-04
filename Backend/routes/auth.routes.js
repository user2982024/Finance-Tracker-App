import express from "express";

import validate from "../middlewares/validate.middleware.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

import {
  registerUserSchema,
  loginUserSchema,
  verifyEmailSchema,
} from "../validators/auth.validator.js";

import {
  registerUserController,
  loginUserController,
  getCurrentUserController,
  logoutUserController,
  verifyEmailController,
  resendEmailVerificationController,
} from "../controllers/auth.controller.js";

const router = express.Router();

// POST /api/auth/register
router.post("/register", validate(registerUserSchema), registerUserController);

// POST /api/auth/login
router.post("/login", validate(loginUserSchema), loginUserController);

// POST /api/auth/verify-email
router.post(
  "/verify-email",
  requireAuth,
  validate(verifyEmailSchema),
  verifyEmailController
);

// POST /api/auth/resend-verification
router.post(
  "/resend-verification",
  requireAuth,
  resendEmailVerificationController
);

// GET /api/auth/me
router.get("/me", requireAuth, getCurrentUserController);

// POST /api/auth/logout
router.post("/logout", logoutUserController);

export default router;
