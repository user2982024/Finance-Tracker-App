
import argon2 from "argon2";
import User from "../models/user.model.js";

// Register a new user
export const registerUserService = async ({ fullName, email, password }) => {
  // 1. Normalize email
  const normalizedEmail = email.trim().toLowerCase();

  // 2. Check whether the email is already registered
  const existingUser = await User.exists({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("An account with this email already exists.");
    error.code = "EMAIL_ALREADY_EXISTS";
    throw error;
  }

  // 3. Hash the password using Argon2id
  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });

  try {
    // 4. Create the user in MongoDB
    const user = await User.create({
      fullName,
      email: normalizedEmail,
      passwordHash,
    });

    // 5. Return safe user information
    return user.toJSON();
  } catch (error) {
    // 6. Handle duplicate email caused by a concurrent request
    if (error.code === 11000 && error.keyPattern?.email) {
      const duplicateError = new Error(
        "An account with this email already exists."
      );

      duplicateError.code = "EMAIL_ALREADY_EXISTS";
      throw duplicateError;
    }

    throw error;
  }
};
