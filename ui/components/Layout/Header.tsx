import { Lumina } from "@/ui/components/Icons";
import LanguageSwitcher from "@/ui/lib/i18n/LanguageSwitcher";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

const headerLinks = [
  "journal",
  "experiences",
  "destinations",
] as const;

async function Header() {
  const {
    dictionary: { header },
  } = await getCurrentDictionary();

  return (
    <header className="flex items-center justify-between border border-gray-400 bg-gray-900 p-3 lg:p-4 w-full">
      <Lumina />
      <div className="flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-3">
          {headerLinks.map((key) => (
            <p key={key} className="text-gray-200 font-googleSans text-lg">
              {header[key]}
            </p>
          ))}
        </div>
        <LanguageSwitcher />
        <button aria-label={header.openMenu} className="flex w-6 flex-col gap-1.5">
          {[1, 2, 3].map((id) => (
            <span key={id} className="h-0.5 w-full bg-white" />
          ))}
        </button>
      </div>
    </header>
  );
}

export default Header;
