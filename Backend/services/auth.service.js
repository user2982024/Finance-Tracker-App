import argon2 from "argon2";

import User from "../models/user.model.js";
import {
  issueEmailVerificationCodeService,
} from "./email-verification.service.js";
import sendVerificationEmailService from "./verification-email.service.js";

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

    // 5. Attempt to issue and send an email verification code
    let emailVerificationSent = false;

    try {
      // Generate and store the verification code hash
      const { verificationCode } =
        await issueEmailVerificationCodeService(user._id);

      // Send the verification email
      await sendVerificationEmailService({
        to: user.email,
        fullName: user.fullName,
        verificationCode,
      });

      emailVerificationSent = true;

    } catch (emailError) {
      // Keep the account even if verification email delivery fails
      console.error(
        "Initial email verification could not be completed:",
        emailError.message
      );
    }

    // 6. Return safe user information and email delivery status
    return {
      user: user.toJSON(),
      emailVerificationSent,
    };

  } catch (error) {
    // 7. Handle duplicate email caused by a concurrent request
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

export const loginUserService = async ({ email, password }) => {
    // Normalize the email address to ensure case-insensitive comparison.
    const normalizedEmail = email.trim().toLowerCase();

    // Find the user and explicitly retrieve the hidden password hash.
    const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

    // Use the same response for an unknown email and incorrect password.
    if (!user) {
        const error = new Error("Invalid email or password.");
        error.statusCode = 401;
        throw error;
    }

    // Verify the submitted password against the stored Argon2id hash.
    const isPasswordValid = await argon2.verify(
        user.passwordHash,
        password
    );

    if (!isPasswordValid) {
        const error = new Error("Invalid email or password.");
        error.statusCode = 401;
        throw error;
    }

    // Only active accounts are allowed to log in.
    if (user.status !== "active") {
        const error = new Error("This account is not available for login.");
        error.statusCode = 403;
        throw error;
    }

    // Update the last successful login timestamp.
    const loginTime = new Date();

    const updateResult = await User.updateOne(
        {
            _id: user._id,
            status: "active",
        },
        {
            $set: {
                lastLoginAt: loginTime,
            },
        }
    );

    // Ensure the account was still active when the update occurred.
    if (updateResult.matchedCount !== 1) {
        const error = new Error("This account is not available for login.");
        error.statusCode = 403;
        throw error;
    }

    // Update the in-memory document before serialization.
    user.lastLoginAt = loginTime;

    // Return only safe user information and the internal user ID.
    return {
        userId: user._id.toString(),
        user: user.toJSON(),
    };
};
