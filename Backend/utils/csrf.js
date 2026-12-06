import crypto from "node:crypto";

// Generate a cryptographically secure CSRF token
export const generateCsrfToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// Compare submitted and stored CSRF tokens safely
export const compareCsrfToken = (submittedToken, storedToken) => {
  // 1. Validate both token values and their expected format
  if (
    typeof submittedToken !== "string" ||
    typeof storedToken !== "string" ||
    !/^[a-f0-9]{64}$/i.test(submittedToken) ||
    !/^[a-f0-9]{64}$/i.test(storedToken)
  ) {
    return false;
  }

  // 2. Convert hexadecimal tokens into buffers
  const submittedBuffer = Buffer.from(submittedToken, "hex");
  const storedBuffer = Buffer.from(storedToken, "hex");

  // 3. Perform a timing-safe comparison
  return crypto.timingSafeEqual(
    submittedBuffer,
    storedBuffer
  );
};
