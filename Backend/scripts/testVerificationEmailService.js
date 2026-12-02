
import sendVerificationEmailService from "../services/verification-email.service.js";

const testRecipient = "sheikhabrar217@gmail.com";

try {
  const response = await sendVerificationEmailService({
    to: testRecipient,
    fullName: "Finance Tracker Test User",
    verificationCode: "12345678",
  });

  console.log("Verification email service test passed!");
  console.log("Mailtrap response:", response);

} catch (error) {
  console.error(
    "Verification email service test failed:",
    error.message
  );

  process.exitCode = 1;
}
