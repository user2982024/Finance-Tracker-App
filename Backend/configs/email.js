import { MailtrapClient } from "mailtrap";
import config from "./config.js";

// Ensure the Mailtrap API token is configured.
if (!config.mailtrapApiToken) {
  throw new Error("MAILTRAP_API_TOKEN is not configured.");
}

// Create a reusable Mailtrap client.
const emailClient = new MailtrapClient({
  token: config.mailtrapApiToken,
});

export default emailClient;