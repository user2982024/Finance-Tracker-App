import User from "../models/user.model.js";
import config from "../configs/config.js";

import {
  generateVerificationCode,
  hashVerificationCode,
  generateVerificationExpiry,
} from "../utils/email.verification.js";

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