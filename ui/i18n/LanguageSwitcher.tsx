import Link from "next/link";
import { ComponentProps, Suspense } from "react";
import { getCurrentDictionary, getCurrentLocale } from "./dictionaries";
import { headers } from "next/headers";


async function CustomLink(props: ComponentProps<typeof Link>) {
  const { dictionary } = await getCurrentDictionary();
  return <Link
    className="text-sm font-medium text-white underline underline-offset-4"
    {...props}
  >
    {dictionary["language.switch"]}
  </Link>
}

async function SwitchLink() {
  const [{ currentLocale, otherLocale }, requestHeaders] =
    await Promise.all([getCurrentLocale(), headers()]);
  const pathname = requestHeaders.get("x-pathname") ?? "/";
  console.log(`path:${pathname}`)
  const newPath = pathname.replace(`/${currentLocale}`, `/${otherLocale}`)
  return (
    <CustomLink
      href={newPath}
    />
  );
}

async function LanguageSwitcher() {
  const { otherLocale } = await getCurrentLocale()
  return (
    <Suspense
      fallback={
        <CustomLink
          href={`/${otherLocale}`}
        />
      }
    >
      <SwitchLink />
    </Suspense>
  );
}

export default LanguageSwitcher