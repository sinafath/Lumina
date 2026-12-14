import "server-only";

const encodedKey = new TextEncoder().encode(process.env.SESSION_SECRET!);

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
