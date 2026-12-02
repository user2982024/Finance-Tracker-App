import { sendEmailService } from "../services/email-delivery.service.js";

try {
  const response = await sendEmailService({
    to: "sheikhabrar217@gmail.com",
    subject: "Finance Tracker - Delivery Service Test",
    text: "Our reusable email delivery service is working successfully!",
    html: `
      <h2>Finance Tracker</h2>
      <p>Our reusable email delivery service is working successfully!</p>
    `,
  });

  console.log("Email delivery service test passed!");
  console.log("Mailtrap response:", response);
} catch (error) {
  console.error("Test failed:", error.message);
}