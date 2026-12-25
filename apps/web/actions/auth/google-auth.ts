// app/actions/auth.ts
"use server";

import { withObservability } from "@/database/lib/observability/with-observability";

import google from "@/database/lib/google";
import { generateState, generateCodeVerifier } from "arctic";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signInWithGoogleActionImpl() {
  const state = generateState();
  const codeVerifier = generateCodeVerifier();

  const url = google.createAuthorizationURL(state, codeVerifier, [
    "openid",
    "email",
    "profile",
  ]);

  const cookieStore = await cookies();
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 10,
  };

  cookieStore.set("google_oauth_state", state, cookieOptions);
  cookieStore.set("google_code_verifier", codeVerifier, cookieOptions);

  redirect(url.toString());
}

export const signInWithGoogleAction = withObservability(
  { module: "google-auth", operation: "signInWithGoogleAction", layer: "action" },
  signInWithGoogleActionImpl,
);

export default signInWithGoogleAction;
