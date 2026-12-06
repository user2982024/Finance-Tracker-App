import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import config from "./configs/config.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import sessionMiddleware from "./configs/session.js";

// APIs
import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import csrfRoutes from "./routes/csrf.routes.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
);

// Request logging (development only)
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
}

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(sessionMiddleware);

// API Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/csrf", csrfRoutes);

// Global error-handling middleware
app.use(errorMiddleware);

export default app;
