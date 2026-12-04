import User from "../models/user.model.js";
import config from "../configs/config.js";

import {
  compareVerificationCode,
  generateVerificationCode,
  hashVerificationCode,
  generateVerificationExpiry,
} from "../utils/email.verification.js";
import sendVerificationEmailService from "./verification-email.service.js";

const VERIFICATION_RESEND_COOLDOWN = 60 * 1000;

export const issueEmailVerificationCodeService = async (userId) => {
  // 1. Generate the original verification code
  const verificationCode = generateVerificationCode();

  // 2. Generate the HMAC of the verification code
  const verificationCodeHash = hashVerificationCode(
    verificationCode,
    config.emailVerificationSecret
  );

  // 3. Generate the expiration timestamp
  const verificationExpiresAt = generateVerificationExpiry();

  // 4. Record when the code was issued
  const verificationSentAt = new Date();

  // 5. Save verification information in MongoDB
  const result = await User.updateOne(
    {
      _id: userId,
      status: "active",
      isEmailVerified: false,
    },
    {
      $set: {
        emailVerificationCodeHash: verificationCodeHash,
        emailVerificationExpiresAt: verificationExpiresAt,
        emailVerificationAttempts: 0,
        emailVerificationSentAt: verificationSentAt,
      },
    }
  );

  // 6. Ensure the user was eligible for verification
  if (result.matchedCount !== 1) {
    const error = new Error(
      "Unable to issue an email verification code."
    );

    error.code = "VERIFICATION_CODE_ISSUANCE_FAILED";

    throw error;
  }

  // 7. Return the original code internally for email delivery
  return {
    verificationCode,
  };
};

export const verifyEmailService = async (userId, submittedCode) => {
  // 1. Capture one consistent timestamp for this request
  const now = new Date();

  // 2. Retrieve the user and explicitly include sensitive verification fields
  const user = await User.findOne({
    _id: userId,
    status: "active",
  }).select(
    "+emailVerificationCodeHash " +
    "+emailVerificationExpiresAt " +
    "+emailVerificationAttempts"
  );

  if (!user) {
    const error = new Error("User account not found.");
    error.code = "USER_NOT_FOUND";
    throw error;
  }

  // 3. Reject already verified accounts
  if (user.isEmailVerified) {
    const error = new Error("Email address is already verified.");
    error.code = "EMAIL_ALREADY_VERIFIED";
    throw error;
  }

  // 4. Ensure a verification code exists
  if (
    !user.emailVerificationCodeHash ||
    !user.emailVerificationExpiresAt
  ) {
    const error = new Error("No active verification code found.");
    error.code = "VERIFICATION_CODE_NOT_FOUND";
    throw error;
  }

  // 5. Check the maximum incorrect-attempt limit
  if (user.emailVerificationAttempts >= 5) {
    const error = new Error(
      "Maximum verification attempts exceeded. Request a new code."
    );
    error.code = "VERIFICATION_ATTEMPTS_EXCEEDED";
    throw error;
  }

  // 6. Check whether the verification code has expired
  if (user.emailVerificationExpiresAt <= now) {
    const error = new Error("Verification code has expired.");
    error.code = "VERIFICATION_CODE_EXPIRED";
    throw error;
  }

  // 7. Compare the submitted code with the stored HMAC
  const isCodeValid = compareVerificationCode(
    submittedCode,
    user.emailVerificationCodeHash,
    config.emailVerificationSecret
  );

  // 8. Handle an incorrect verification code atomically
  if (!isCodeValid) {
    const attemptResult = await User.updateOne(
      {
        _id: userId,
        status: "active",
        isEmailVerified: false,
        emailVerificationCodeHash: user.emailVerificationCodeHash,
        emailVerificationExpiresAt: { $gt: now },
        emailVerificationAttempts: { $lt: 5 },
      },
      {
        $inc: {
          emailVerificationAttempts: 1,
        },
      }
    );

    if (attemptResult.modifiedCount !== 1) {
      const error = new Error(
        "Verification state changed. Please try again."
      );
      error.code = "VERIFICATION_STATE_CHANGED";
      throw error;
    }

    const error = new Error("Incorrect verification code.");
    error.code = "INVALID_VERIFICATION_CODE";
    throw error;
  }

  // 9. Verify the account and consume the code atomically
  const verificationResult = await User.updateOne(
    {
      _id: userId,
      status: "active",
      isEmailVerified: false,
      emailVerificationCodeHash: user.emailVerificationCodeHash,
      emailVerificationExpiresAt: { $gt: now },
      emailVerificationAttempts: { $lt: 5 },
    },
    {
      $set: {
        isEmailVerified: true,
      },
      $unset: {
        emailVerificationCodeHash: "",
        emailVerificationExpiresAt: "",
        emailVerificationAttempts: "",
        emailVerificationSentAt: "",
      },
    }
  );

  if (verificationResult.modifiedCount !== 1) {
    const error = new Error(
      "Verification failed. The code may have expired or already been used."
    );
    error.code = "EMAIL_VERIFICATION_FAILED";
    throw error;
  }

  // 10. Return a successful result
  return {
    isEmailVerified: true,
  };
};

export const resendEmailVerificationService = async (userId) => {
  // 1. Capture one consistent timestamp for this request
  const now = new Date();

  // 2. Retrieve the active user's account and email-verification timestamp
  const user = await User.findOne({
    _id: userId,
    status: "active",
  }).select(
    "fullName email isEmailVerified +emailVerificationSentAt"
  );

  // 3. Ensure the account exists
  if (!user) {
    const error = new Error("User account not found.");
    error.code = "USER_NOT_FOUND";
    throw error;
  }

  // 4. Reject already-verified accounts
  if (user.isEmailVerified) {
    const error = new Error("Email address is already verified.");
    error.code = "EMAIL_ALREADY_VERIFIED";
    throw error;
  }

  // 5. Calculate when the cooldown period began
  const cooldownThreshold = new Date(
    now.getTime() - VERIFICATION_RESEND_COOLDOWN
  );

  // 6. Check whether the user must wait before requesting another email
  if (
    user.emailVerificationSentAt &&
    user.emailVerificationSentAt > cooldownThreshold
  ) {
    const error = new Error(
      "Please wait 60 seconds between verification email requests."
    );
    error.code = "VERIFICATION_RESEND_COOLDOWN";
    throw error;
  }

  // 7. Generate a fresh verification code
  const verificationCode = generateVerificationCode();

  // 8. Generate its HMAC hash
  const verificationCodeHash = hashVerificationCode(
    verificationCode,
    config.emailVerificationSecret
  );

  // 9. Generate a fresh expiration timestamp
  const verificationExpiresAt = generateVerificationExpiry();

  // 10. Atomically issue the new code and enforce the cooldown
  const updatedUser = await User.findOneAndUpdate(
    {
      _id: userId,
      status: "active",
      isEmailVerified: false,

      $or: [
        { emailVerificationSentAt: null },
        {
          emailVerificationSentAt: {
            $lte: cooldownThreshold,
          },
        },
      ],
    },
    {
      $set: {
        emailVerificationCodeHash: verificationCodeHash,
        emailVerificationExpiresAt: verificationExpiresAt,
        emailVerificationAttempts: 0,
        emailVerificationSentAt: now,
      },
    },
    {
      new: true,
    }
  ).select("fullName email");

  // 11. Handle cases where the atomic update was not successful
  if (!updatedUser) {
    const latestUser = await User.findOne({
      _id: userId,
      status: "active",
    }).select("isEmailVerified +emailVerificationSentAt");

    if (!latestUser) {
      const error = new Error("User account not found.");
      error.code = "USER_NOT_FOUND";
      throw error;
    }

    if (latestUser.isEmailVerified) {
      const error = new Error("Email address is already verified.");
      error.code = "EMAIL_ALREADY_VERIFIED";
      throw error;
    }

    if (
      latestUser.emailVerificationSentAt &&
      latestUser.emailVerificationSentAt > cooldownThreshold
    ) {
      const error = new Error(
        "Please wait 60 seconds between verification email requests."
      );
      error.code = "VERIFICATION_RESEND_COOLDOWN";
      throw error;
    }

    const error = new Error(
      "Unable to resend the verification email. Please try again."
    );
    error.code = "VERIFICATION_RESEND_FAILED";
    throw error;
  }

  // 12. Send the newly generated verification code
  try {
    await sendVerificationEmailService({
      to: updatedUser.email,
      fullName: updatedUser.fullName,
      verificationCode,
    });
  } catch {
    const error = new Error(
      "The verification email could not be sent. Please try again after 60 seconds."
    );

    error.code = "EMAIL_VERIFICATION_DELIVERY_FAILED";
    throw error;
  }

  // 13. Return a safe response
  return {
    emailVerificationSent: true,
  };
};