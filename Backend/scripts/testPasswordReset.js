
import assert from "node:assert/strict";

import {
  generatePasswordResetToken,
  hashPasswordResetToken,
  comparePasswordResetToken,
  generatePasswordResetExpiry,
} from "../utils/password-reset.js";

console.log("\nStarting Password Reset Utility Tests...\n");

// Test 1: Token generation
const token = generatePasswordResetToken();

assert.equal(typeof token, "string");
assert.equal(token.length, 64);
assert.match(token, /^[a-f0-9]{64}$/);

console.log("PASS: Secure token generation");

// Test 2: Token randomness
const secondToken = generatePasswordResetToken();

assert.notEqual(token, secondToken);

console.log("PASS: Token randomness");

// Test 3: SHA-256 hashing
const tokenHash = hashPasswordResetToken(token);

assert.equal(tokenHash.length, 64);
assert.match(tokenHash, /^[a-f0-9]{64}$/);

console.log("PASS: Token hashing");

// Test 4: Correct token comparison
assert.equal(
  comparePasswordResetToken(token, tokenHash),
  true
);

console.log("PASS: Correct token comparison");

// Test 5: Incorrect token comparison
assert.equal(
  comparePasswordResetToken(secondToken, tokenHash),
  false
);

console.log("PASS: Incorrect token rejection");

// Test 6: Malformed token rejection
assert.equal(
  comparePasswordResetToken("invalid-token", tokenHash),
  false
);

console.log("PASS: Malformed token rejection");

// Test 7: Invalid hashing input
assert.throws(() => {
  hashPasswordResetToken("invalid-token");
});

console.log("PASS: Invalid hashing input rejection");

// Test 8: Expiration timestamp
const beforeGeneration = Date.now();

const expiry = generatePasswordResetExpiry();

const afterGeneration = Date.now();

const expectedDuration = 15 * 60 * 1000;

assert.ok(
  expiry.getTime() >= beforeGeneration + expectedDuration
);

assert.ok(
  expiry.getTime() <= afterGeneration + expectedDuration
);

console.log("PASS: 15-minute expiration");

// Final result
console.log("\nAll 8 Password Reset Utility Tests Passed!\n");
