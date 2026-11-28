import {
  registerUserService,
  loginUserService,
  getCurrentUserService,
} from "../services/auth.service.js";

import config from "../configs/config.js";

// Register a new user
export const registerUserController = async (req, res, next) => {
  try {
    // 1. Extract validated registration data
    const { fullName, email, password } = req.body;

    // 2. Call the registration service
    const user = await registerUserService({
      fullName,
      email,
      password,
    });

    // 3. Send successful registration response
    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      data: {
        user,
      },
    });
  } catch (error) {
    // Forward errors to global error-handling middleware
    next(error);
  }
};

// Login an existing user
export const loginUserController = async (req, res, next) => {
  try {
    // 1. Extract validated login credentials
    const { email, password } = req.body;

    // 2. Verify credentials through the login service
    const { userId, user } = await loginUserService({
      email,
      password,
    });

    // 3. Regenerate the session ID to prevent session fixation
    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      // 4. Store only the authenticated user's ID in the session
      req.session.userId = userId;

      // 5. Explicitly save the session before responding
      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        // 6. Return the successful login response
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
export const getCurrentUserController = async (req, res, next) => {
  try {
    // Check whether the session contains an authenticated user ID
    const userId = req.session?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    // Retrieve the current user's information from the database
    const user = await getCurrentUserService(userId);

    // If the user no longer exists or is not active, destroy the session
    if (!user) {
      return req.session.destroy((error) => {
        if (error) return next(error);

        res.clearCookie("finance.sid", {
          httpOnly: true,
          secure: config.nodeEnv === "production",
          sameSite: "lax",
          path: "/",
        });

        return res.status(401).json({
          success: false,
          message: "Authentication required.",
        });
      });
    }

    // Return the authenticated user's information
    return res.status(200).json({
      success: true,
      message: "Authenticated user retrieved successfully.",
      data: {
        user: user.toJSON(),
      },
    });
  } catch (error) {
    next(error);
  }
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

