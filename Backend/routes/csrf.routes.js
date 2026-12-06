import express from "express";

import {
  getCsrfTokenController,
} from "../controllers/csrf.controller.js";

const router = express.Router();

// GET /api/csrf/token
router.get("/token", getCsrfTokenController);

export default router;
