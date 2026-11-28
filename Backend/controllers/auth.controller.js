
import { registerUserService } from "../services/auth.service.js";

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
    // 4. Handle duplicate email
    if (error.code === "EMAIL_ALREADY_EXISTS") {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // 5. Pass unexpected errors to error-handling middleware
    next(error);
  }
};
