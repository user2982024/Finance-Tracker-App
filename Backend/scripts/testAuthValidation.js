
import assert from "node:assert/strict";

import { registerUserSchema } from "../validators/auth.validator.js";
import validate from "../middlewares/validate.middleware.js";

// Reusable valid registration data
const validUser = {
  fullName: "Sheikh Abrar",
  email: "ABRAR@example.com",
  password: "SecurePassword123",
};

// Mock Express response object
const createMockResponse = () => {
  const res = {
    statusCode: null,
    responseBody: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(data) {
      this.responseBody = data;
      return this;
    },
  };

  return res;
};

// Test 1: Valid registration data
const validResult = registerUserSchema.safeParse(validUser);

assert.equal(validResult.success, true);
console.log("Test 1: Valid registration data accepted.");

// Test 2: Email normalization
assert.equal(validResult.data.email, "abrar@example.com");
console.log("Test 2: Email normalized to lowercase.");

// Test 3: Invalid email
const invalidEmailResult = registerUserSchema.safeParse({
  ...validUser,
  email: "invalid-email",
});

assert.equal(invalidEmailResult.success, false);
console.log("Test 3: Invalid email rejected.");

// Test 4: Password shorter than 12 characters
const shortPasswordResult = registerUserSchema.safeParse({
  ...validUser,
  password: "Short123",
});

assert.equal(shortPasswordResult.success, false);
console.log("Test 4: Short password rejected.");

// Test 5: Unexpected fields rejected
const extraFieldResult = registerUserSchema.safeParse({
  ...validUser,
  role: "admin",
});

assert.equal(extraFieldResult.success, false);
console.log("Test 5: Unexpected fields rejected.");

// Test 6: Middleware accepts valid data
const validateRegistration = validate(registerUserSchema);

const req = {
  body: { ...validUser },
};

const res = createMockResponse();

let nextCalled = false;

validateRegistration(req, res, () => {
  nextCalled = true;
});

assert.equal(nextCalled, true);
assert.equal(req.body.email, "abrar@example.com");
console.log("Test 6: Middleware accepts valid data and transforms request body.");

// Test 7: Middleware rejects invalid data
const invalidReq = {
  body: {
    ...validUser,
    email: "invalid-email",
  },
};

const invalidRes = createMockResponse();

let invalidNextCalled = false;

validateRegistration(invalidReq, invalidRes, () => {
  invalidNextCalled = true;
});

assert.equal(invalidNextCalled, false);
assert.equal(invalidRes.statusCode, 400);
assert.equal(invalidRes.responseBody.success, false);
assert.ok(Array.isArray(invalidRes.responseBody.errors));
console.log("Test 7: Middleware rejects invalid data and returns HTTP 400.");

console.log("\nAll Auth Validation tests passed!");



import { loginUserSchema } from "../validators/auth.validator.js";

// Test 9: Valid login data
const validLogin = loginUserSchema.safeParse({
  email: "ABRAR@example.com",
  password: "Short123",
});

assert.equal(validLogin.success, true);
console.log("Test 9: Valid login data accepted.");

// Test 10: Login email normalization
assert.equal(validLogin.data.email, "abrar@example.com");
console.log("Test 10: Login email normalized correctly.");

// Test 11: Empty password rejected
const emptyPassword = loginUserSchema.safeParse({
  email: "abrar@example.com",
  password: "",
});

assert.equal(emptyPassword.success, false);
console.log("Test 11: Empty login password rejected.");

// Test 12: Invalid login email rejected
const invalidLoginEmail = loginUserSchema.safeParse({
  email: "invalid-email",
  password: "SecurePassword123!",
});

assert.equal(invalidLoginEmail.success, false);
console.log("Test 12: Invalid login email rejected.");

// Test 13: Unexpected login fields rejected
const extraLoginField = loginUserSchema.safeParse({
  email: "abrar@example.com",
  password: "SecurePassword123!",
  role: "admin",
});

assert.equal(extraLoginField.success, false);
console.log("Test 13: Unexpected login fields rejected.");

// Test 14: Login password is not modified
const originalPassword = "  SecurePassword123!  ";

const unchangedPassword = loginUserSchema.safeParse({
  email: "abrar@example.com",
  password: originalPassword,
});

assert.equal(unchangedPassword.success, true);
assert.equal(unchangedPassword.data.password, originalPassword);

console.log("Test 14: Login password preserved exactly.");
