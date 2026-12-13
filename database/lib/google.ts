import "server-only";
// lib/auth/oauth.ts
import { Google } from "arctic";

 const google = new Google(
  process.env.GOOGLE_CLIENT_ID!,
  process.env.GOOGLE_CLIENT_SECRET!,
  `${process.env.NEXT_APP_URL}/api/auth/google/callback`
);

export default google
