import {
  generateVerificationCode,
  hashVerificationCode,
  compareVerificationCode,
  generateVerificationExpiry,
} from "../utils/email.verification.js";

const secret = "test-secret-for-email-verification";

console.log("Starting Email Verification Utility Tests...");

// Test 1: Code generation
const code = generateVerificationCode();

if (!/^\d{8}$/.test(code)) {
  throw new Error("Test 1 failed: Invalid verification code.");
}

console.log("Test 1: Eight-digit code generated successfully.");

// Test 2: HMAC generation
const codeHash = hashVerificationCode(code, secret);

if (!/^[a-f0-9]{64}$/.test(codeHash)) {
  throw new Error("Test 2 failed: Invalid HMAC digest.");
}

console.log("Test 2: HMAC generated successfully.");

// Test 3: Correct code
if (!compareVerificationCode(code, codeHash, secret)) {
  throw new Error("Test 3 failed: Correct code rejected.");
}

console.log("Test 3: Correct verification code accepted.");

// Test 4: Incorrect code
const wrongCode = code === "12345678" ? "87654321" : "12345678";

if (compareVerificationCode(wrongCode, codeHash, secret)) {
  throw new Error("Test 4 failed: Incorrect code accepted.");
}

console.log("Test 4: Incorrect verification code rejected.");

// Test 5: Wrong secret
if (compareVerificationCode(code, codeHash, "another-secret")) {
  throw new Error("Test 5 failed: Wrong secret accepted.");
}

console.log("Test 5: Wrong secret rejected.");

// Test 6: Malformed code
if (compareVerificationCode("1234", codeHash, secret)) {
  throw new Error("Test 6 failed: Malformed code accepted.");
}

console.log("Test 6: Malformed code rejected.");

// Test 7: Malformed digest
if (compareVerificationCode(code, "invalid-hash", secret)) {
  throw new Error("Test 7 failed: Malformed digest accepted.");
}

// Test 8: Expiration timestamp
const beforeGeneration = Date.now();

const expiry = generateVerificationExpiry();

const afterGeneration = Date.now();

const expectedExpiry = 10 * 60 * 1000;

if (
  expiry.getTime() - beforeGeneration < expectedExpiry ||
  expiry.getTime() - afterGeneration > expectedExpiry
) {
  throw new Error("Test 8 failed: Incorrect expiration time.");
}

console.log("Test 8: Ten-minute expiration generated successfully.");

console.log("Test 7: Malformed digest rejected.");

console.log("All Email Verification Utility Tests passed!");