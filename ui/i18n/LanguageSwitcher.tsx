import { headers } from "next/headers";
import { getCurrentLocale } from "./dictionaries";

async function LanguageSwitcher() {
  const [locale, requestHeaders] = await Promise.all([getCurrentLocale(), headers()]);
  const pathname = requestHeaders.get("x-pathname") ?? "/";
  const nextLocale = locale === "en" ? "fa" : "en";
  const href = `/${nextLocale}${pathname}`;
  const label = locale === "en" ? "فارسی" : "English";

  return (
    <a
      href={href}
      lang={nextLocale}
      hrefLang={nextLocale}
      className="text-sm font-medium text-white underline underline-offset-4"
    >
      {label}
    </a>
  );
}

export default LanguageSwitcher;
