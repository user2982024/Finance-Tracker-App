
import assert from "node:assert/strict";
import argon2 from "argon2";
import mongoose from "mongoose";

import connectDatabase from "../configs/database.js";
import User from "../models/user.model.js";
import { registerUserService } from "../services/auth.service.js";

const testEmail = `auth-test-${Date.now()}@example.com`;
const normalizationEmail = `normalization-test-${Date.now()}@example.com`;

const testPassword = "SecureTestPassword123!";

const runTests = async () => {
  await connectDatabase();

  try {
    console.log("\nStarting Registration Service Tests...\n");

    // Test 1: Successful registration
    const registeredUser = await registerUserService({
      fullName: "Auth Test User",
      email: testEmail,
      password: testPassword,
    });

    assert.ok(registeredUser._id);
    assert.equal(registeredUser.email, testEmail);
    assert.equal(registeredUser.fullName, "Auth Test User");

    console.log("Test 1: User registered successfully.");

    // Test 2: Password hash is not exposed in returned data
    assert.equal("passwordHash" in registeredUser, false);

    console.log("Test 2: Password hash excluded from returned data.");

    // Test 3: Original password is not stored
    const storedUser = await User.findOne({
      email: testEmail,
    }).select("+passwordHash");

    assert.ok(storedUser);
    assert.notEqual(storedUser.passwordHash, testPassword);

    console.log("Test 3: Original password is not stored.");

    // Test 4: Stored password hash verifies correctly
    const passwordMatches = await argon2.verify(
      storedUser.passwordHash,
      testPassword
    );

    assert.equal(passwordMatches, true);

    console.log("Test 4: Argon2id password verification successful.");

    // Test 5: Email normalization
    const normalizedUser = await registerUserService({
      fullName: "Normalization Test",
      email: `  ${normalizationEmail.toUpperCase()}  `,
      password: testPassword,
    });

    assert.equal(normalizedUser.email, normalizationEmail);

    console.log("Test 5: Email normalized correctly.");

    // Test 6: Duplicate email rejected
    await assert.rejects(
      () =>
        registerUserService({
          fullName: "Duplicate Test",
          email: testEmail,
          password: testPassword,
        }),
      (error) => error.code === "EMAIL_ALREADY_EXISTS"
    );

    console.log("Test 6: Duplicate email registration rejected.");

    // Test 7: Default user values assigned
    assert.equal(registeredUser.role, "user");
    assert.equal(registeredUser.status, "active");
    assert.equal(registeredUser.isEmailVerified, false);

    console.log("Test 7: Default user values assigned correctly.");

    // Test 8: Sensitive verification fields excluded
    assert.equal("emailVerificationTokenHash" in registeredUser, false);
    assert.equal("passwordResetTokenHash" in registeredUser, false);

    console.log("Test 8: Sensitive verification fields excluded.");

    console.log("\nAll Registration Service tests passed!");
  } finally {
    // Remove temporary test users
    await User.deleteMany({
      email: {
        $in: [testEmail, normalizationEmail],
      },
    });

    console.log("\nTemporary test users removed.");

    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
};

runTests().catch((error) => {
  console.error("\nRegistration Service tests failed:");
  console.error(error);
  process.exitCode = 1;
});
