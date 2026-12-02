
import verificationEmailTemplate from "../templates/emails/verification-email.template.js";

const testFullName = "Abrar <Sheikh> & Associates";
const testVerificationCode = "12345678";

try {
  const email = verificationEmailTemplate({
    fullName: testFullName,
    verificationCode: testVerificationCode,
  });

  // Test 1: Subject
  if (email.subject !== "Verify your Finance Tracker account") {
    throw new Error("Subject test failed.");
  }

  // Test 2: Plain-text name
  if (!email.text.includes(testFullName)) {
    throw new Error("Plain-text name test failed.");
  }

  // Test 3: HTML name escaping
  if (!email.html.includes("Abrar &lt;Sheikh&gt; &amp; Associates")) {
    throw new Error("HTML name escaping test failed.");
  }

  // Test 4: Verification code in plain text
  if (!email.text.includes(testVerificationCode)) {
    throw new Error("Plain-text verification code test failed.");
  }

  // Test 5: Verification code in HTML
  if (!email.html.includes(testVerificationCode)) {
    throw new Error("HTML verification code test failed.");
  }

  // Test 6: Expiry notice
  if (
    !email.text.includes("10 minutes") ||
    !email.html.includes("10 minutes")
  ) {
    throw new Error("Expiry notice test failed.");
  }

  // Test 7: Invalid verification code
  let invalidCodeRejected = false;

  try {
    verificationEmailTemplate({
      fullName: "Test User",
      verificationCode: "12345",
    });
  } catch {
    invalidCodeRejected = true;
  }

  if (!invalidCodeRejected) {
    throw new Error("Invalid verification code was not rejected.");
  }

  console.log("All verification email template tests passed!");

} catch (error) {
  console.error("Verification email template test failed:", error.message);
  process.exitCode = 1;
}
