import "server-only";

const secret = process.env.SESSION_SECRET;
if (!secret) {
  throw new Error("SESSION_SECRET is required");
}

const encodedKey = new TextEncoder().encode(secret);

const SESSION_MAX_AGE_SECONDS = 24 * 60 * 60;

type CookieOptions = {
  httpOnly: true;
  secure: boolean;
  sameSite: "lax";
  path: "/";
  expires: Date;
};

function getCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000),
  };
}

export type { CookieOptions };
export { encodedKey, getCookieOptions, SESSION_MAX_AGE_SECONDS };
