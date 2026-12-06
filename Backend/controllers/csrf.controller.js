import { generateCsrfToken } from "../utils/csrf.js";

// Generate and provide a CSRF token for the current session
export const getCsrfTokenController = (req, res, next) => {
  try {
    // Prevent CSRF tokens from being cached
    res.set("Cache-Control", "no-store");

    // 1. Reuse the existing session token if available
    if (!req.session.csrfToken) {
      // 2. Generate a new CSRF token
      req.session.csrfToken = generateCsrfToken();
    }

    // 3. Save the session before returning the token
    req.session.save((error) => {
      if (error) {
        return next(error);
      }

      // 4. Return the CSRF token to the frontend
      return res.status(200).json({
        success: true,
        message: "CSRF token generated successfully.",
        data: {
          csrfToken: req.session.csrfToken,
        },
      });
    });
  } catch (error) {
    next(error);
  }
};
