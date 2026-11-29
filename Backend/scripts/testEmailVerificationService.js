
import mongoose from "mongoose";

import config from "../configs/config.js";
import connectDatabase from "../configs/database.js";
import User from "../models/user.model.js";

import {
  issueEmailVerificationCodeService,
} from "../services/email-verification.service.js";

import {
  compareVerificationCode,
} from "../utils/email.verification.js";

const testEmail = `verification.test.${Date.now()}@example.com`;

let testUserId;

const runTests = async () => {
  try {
    await connectDatabase();

    console.log("Starting Email Verification Service Tests...");

    // Create a temporary unverified user
    const testUser = await User.create({
      fullName: "Email Verification Test",
      email: testEmail,
      passwordHash: "temporary-test-password-hash",
    });

    testUserId = testUser._id;

    console.log("Temporary test user created.");

    // Test 1: Issue verification code
    const result = await issueEmailVerificationCodeService(
      testUserId
    );

    const { verificationCode } = result;

    if (!/^\d{8}$/.test(verificationCode)) {
      throw new Error("Test 1 failed: Invalid verification code.");
    }

    console.log("Test 1: Verification code issued successfully.");

    // Retrieve sensitive verification fields explicitly
    const updatedUser = await User.findById(testUserId).select(
      "+emailVerificationCodeHash +emailVerificationExpiresAt +emailVerificationAttempts +emailVerificationSentAt"
    );

    if (!updatedUser) {
      throw new Error("Test 2 failed: User not found.");
    }

    // Test 2: HMAC stored in MongoDB
    if (
      !compareVerificationCode(
        verificationCode,
        updatedUser.emailVerificationCodeHash,
        config.emailVerificationSecret
      )
    ) {
      throw new Error("Test 2 failed: Stored HMAC is incorrect.");
    }

    console.log("Test 2: Verification HMAC stored correctly.");

    // Test 3: Expiration timestamp
    const remainingTime =
      updatedUser.emailVerificationExpiresAt.getTime() - Date.now();

    if (remainingTime <= 0 || remainingTime > 10 * 60 * 1000) {
      throw new Error("Test 3 failed: Invalid expiration timestamp.");
    }

    console.log("Test 3: Ten-minute expiration stored correctly.");

    // Test 4: Attempt counter
    if (updatedUser.emailVerificationAttempts !== 0) {
      throw new Error("Test 4 failed: Attempt counter not initialized.");
    }

    console.log("Test 4: Verification attempts initialized to zero.");

    // Test 5: Sent timestamp
    if (!(updatedUser.emailVerificationSentAt instanceof Date)) {
      throw new Error("Test 5 failed: Sent timestamp missing.");
    }

    console.log("Test 5: Verification sent timestamp stored.");

    // Test 6: Verified users cannot receive another code
    updatedUser.isEmailVerified = true;
    await updatedUser.save();

    let issuanceRejected = false;

    try {
      await issueEmailVerificationCodeService(testUserId);
    } catch (error) {
      if (error.code === "VERIFICATION_CODE_ISSUANCE_FAILED") {
        issuanceRejected = true;
      } else {
        throw error;
      }
    }

    if (!issuanceRejected) {
      throw new Error("Test 6 failed: Verified user received a new code.");
    }

    console.log("Test 6: Verified user cannot receive another code.");

    console.log("All Email Verification Service tests passed!");
  } finally {
    // Always remove the temporary test user
    if (testUserId) {
      await User.deleteOne({ _id: testUserId });
      console.log("Temporary test user removed.");
    }

    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

runTests().catch((error) => {
  console.error("Email Verification Service Tests failed:", error);
  process.exitCode = 1;
});
