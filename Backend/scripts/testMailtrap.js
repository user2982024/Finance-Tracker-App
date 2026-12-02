import emailClient from "../configs/email.js";

const sender = {
  email: "hello@demomailtrap.co",
  name: "Finance Tracker",
};

const recipients = [
  {
    email: "sheikhabrar217@gmail.com",
  },
];

try {
  const response = await emailClient.send({
    from: sender,
    to: recipients,
    subject: "Finance Tracker - Email Integration Test",
    text: "Congratulations! Your Finance Tracker backend successfully sent its first test email through Mailtrap.",
    category: "Email Integration Test",
  });

  console.log("Email sent successfully!");
  console.log("Mailtrap response:", response);
} catch (error) {
  console.error("Email delivery failed:", error.message);
}