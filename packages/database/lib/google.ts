import "server-only";
// lib/auth/oauth.ts
import { Google } from "arctic";

if (
  !process.env.GOOGLE_CLIENT_ID ||
  !process.env.GOOGLE_CLIENT_SECRET ||
  !process.env.NEXT_APP_URL
) {
  throw new Error("Missing Google OAuth environment variables");
}

const google = new Google(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  `${process.env.NEXT_APP_URL}/api/auth/google/callback`,
);

export default google;
