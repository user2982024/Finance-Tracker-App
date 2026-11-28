
import express from "express";

import validate from "../middlewares/validate.middleware.js";
import { registerUserSchema } from "../validators/auth.validator.js";
import { registerUserController } from "../controllers/auth.controller.js";

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  validate(registerUserSchema),
  registerUserController
);

export default router;
