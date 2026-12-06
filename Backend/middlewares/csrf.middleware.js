
import { compareCsrfToken } from "../utils/csrf.js";

// Validate CSRF tokens for state-changing requests
const csrfMiddleware = (req, res, next) => {
  try {
    // 1. Retrieve the CSRF token associated with the session
    const storedToken = req.session?.csrfToken;

    // 2. Retrieve the token submitted by the frontend
    const submittedToken = req.get("X-CSRF-Token");

    // 3. Compare both tokens
    const isValid = compareCsrfToken(
      submittedToken,
      storedToken
    );

    // 4. Reject requests with missing or invalid tokens
    if (!isValid) {
      return res.status(403).json({
        success: false,
        message: "Invalid or missing CSRF token.",
      });
    }

    // 5. Allow the request to continue
    next();
  } catch (error) {
    next(error);
  }
};

export default csrfMiddleware;
