
import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/auth.validator.js";

let passed = 0;
let failed = 0;

const test = (name, condition) => {
  if (condition) {
    console.log(`PASSED: ${name}`);
    passed++;
  } else {
    console.error(`FAILED: ${name}`);
    failed++;
  }
};

// Forgot password tests
const validForgot = forgotPasswordSchema.safeParse({
  email: " TEST@EXAMPLE.COM ",
});

test("Valid forgot-password email", validForgot.success);

test(
  "Email is normalized",
  validForgot.success &&
    validForgot.data.email === "test@example.com"
);

test(
  "Invalid email rejected",
  !forgotPasswordSchema.safeParse({
    email: "invalid-email",
  }).success
);

test(
  "Missing email rejected",
  !forgotPasswordSchema.safeParse({}).success
);

test(
  "Unexpected field rejected",
  !forgotPasswordSchema.safeParse({
    email: "test@example.com",
    password: "unexpected",
  }).success
);

// Reset password tests
const validToken = "a".repeat(64);

test(
  "Valid reset token and password",
  resetPasswordSchema.safeParse({
    token: validToken,
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Uppercase hexadecimal token accepted",
  resetPasswordSchema.safeParse({
    token: "A".repeat(64),
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Invalid token characters rejected",
  !resetPasswordSchema.safeParse({
    token: "g".repeat(64),
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Short token rejected",
  !resetPasswordSchema.safeParse({
    token: "a".repeat(63),
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Long token rejected",
  !resetPasswordSchema.safeParse({
    token: "a".repeat(65),
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Password shorter than 12 characters rejected",
  !resetPasswordSchema.safeParse({
    token: validToken,
    newPassword: "Short123!",
  }).success
);

test(
  "Password longer than 128 characters rejected",
  !resetPasswordSchema.safeParse({
    token: validToken,
    newPassword: "a".repeat(129),
  }).success
);

test(
  "Missing reset token rejected",
  !resetPasswordSchema.safeParse({
    newPassword: "SecurePassword123!",
  }).success
);

test(
  "Missing new password rejected",
  !resetPasswordSchema.safeParse({
    token: validToken,
  }).success
);

test(
  "Unexpected reset field rejected",
  !resetPasswordSchema.safeParse({
    token: validToken,
    newPassword: "SecurePassword123!",
    email: "test@example.com",
  }).success
);

console.log("\nPassword Reset Validator Results");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log(`Total: ${passed + failed}`);

if (failed > 0) {
  process.exitCode = 1;
}
