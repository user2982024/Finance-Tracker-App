import crypto from "node:crypto";

// Password reset token validity: 15 minutes
const PASSWORD_RESET_TOKEN_EXPIRY = 15 * 60 * 1000;

// 1. Generate a cryptographically secure random token
export const generatePasswordResetToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// 2. Generate a SHA-256 hash of the reset token
export const hashPasswordResetToken = (token) => {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/i.test(token)) {
    throw new Error("Invalid password reset token.");
  }

  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};

// 3. Compare the submitted token with its stored hash
export const comparePasswordResetToken = (
  submittedToken,
  storedTokenHash
) => {
  if (
    typeof submittedToken !== "string" ||
    !/^[a-f0-9]{64}$/i.test(submittedToken) ||
    typeof storedTokenHash !== "string" ||
    !/^[a-f0-9]{64}$/i.test(storedTokenHash)
  ) {
    return false;
  }

  const submittedHash = hashPasswordResetToken(submittedToken);

  const submittedBuffer = Buffer.from(submittedHash, "hex");
  const storedBuffer = Buffer.from(storedTokenHash, "hex");

  return crypto.timingSafeEqual(
    submittedBuffer,
    storedBuffer
  );
};

// 4. Generate the token expiration timestamp
export const generatePasswordResetExpiry = () => {
  return new Date(Date.now() + PASSWORD_RESET_TOKEN_EXPIRY);
};
