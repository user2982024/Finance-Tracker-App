
import assert from "node:assert/strict";
import mongoose from "mongoose";
import argon2 from "argon2";

import connectDatabase from "../configs/database.js";
import User from "../models/user.model.js";
import { loginUserService } from "../services/auth.service.js";

// Unique email addresses for temporary test users.
const testPrefix = `login-test-${Date.now()}`;
const testEmails = {
    active: `${testPrefix}-active@example.com`,
    suspended: `${testPrefix}-suspended@example.com`,
    deactivated: `${testPrefix}-deactivated@example.com`,
};

const testPassword = "SecureTestPassword123!";

// Create a temporary user with a specified account status.
const createTestUser = async (email, status = "active") => {
    const passwordHash = await argon2.hash(testPassword, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1,
    });

    return User.create({
        fullName: "Login Service Test User",
        email,
        passwordHash,
        status,
    });
};

// Helper to verify expected service errors.
const expectServiceError = async (callback, expectedStatusCode) => {
    await assert.rejects(callback, (error) => {
        assert.equal(error.statusCode, expectedStatusCode);
        return true;
    });
};

const runTests = async () => {
    try {
        console.log("\nConnecting to MongoDB...\n");

        await connectDatabase();

        console.log("\nCreating temporary test users...\n");

        const activeUser = await createTestUser(testEmails.active);
        await createTestUser(testEmails.suspended, "suspended");
        await createTestUser(testEmails.deactivated, "deactivated");

        console.log("Starting Login Service Tests...\n");

        // Test 1: Successful login.
        const loginResult = await loginUserService({
            email: testEmails.active,
            password: testPassword,
        });

        assert.ok(loginResult.userId);
        assert.ok(loginResult.user);

        console.log("Test 1: Successful login verified.");

        // Test 2: Returned user ID matches MongoDB user ID.
        assert.equal(
            loginResult.userId,
            activeUser._id.toString()
        );

        console.log("Test 2: Correct user ID returned.");

        // Test 3: Sensitive fields are excluded.
        assert.equal(loginResult.user.passwordHash, undefined);
        assert.equal(loginResult.user.emailVerificationTokenHash, undefined);
        assert.equal(loginResult.user.passwordResetTokenHash, undefined);

        console.log("Test 3: Sensitive user information excluded.");

        // Test 4: Incorrect password rejected.
        await expectServiceError(
            () => loginUserService({
                email: testEmails.active,
                password: "WrongPassword123!",
            }),
            401
        );

        console.log("Test 4: Incorrect password rejected.");

        // Test 5: Non-existent email rejected.
        await expectServiceError(
            () => loginUserService({
                email: `${testPrefix}-unknown@example.com`,
                password: testPassword,
            }),
            401
        );

        console.log("Test 5: Non-existent email rejected.");

        // Test 6: Email normalization works.
        const normalizedLogin = await loginUserService({
            email: testEmails.active.toUpperCase(),
            password: testPassword,
        });

        assert.equal(
            normalizedLogin.userId,
            activeUser._id.toString()
        );

        console.log("Test 6: Case-insensitive email login verified.");

        // Test 7: Suspended account rejected.
        await expectServiceError(
            () => loginUserService({
                email: testEmails.suspended,
                password: testPassword,
            }),
            403
        );

        console.log("Test 7: Suspended account rejected.");

        // Test 8: Deactivated account rejected.
        await expectServiceError(
            () => loginUserService({
                email: testEmails.deactivated,
                password: testPassword,
            }),
            403
        );

        console.log("Test 8: Deactivated account rejected.");

        // Test 9: lastLoginAt is updated in MongoDB.
        const updatedUser = await User.findById(activeUser._id);

        assert.ok(updatedUser.lastLoginAt instanceof Date);
        assert.ok(!Number.isNaN(updatedUser.lastLoginAt.getTime()));

        console.log("Test 9: lastLoginAt updated successfully.");

        console.log("\nAll Login Service tests passed!");

    } finally {
        // Remove all temporary test users.
        console.log("\nCleaning up temporary test users...");

        try {
            await User.deleteMany({
                email: {
                    $in: Object.values(testEmails),
                },
            });

            console.log("Temporary test users removed.");
        } finally {
            if (mongoose.connection.readyState !== 0) {
                await mongoose.disconnect();
                console.log("MongoDB disconnected.");
            }
        }
    }
};

runTests().catch((error) => {
    console.error("\nLogin Service Tests Failed!");
    console.error(error);
    process.exitCode = 1;
});
