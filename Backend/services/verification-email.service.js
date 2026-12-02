import { sendEmailService } from "./email-delivery.service.js";
import verificationEmailTemplate from "../templates/emails/verification-email.template.js";

// Sends an email containing the user's verification code.
const sendVerificationEmailService = async ({
  to,
  fullName,
  verificationCode,
}) => {
  // Generate the verification email content.
  const email = verificationEmailTemplate({
    fullName,
    verificationCode,
  });

  // Deliver the email through the configured email provider.
  const response = await sendEmailService({
    to,
    subject: email.subject,
    text: email.text,
    html: email.html,
  });

  return response;
};

export default sendVerificationEmailService;
