import Link from "next/link";
import { Suspense } from "react";
import { getCurrentDictionary } from "./dictionaries";
import { headers } from "next/headers";
import { cn } from "cn";

const style = `text-sm font-medium text-white underline underline-offset-4`

async function SwitchLink() {
  const [{ locale, dictionary }, requestHeaders] =
    await Promise.all([getCurrentDictionary(), headers()]);
  const newPath = (requestHeaders.get("x-pathname") ?? "/")
  .replace(`/${locale}`,`/${locale === "fa" ? "en" : "fa"}`)
  return (
    <Link
      href={newPath}
      className={style}
    > {dictionary["language.switch"]}
    </Link>
  );
}

async function LanguageSwitcher() {
  const { dictionary } = await getCurrentDictionary();
  return (
    <Suspense
      fallback={<span className={cn(style, "cursor-progress")}>
        {dictionary["language.switch"]}
      </span>
      }
    >
      <SwitchLink />
    </Suspense>
  );
}

export default LanguageSwitcher