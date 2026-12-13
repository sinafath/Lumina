import { Suspense } from "react";
import Link from "next/link";
import { Lumina } from "@/ui/components/Icons";
import SwitchLink from "@/ui/lib/i18n/SwitchLink";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import HeaderMenu from "./HeaderMenu";

const headerLinks = [
  { key: "experiences", href: "/search" },
  { key: "destinations", href: "/destinations" },
] as const;

async function Header() {
  const {
    dictionary: { header, language },
  } = await getCurrentDictionary();
  return (
    <header className="flex items-center justify-between border border-gray-400 bg-gray-900 p-3 lg:p-4 w-full">
      <Lumina />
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
        <SwitchLink>
          {language.switch}
        </SwitchLink>
        <Suspense fallback={<div aria-hidden className="h-8 w-6" />}>
          <HeaderMenu />
        </Suspense>
      </div>
    </header>
  );
}

export default Header;
