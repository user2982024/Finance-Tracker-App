// Require the authenticated user's email to be verified
const requireVerifiedEmail = (req, res, next) => {
  // 1. Check whether the authenticated user exists
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  // 2. Check whether the user's email is verified
  if (!req.user.isEmailVerified) {
    return res.status(403).json({
      success: false,
      message: "Please verify your email address to access this resource.",
    });
  }

  // 3. Allow verified users to continue
  next();
};

export default requireVerifiedEmail;