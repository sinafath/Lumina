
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

    ...(process.env.NODE_ENV === "development" && {
        transport: {
            target: "pino-pretty",
            options: {
                colorize: true,
                translateTime: "SYS:standard",
            },
        },
    }),
});

export default logger;
