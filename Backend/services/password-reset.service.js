import argon2 from "argon2";

import User from "../models/user.model.js";
import config from "../configs/config.js";

import {
  generatePasswordResetToken,
  hashPasswordResetToken,
  generatePasswordResetExpiry,
} from "../utils/password-reset.js";

import passwordResetEmailTemplate from
  "../templates/emails/password-reset.template.js";

import { sendEmailService } from "./email-delivery.service.js";

export const forgotPasswordService = async (email) => {
  // 1. Find an active account associated with this email
  const user = await User.findOne({
    email,
    status: "active",
  }).select("fullName email");

  // 2. Return a generic result if no eligible account exists
  const genericResponse = {
    message:
      "If an account exists with this email, a password reset link will be sent.",
  };

  if (!user) {
    return genericResponse;
  }

  // 3. Validate the frontend URL configuration
  const frontendUrl = new URL(config.frontendUrl);

  if (
    !["http:", "https:"].includes(frontendUrl.protocol) ||
    frontendUrl.username ||
    frontendUrl.password ||
    frontendUrl.search ||
    frontendUrl.hash
  ) {
    throw new Error("Invalid frontend URL configuration.");
  }

  // 4. Generate a secure password reset token
  const resetToken = generatePasswordResetToken();

  // 5. Hash the token before storing it
  const resetTokenHash = hashPasswordResetToken(resetToken);

  // 6. Generate the expiration timestamp
  const resetExpiresAt = generatePasswordResetExpiry();

  // 7. Store the token hash and expiration in MongoDB
  const updateResult = await User.updateOne(
    {
      _id: user._id,
      status: "active",
    },
    {
      $set: {
        passwordResetTokenHash: resetTokenHash,
        passwordResetExpiresAt: resetExpiresAt,
      },
    }
  );

  // 8. Ensure the account was still eligible for the update
  if (updateResult.matchedCount !== 1) {
    return genericResponse;
  }

  // 9. Construct the password reset URL
  const resetUrl = new URL(
    "/reset-password",
    frontendUrl.origin
  );

  resetUrl.searchParams.set("token", resetToken);

  // 10. Generate the password reset email
  const emailContent = passwordResetEmailTemplate({
    fullName: user.fullName,
    resetUrl: resetUrl.toString(),
  });

  // 11. Attempt email delivery
  try {
    await sendEmailService({
      to: user.email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });
  } catch {
    // 12. Invalidate the token if email delivery fails
    await User.updateOne(
      {
        _id: user._id,
        status: "active",
        passwordResetTokenHash: resetTokenHash,
      },
      {
        $unset: {
          passwordResetTokenHash: "",
          passwordResetExpiresAt: "",
        },
      }
    );

    // Preserve the generic response
    return genericResponse;
  }

  // 13. Return a generic result without exposing the token
  return genericResponse;
};

export const resetPasswordService = async ({ token, newPassword }) => {
  // 1. Hash the submitted reset token
  const resetTokenHash = hashPasswordResetToken(token);

  // 2. Capture the current time
  const currentTime = new Date();

  // 3. Check whether the reset token is valid
  const eligibleUser = await User.exists({
    passwordResetTokenHash: resetTokenHash,
    passwordResetExpiresAt: { $gt: currentTime },
    status: "active",
  });

  // 4. Reject invalid, expired, or already-used tokens
  if (!eligibleUser) {
    const error = new Error(
      "Password reset link is invalid or has expired."
    );

    error.code = "PASSWORD_RESET_TOKEN_INVALID";
    throw error;
  }

  // 5. Hash the new password using Argon2id
  const passwordHash = await argon2.hash(newPassword, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });

  // 6. Atomically update the password and consume the reset token
  const user = await User.findOneAndUpdate(
    {
      _id: eligibleUser._id,
      passwordResetTokenHash: resetTokenHash,
      passwordResetExpiresAt: { $gt: new Date() },
      status: "active",
    },
    {
      $set: {
        passwordHash,
      },
      $inc: {
        authVersion: 1,
      },
      $unset: {
        passwordResetTokenHash: "",
        passwordResetExpiresAt: "",
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  // 7. Reject if the token was consumed by another request
  if (!user) {
    const error = new Error(
      "Password reset link is invalid or has expired."
    );

    error.code = "PASSWORD_RESET_TOKEN_INVALID";
    throw error;
  }

  // 8. Return a safe success result
  return {
    passwordReset: true,
  };
};
