import Link from "next/link";
import { ComponentProps, Suspense } from "react";
import { getCurrentDictionary, getCurrentLocale } from "./dictionaries";
import { headers } from "next/headers";
import { cn } from "cn";


async function CustomLink({ className, ...props }: ComponentProps<typeof Link>) {
  const { dictionary } = await getCurrentDictionary();
  return <Link
    className={
      cn(
        `text-sm font-medium text-white
         underline underline-offset-4`
        , className)
    }
    {...props}
  >
    {dictionary["language.switch"]}
  </Link>
}

async function SwitchLink() {
  const [currentLocale, requestHeaders] =
    await Promise.all([getCurrentLocale(), headers()]);
  const pathname = requestHeaders.get("x-pathname") ?? "/";
  console.log(`path:${pathname}`)
  const newPath = pathname.replace(`/${currentLocale}`, 
    `/${currentLocale === "fa" ? "en" : "fa"}`)
  return (
    <CustomLink
      href={newPath}
    />
  );
}

async function LanguageSwitcher() {
  return (
    <Suspense
      fallback={
        <CustomLink
          href={`/`}
        />
      }
    >
      <SwitchLink />
    </Suspense>
  );
}

export default LanguageSwitcher