
import assert from "node:assert/strict";

import config from "../configs/config.js";
import errorMiddleware from "../middlewares/error.middleware.js";

// Mock Express response
const createMockResponse = (headersSent = false) => {
  return {
    headersSent,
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
};

// Mock Express request
const createMockRequest = () => ({
  method: "POST",
  originalUrl: "/api/test",
});

const runTests = () => {
  const originalNodeEnv = config.nodeEnv;
  const originalConsoleError = console.error;

  // Suppress expected error logs during testing
  console.error = () => {};

  try {
    config.nodeEnv = "development";

    console.log("\nStarting Global Error Middleware Tests...\n");

    // Test 1: Duplicate MongoDB error
    {
      const err = new Error("Duplicate key");
      err.code = 11000;

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 409);
      assert.equal(
        res.responseBody.message,
        "A record with this information already exists."
      );

      console.log("Test 1: Duplicate MongoDB error handled.");
    }

    // Test 2: Mongoose validation error
    {
      const err = new Error("Validation failed");
      err.name = "ValidationError";

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 400);
      assert.equal(
        res.responseBody.message,
        "Database validation failed."
      );

      console.log("Test 2: Mongoose validation error handled.");
    }

    // Test 3: Invalid MongoDB ObjectId
    {
      const err = new Error("Invalid ObjectId");
      err.name = "CastError";

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 400);
      assert.equal(
        res.responseBody.message,
        "Invalid resource identifier."
      );

      console.log("Test 3: Invalid ObjectId error handled.");
    }

    // Test 4: Zod validation error
    {
      const err = new Error("Invalid request");
      err.name = "ZodError";

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 400);
      assert.equal(
        res.responseBody.message,
        "Request validation failed."
      );

      console.log("Test 4: Zod validation error handled.");
    }

    // Test 5: Known application error
    {
      const err = new Error("Duplicate account");
      err.code = "EMAIL_ALREADY_EXISTS";

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 409);
      assert.equal(
        res.responseBody.message,
        "An account with this email already exists."
      );

      console.log("Test 5: Known application error handled.");
    }

    // Test 6: Unexpected server error
    {
      const err = new Error("Sensitive internal database details");

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 500);
      assert.equal(
        res.responseBody.message,
        "Internal server error."
      );

      console.log("Test 6: Unexpected server error handled safely.");
    }

    // Test 7: Production must not expose stack traces
    {
      config.nodeEnv = "production";

      const err = new Error("Internal production error");

      const req = createMockRequest();
      const res = createMockResponse();

      errorMiddleware(err, req, res, () => {});

      assert.equal(res.statusCode, 500);
      assert.equal("stack" in res.responseBody, false);

      console.log("Test 7: Production response excludes stack traces.");
    }

    // Test 8: Already-sent response
    {
      const err = new Error("Response already sent");

      const req = createMockRequest();
      const res = createMockResponse(true);

      let forwardedError = null;

      errorMiddleware(err, req, res, (nextError) => {
        forwardedError = nextError;
      });

      assert.equal(forwardedError, err);
      assert.equal(res.statusCode, null);
      assert.equal(res.responseBody, null);

      console.log("Test 8: Already-sent response forwarded correctly.");
    }

    console.log("\nAll Global Error Middleware tests passed!");
  } finally {
    config.nodeEnv = originalNodeEnv;
    console.error = originalConsoleError;
  }
};

try {
  runTests();
} catch (error) {
  console.error("\nGlobal Error Middleware tests failed:");
  console.error(error);
  process.exitCode = 1;
}
