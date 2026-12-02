import emailClient from "../configs/email.js";
import config from "../configs/config.js";

export const sendEmailService = async ({ to, subject, text, html }) => {
  try {
    const response = await emailClient.send({
      from: {
        email: config.mailtrapFromEmail,
        name: config.mailtrapFromName,
      },
      to: [
        {
          email: to,
        },
      ],
      subject,
      text,
      html,
      category: "Finance Tracker",
    });

    return response;
  } catch (error) {
    console.error("Email delivery failed:", error.message);

    throw new Error("Unable to send email.");
  }
};
