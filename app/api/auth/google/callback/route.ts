import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { SignJWT} from "jose"; // We use this to sign the cookie
import google from "@/database/lib/google";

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
    // 1. Validate the code (Arctic)
    const tokens = await google.validateAuthorizationCode(code, storedCodeVerifier!);
    
    // 2. Fetch User Data
    const googleUserResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${tokens.accessToken}` }
    });
    const googleUser = await googleUserResponse.json();

    // 3. HERE IS WHERE SESSION_SECRET IS USED
    // We create a "signed" session token (JWT)
    const secret = new TextEncoder().encode(process.env.SESSION_SECRET);
    
    const sessionToken = await new SignJWT({ 
        email: googleUser.email,
        sub: googleUser.sub // Unique Google ID
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("24h")
      .sign(secret); // <--- BOOM. Using the secret here.

    // 4. Set the cookie
    cookieStore.set("session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/"
    });

    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));

  } catch (e) {
    return new NextResponse("Failed to validate code", { status: 500 });
  }
}
