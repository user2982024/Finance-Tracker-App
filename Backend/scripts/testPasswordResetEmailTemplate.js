
import assert from "node:assert/strict";

import passwordResetEmailTemplate from
  "../templates/emails/password-reset.template.js";

console.log("\nStarting Password Reset Email Template Tests...\n");

const email = passwordResetEmailTemplate({
  fullName: "Sheikh Abrar",
  resetUrl: "http://localhost:5173/reset-password?token=abc123",
});

// Test 1: Subject
assert.equal(
  email.subject,
  "Reset Your Finance Tracker Password"
);
console.log("PASS: Email subject");

// Test 2: Plain-text greeting
assert.ok(email.text.includes("Hello Sheikh Abrar"));
console.log("PASS: Personalized text greeting");

// Test 3: Reset URL in text
assert.ok(email.text.includes(
  "http://localhost:5173/reset-password?token=abc123"
));
console.log("PASS: Reset URL in plain text");

// Test 4: Expiration notice
assert.ok(email.text.includes("15 minutes"));
assert.ok(email.html.includes("15 minutes"));
console.log("PASS: Expiration notice");

// Test 5: HTML greeting
assert.ok(email.html.includes("Hello Sheikh Abrar"));
console.log("PASS: Personalized HTML greeting");

// Test 6: Reset URL in HTML
assert.ok(email.html.includes(
  'href="http://localhost:5173/reset-password?token=abc123"'
));
console.log("PASS: Reset URL in HTML");

// Test 7: HTML escaping
const maliciousEmail = passwordResetEmailTemplate({
  fullName: '<script>alert("test")</script>',
  resetUrl: "http://localhost:5173/reset-password?token=abc123",
});

assert.ok(!maliciousEmail.html.includes("<script>"));
assert.ok(maliciousEmail.html.includes("&lt;script&gt;"));
console.log("PASS: HTML escaping");

// Test 8: Missing name
assert.throws(() => {
  passwordResetEmailTemplate({
    resetUrl: "http://localhost:5173/reset-password",
  });
});
console.log("PASS: Missing name rejection");

// Test 9: Missing reset URL
assert.throws(() => {
  passwordResetEmailTemplate({
    fullName: "Sheikh Abrar",
  });
});
console.log("PASS: Missing URL rejection");

// Test 10: Empty reset URL
assert.throws(() => {
  passwordResetEmailTemplate({
    fullName: "Sheikh Abrar",
    resetUrl: " ",
  });
});
console.log("PASS: Empty URL rejection");

console.log("\nAll 10 Password Reset Email Template Tests Passed!\n");
