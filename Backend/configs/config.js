import dotenv from "dotenv";

dotenv.config();

const config = {
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI,
    nodeEnv: process.env.NODE_ENV || "development",
    sessionSecret: process.env.SESSION_SECRET,
    emailVerificationSecret: process.env.EMAIL_VERIFICATION_SECRET,
    mailtrapApiToken: process.env.MAILTRAP_API_TOKEN,
    mailtrapFromEmail: process.env.MAILTRAP_FROM_EMAIL,
    mailtrapFromName: process.env.MAILTRAP_FROM_NAME,
    frontendUrl: process.env.FRONTEND_URL,
};

if (!config.emailVerificationSecret) {
  throw new Error("EMAIL_VERIFICATION_SECRET is not configured.");
}

export default config;