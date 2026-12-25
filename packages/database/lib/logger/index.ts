
import "server-only";

import pino from "pino";

const logger = pino({
    level: process.env.LOG_LEVEL ?? "info",

    redact: {
        paths: [
            "password",
            "token",
            "accessToken",
            "refreshToken",
            "authorization",
            "hashPassword",
            "cookie",
            "headers.cookie",
            "headers.authorization",
        ],
        censor: "[REDACTED]",
    },
});

export default logger;
