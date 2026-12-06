import User from "../models/user.model.js";
import config from "../configs/config.js";

// Protect routes that require authentication
export const requireAuth = async (req, res, next) => {
  try {
    // 1. Retrieve the user ID from the existing session
    const userId = req.session?.userId;

    // 2. Reject requests without an authenticated session
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    // 3. Verify that the user exists and has an active account
    const user = await User.findOne({
      _id: userId,
      status: "active",
    });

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

    // 4. Compare the session version with the current database version.
    const currentAuthVersion = user.authVersion ?? 0;

    if (req.session.authVersion !== currentAuthVersion) {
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

    // 5. Attach the authenticated user to the request
    req.user = user;

    // 6. Allow the request to continue
    next();
  } catch (error) {
    next(error);
  }
};
