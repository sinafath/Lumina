import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "@/shared/i18n/locales";

const PUBLIC_FILE = /\..*$/;

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith("/_next") || PUBLIC_FILE.test(pathname)) {
        return NextResponse.next();
    }

    if (pathname.startsWith("/api")) {
        return NextResponse.next();
    }

    const pathnameLocale = locales.find(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );

    if (!pathnameLocale) {
        const locale = request.cookies.get("NEXT_LOCALE")?.value || defaultLocale;
        const safeLocale = locales.includes(locale as (typeof locales)[number])
            ? locale
            : defaultLocale;
        const url = request.nextUrl.clone();
        url.pathname = `/${safeLocale}${pathname}`;
        const response = NextResponse.redirect(url);
        response.cookies.set("NEXT_LOCALE", safeLocale, {
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 365,
            path: "/",
            sameSite: "lax",
            secure: request.nextUrl.protocol === "https:",
        });
        return response;
    }

    const isLoginPage = pathname === `/${pathnameLocale}/login` || pathname.endsWith("/login");
    const hasSession = Boolean(request.cookies.get("session")?.value);

    if (!isLoginPage && !hasSession) {
        const url = request.nextUrl.clone();
        url.pathname = `/${pathnameLocale}/login`;
        return NextResponse.redirect(url);
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-pathname", pathname);

    const response = NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
    response.cookies.set("NEXT_LOCALE", pathnameLocale, {
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 365,
        path: "/",
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
    });
    return response;
}

export const config = {
    matcher: ["/((?!_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
