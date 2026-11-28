
import config from "../configs/config.js";

const errorMiddleware = (err, req, res, next) => {
  // If response headers have already been sent,
  // delegate the error to Express's default handler.
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error.";

  // 1. Duplicate MongoDB document
  if (err.code === 11000) {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  // 2. Mongoose validation error
  else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Database validation failed.";
  }

  // 3. Invalid MongoDB ObjectId
  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier.";
  }

  // 4. Zod validation error
  else if (err.name === "ZodError") {
    statusCode = 400;
    message = "Request validation failed.";
  }

  // 5. Known application errors
  else if (err.code === "EMAIL_ALREADY_EXISTS") {
    statusCode = 409;
    message = "An account with this email already exists.";
  }

  // 6. Do not expose unexpected internal error messages
  else if (statusCode >= 500) {
    statusCode = 500;
    message = "Internal server error.";
  }

  // Log useful internal information without logging
  // request bodies, passwords, cookies, or authorization headers.
  console.error("Application Error:", {
    method: req.method,
    url: req.originalUrl,
    statusCode,
    message: err.message,
    stack: config.nodeEnv === "development" ? err.stack : undefined,
  });

  // Send a consistent error response
  const response = {
    success: false,
    message,
  };

  // Include stack information only in development.
  if (config.nodeEnv === "development") {
    response.stack = err.stack;
  }

  return res.status(statusCode).json(response);
};

export default errorMiddleware;
