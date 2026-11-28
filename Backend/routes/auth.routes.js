import express from "express";

import validate from "../middlewares/validate.middleware.js";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validators/auth.validator.js";
import {
  registerUserController,
  loginUserController,
  getCurrentUserController,
} from "../controllers/auth.controller.js";

const router = express.Router();

// POST /api/auth/register
router.post("/register", validate(registerUserSchema), registerUserController);

// POST /api/auth/login
router.post("/login", validate(loginUserSchema), loginUserController);

// GET /api/auth/me
router.get("/me", getCurrentUserController);

export default router;
