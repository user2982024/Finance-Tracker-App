import { generateCsrfToken } from "../utils/csrf.js";

import {
  registerUserService,
  loginUserService,
} from "../services/auth.service.js";
import {
  verifyEmailService,
  resendEmailVerificationService,
} from "../services/email-verification.service.js";
import {
  forgotPasswordService,
  resetPasswordService,
} from "../services/password-reset.service.js";

import config from "../configs/config.js";

// Register a new user
export const registerUserController = async (req, res, next) => {
  try {
    // 1. Extract validated registration data
    const { fullName, email, password } = req.body;

    // 2. Create the user account
    const { userId, authVersion, user, emailVerificationSent } =
      await registerUserService({
        fullName,
        email,
        password,
      });

    // 3. Regenerate the session ID for security
    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      // 4. Associate the newly registered user with the session
      req.session.userId = userId;
      req.session.authVersion = authVersion;

      // 5. Generate a fresh CSRF token for the new session
      req.session.csrfToken = generateCsrfToken();

      // 6. Save the session in MongoDB
      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        // 7. Return successful registration response
        return res.status(201).json({
          success: true,
          message: "Account created successfully.",
          data: {
            user,
            emailVerificationSent,
          },
        });
      });
    });
  } catch (error) {
    next(error);
  }
};

// Login an existing user
export const loginUserController = async (req, res, next) => {
  try {
    // 1. Extract validated login credentials
    const { email, password } = req.body;

    // 2. Verify credentials through the login service
    const { userId, authVersion, user } = await loginUserService({
      email,
      password,
    });

    // 3. Regenerate the session ID to prevent session fixation
    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      // 4. Store the authenticated user's information in the session
      req.session.userId = userId;
      req.session.authVersion = authVersion;

      // 5. Generate a fresh CSRF token for the new session
      req.session.csrfToken = generateCsrfToken();

      // 6. Explicitly save the session before responding
      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        // 7. Return the successful login response
        return res.status(200).json({
          success: true,
          message: "Login successful.",
          data: {
            user,
          },
        });
      });
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};

// Get the currently authenticated user
export const getCurrentUserController = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Authenticated user retrieved successfully.",
    data: {
      user: req.user.toJSON(),
    },
  });
};

// Logout the currently authenticated user
// Controller only is enough for this operation
export const logoutUserController = async (req, res, next) => {
  try {
    // 1. Destroy the server-side session
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }

      // 2. Clear the session cookie from the browser
      res.clearCookie("finance.sid", {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "lax",
        path: "/",
      });

      // 3. Send the successful logout response
      return res.status(200).json({
        success: true,
        message: "Logout successful.",
      });
    });
  } catch (error) {
    next(error);
  }
};

// Verify the authenticated user's email address
export const verifyEmailController = async (req, res, next) => {
  try {
    // 1. Extract the validated verification code
    const { verificationCode } = req.body;

    // 2. Retrieve the authenticated user's ID
    const userId = req.user._id;

    // 3. Verify the email through the verification service
    const result = await verifyEmailService(userId, verificationCode);

    // 4. Return the successful verification response
    return res.status(200).json({
      success: true,
      message: "Email address verified successfully.",
      data: result,
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};

// Resend an email verification code
export const resendEmailVerificationController = async (req, res, next) => {
  try {
    // 1. Retrieve the authenticated user's ID
    const userId = req.user._id;

    // 2. Request a new verification email through the service
    const result = await resendEmailVerificationService(userId);

    // 3. Return the successful resend response
    return res.status(200).json({
      success: true,
      message: "Verification email sent successfully.",
      data: result,
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};

// Request a password reset email
export const forgotPasswordController = async (req, res, next) => {
  try {
    // 1. Extract the validated email address
    const { email } = req.body;

    // 2. Request password recovery through the service
    const result = await forgotPasswordService(email);

    // 3. Return a generic response
    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};

// Reset the user's password
export const resetPasswordController = async (req, res, next) => {
  try {
    // 1. Extract the validated reset token and new password
    const { token, newPassword } = req.body;

    // 2. Reset the password through the service
    const result = await resetPasswordService({
      token,
      newPassword,
    });

    // 3. Return the successful password reset response
    return res.status(200).json({
      success: true,
      message: "Password has been reset successfully.",
      data: result,
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};
