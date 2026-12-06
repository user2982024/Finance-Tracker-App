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

  // 6. Email verification errors
  else if (err.code === "USER_NOT_FOUND") {
    statusCode = 404;
    message = "User account not found.";
  } else if (err.code === "EMAIL_ALREADY_VERIFIED") {
    statusCode = 409;
    message = "Email address is already verified.";
  } else if (err.code === "VERIFICATION_CODE_NOT_FOUND") {
    statusCode = 400;
    message = "No active verification code found. Request a new code.";
  } else if (err.code === "VERIFICATION_CODE_EXPIRED") {
    statusCode = 400;
    message = "Verification code has expired. Request a new code.";
  } else if (err.code === "INVALID_VERIFICATION_CODE") {
    statusCode = 400;
    message = "Incorrect verification code.";
  } else if (err.code === "VERIFICATION_ATTEMPTS_EXCEEDED") {
    statusCode = 429;
    message = "Maximum verification attempts exceeded. Request a new code.";
  } else if (
    err.code === "VERIFICATION_STATE_CHANGED" ||
    err.code === "EMAIL_VERIFICATION_FAILED"
  ) {
    statusCode = 409;
    message =
      "Verification state changed. Please request a new code or try again.";
  } else if (err.code === "VERIFICATION_CODE_ISSUANCE_FAILED") {
    statusCode = 500;
    message = "Unable to issue an email verification code.";
  }

  // 7. Email verification resend errors
  else if (err.code === "VERIFICATION_RESEND_COOLDOWN") {
    statusCode = 429;
    message = "Please wait 60 seconds between verification email requests.";
  } else if (err.code === "EMAIL_VERIFICATION_DELIVERY_FAILED") {
    statusCode = 502;
    message =
      "Unable to deliver the verification email. Please try again after 60 seconds.";
  } else if (err.code === "VERIFICATION_RESEND_FAILED") {
    statusCode = 500;
    message = "Unable to resend verification email. Please try again.";
  }

  // 8. Password reset errors
  else if (err.code === "PASSWORD_RESET_TOKEN_INVALID") {
    statusCode = 400;
    message = "Password reset link is invalid or has expired.";
  }

  // 9. Do not expose unexpected internal error messages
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
