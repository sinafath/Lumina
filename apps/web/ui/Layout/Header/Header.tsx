import { Suspense } from "react";
import Link from "next/link";
import { Lumina } from "@/ui/components/Icons";
import SwitchLink from "@/shared/i18n/SwitchLink";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import HeaderMenu from "./HeaderMenu";
import headerLinks from "./headerLinks";

async function Header() {
  const {
    dictionary: { header, language },
  } = await getCurrentDictionary();
  return (
    <header className="flex items-center justify-between border border-gray-400 bg-gray-900 p-3 lg:p-4 w-full">
      <Link href={`/`} aria-label="Home">
        <Lumina />
      </Link>
      <div className="flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-3">
          {headerLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="text-gray-200 cursor-pointer text-lg"
            >
              {header[key]}
            </Link>
          ))}
        </div>
        <Suspense
          fallback={
            <span aria-hidden className="invisible w-9 text-sm font-medium text-white">
              {language.switch}
            </span>
          }
        >
          <SwitchLink>
            {language.switch}
          </SwitchLink>
        </Suspense>
        <Suspense fallback={<div aria-hidden className="h-9 w-9" />}>
          <HeaderMenu />
        </Suspense>
      </div>
    </header>
  );
}

export default Header;
