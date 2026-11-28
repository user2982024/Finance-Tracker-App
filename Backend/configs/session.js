import session from "express-session";
import MongoStore from "connect-mongo";

import config from "./config.js";

// Ensure the session secret is configured.
if (!config.sessionSecret) {
    throw new Error("SESSION_SECRET is not configured.");
}

const sessionMiddleware = session({
    name: "finance.sid",
    secret: config.sessionSecret,

    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: config.mongoUri,
        collectionName: "sessions",
        ttl: 7 * 24 * 60 * 60,
        autoRemove: "native",
    }),

    cookie: {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: "/",
    },
});

export default sessionMiddleware;
