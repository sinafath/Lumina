// proxy.ts
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale } from '@/ui/lib/i18n/locales'
import { checkRateLimit, getClientIpFromHeaders } from '@/database/lib/rate-limit/rate-limit-core'

function getLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value
  const savedLocale = locales.find((locale) => locale === cookieLocale)
  if (savedLocale) return savedLocale

  const requestedLanguages = new Negotiator({
    headers: {
      'accept-language':
        request.headers.get('accept-language') || '',
    },
  }).languages()

  const languages = requestedLanguages.flatMap((language) => {
    if (language === '*') return []

    try {
      return Intl.getCanonicalLocales(language)
    } catch (error) {
      if (error instanceof RangeError) return []
      throw error
    }
  })

  if (languages.length === 0) return defaultLocale

  return match(languages, locales, defaultLocale)
}

const PUBLIC_FILE = /\.(.*)$/

const PROXY_RATE_LIMIT = 300
const PROXY_RATE_WINDOW_MS = 60 * 1000

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/_next') || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next()
  }

  const ip = getClientIpFromHeaders(request.headers)
  const rateLimit = await checkRateLimit(
    `proxy:ip:${ip}`,
    PROXY_RATE_LIMIT,
    PROXY_RATE_WINDOW_MS,
  )
  if (!rateLimit.ok) {
    return new NextResponse('Too many requests. Please try again later.', {
      status: 429,
      headers: rateLimit.retryAfter
        ? { 'Retry-After': String(rateLimit.retryAfter) }
        : undefined,
    })
  }

  if (pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  const pathnameLocale = locales.find(
    (locale) =>
      pathname.startsWith(`/${locale}/`) ||
      pathname === `/${locale}`
  )

  if (!pathnameLocale) {
    const locale = getLocale(request)

    const url = request.nextUrl.clone()
    url.pathname = `/${locale}${pathname}`

    const response = NextResponse.redirect(url)
    response.cookies.set('NEXT_LOCALE', locale, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 365,
      path: '/',
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
    })
    return response
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', pathname)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
  response.cookies.set('NEXT_LOCALE', pathnameLocale, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
  })
  return response
}

export const config = {
  matcher: [
    '/((?!_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)',
  ],
}