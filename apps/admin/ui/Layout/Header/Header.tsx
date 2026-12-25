import Link from "next/link";
import { Lumina } from "@/ui/components/Icons";
import SwitchLink from "@/shared/i18n/SwitchLink";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import HeaderMenu from "./HeaderMenu";
import { ModeToggle } from "@/ui/components/DarkMode/DarkMode";

async function Header() {
  const {
    locale,
    dictionary: { language },
  } = await getCurrentDictionary();
  return (
    <header className="flex items-center justify-between max-w-7xl mx-auto border border-gray-400 bg-gray-900 p-3 lg:p-4 w-full">
      <Link href={`/${locale}`} aria-label="Home">
        <Lumina />
      </Link>
      <div className="flex items-center gap-4">
        <SwitchLink>{language.switch}</SwitchLink>
        <ModeToggle />
        <HeaderMenu />
      </div>
    </header>
  );
}

export default Header;