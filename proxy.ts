import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import { NextRequest, NextResponse } from "next/server";

const locales = ["en", "fa"] as const;
let defaultLocale = 'en'


function getLocale(request: NextRequest): string {
  // Read the Accept-Language header from the real request
  const headers = {
    'accept-language': request.headers.get('accept-language') || '',
  }
  const languages = new Negotiator({ headers }).languages()
  // Match the preferred languages against your supported locales
  return match(languages, locales, defaultLocale)
}
export function proxy(request:NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )
  if (pathnameHasLocale) return
  const locale = getLocale(request)
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}
export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
}