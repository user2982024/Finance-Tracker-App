import dotenv from "dotenv";

dotenv.config();

const config = {
    port: Number(process.env.PORT) || 5000,
    mongoUri: process.env.MONGO_URI,
    nodeEnv: process.env.NODE_ENV || "development",
    sessionSecret: process.env.SESSION_SECRET,
};

export default config;