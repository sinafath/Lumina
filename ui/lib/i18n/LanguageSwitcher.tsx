import Link from "next/link";
import { Suspense } from "react";
import { getCurrentDictionary } from "./dictionaries";
import { headers } from "next/headers";
import { cn } from "@/ui/lib/utils"; // یا مسیر معتبر cn در پروژه

const style = "text-sm font-medium text-white underline underline-offset-4";

async function SwitchLink() {
  const [
    {
      locale,
      dictionary: { language },
    },
    requestHeaders,
  ] = await Promise.all([getCurrentDictionary(), headers()]);

  const targetLocale = locale === "fa" ? "en" : "fa";
  const currentPath = requestHeaders.get("x-pathname") ?? `/${locale}`;

  // تعویض لوکال جاری در ابتدای مسیر
  const newPath = currentPath.startsWith(`/${locale}`)
    ? currentPath.replace(`/${locale}`, `/${targetLocale}`)
    : `/${targetLocale}${currentPath}`;

  return (
    <Link href={newPath} className={style}>
      {language.switch}
    </Link>
  );
}

async function LanguageSwitcher() {
  const {
    dictionary: { language },
  } = await getCurrentDictionary();

  return (
    <Suspense
      fallback={
        <span className={cn(style, "cursor-progress")}>
          {language.switch}
        </span>
      }
    >
      <SwitchLink />
    </Suspense>
  );
}

export default LanguageSwitcher;
