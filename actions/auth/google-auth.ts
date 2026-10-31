// app/actions/auth.ts
"use server";

import google from "@/database/lib/google";
import { generateState, generateCodeVerifier } from "arctic";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signInWithGoogleAction() {
  const state = generateState();
  const codeVerifier = generateCodeVerifier();

  // Arctic generates the full URL with PKCE params automatically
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
