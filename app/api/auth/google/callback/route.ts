import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import google from "@/database/lib/google";
import { createSession } from "@/database/lib/session";
import { upsertUserByEmail } from "@/database/repositories";

interface GoogleUserInfo {
  sub: string;    
  email: string;
  email_verified: boolean;
  name?: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
}


export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookieStore = await cookies();
  const storedState = cookieStore.get("google_oauth_state")?.value;
  const storedCodeVerifier = cookieStore.get("google_code_verifier")?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return new NextResponse("Invalid state or code", { status: 400 });
  }

  try {
    const tokens = await google.validateAuthorizationCode(code, storedCodeVerifier!);
    
    const googleUserResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${tokens.accessToken()}` } 
    });
    
    if (!googleUserResponse.ok) throw new Error("Failed to fetch user");
    const googleUser:GoogleUserInfo = await googleUserResponse.json();

    const fullName =
      [googleUser.given_name, googleUser.family_name].filter(Boolean).join(" ") ||
      googleUser.name;

    const user = await upsertUserByEmail(
      googleUser.email.toLowerCase(),
      fullName,
      googleUser.picture,
    );

    await createSession({
      userId: String(user.id),
      email: user.email,
      role: user.role,
    });

    cookieStore.delete("google_oauth_state");
    cookieStore.delete("google_code_verifier");

    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));

  } catch (e) {
    console.error("OAuth Callback Error:", e);
    return new NextResponse("Failed to validate code", { status: 500 });
  }
}
