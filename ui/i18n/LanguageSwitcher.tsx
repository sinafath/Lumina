import Link from 'next/link'
import { getCurrentLocale } from './dictionaries'
import { headers } from 'next/headers';

export default async function ChangeLangButton() {
  const [locale, requestHeaders] = await Promise.all([getCurrentLocale(), headers()]);
  const pathname = requestHeaders.get("x-pathname") ?? "/";
  const otherLocale = locale === 'en' ? 'fa' : 'en'
  const label = otherLocale === 'fa' ? 'فارسی' : 'English'

  const newPath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  return (
    <Link
      href={newPath}
      className={`className="text-sm font-medium text-white underline underline-offset-4"`}
    >
      {label}
    </Link>
  )
}