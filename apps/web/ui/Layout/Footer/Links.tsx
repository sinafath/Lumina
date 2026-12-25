import Link from "next/link";
import { Lumina, PiPinterestLogoThin, PiLinkedinLogoThin, PiTwitterLogoThin } from "@/ui/components/Icons";
import { getCurrentDictionary, type Dictionary } from "@/shared/i18n/dictionaries";
import { ModeToggle } from "@/ui/components/DarkMode/DarkMode";
import { cn } from "cn";

type FooterKey = keyof Dictionary["footer"];

const firstRowLinks: Record<string, string> = {
  allExperiences: "/search",
  destinations: "/destinations",
  wellness: "/search?category=wellness",
  art: "/search?category=art",
};

const linksGroups: FooterKey[][] = [
  ["shop", "allExperiences", "destinations", "wellness", "art"],
  ["learn", "journal", "travelGuides", "ourCurators", "stories"],
  ["company", "aboutUs", "careers", "press", "contact"],
  ["support", "helpCenter", "safetyTrust", "privacyPolicy", "terms"],
];

async function Links({className}:{className?:string}) {
  const {
    dictionary: { footer },
  } = await getCurrentDictionary();

  return (
    <div className={cn("min-w-0 xl:col-span-2 border border-gray-400 p-3 lg:p-4",className)}>
        <div className="mb-4">
          <Lumina />
          <p className="mt-2 lg:mt-3 text-white">{footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 lg:gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-row">
          {linksGroups.map(([titleKey, ...linkKeys], groupIndex) => (
            <article
              key={titleKey}
              className="border flex flex-col lg:w-full gap-2 lg:gap-3 xl:w-full border-gray-400 p-2 lg:p-3"
            >
              <h2 className="text-xl lg:text-2xl text-white">{footer[titleKey]}</h2>
              <div className="flex flex-col gap-2">
                {linkKeys.map((key) => {
                  if (groupIndex === 0) {
                    return (
                      <Link
                        key={key}
                        href={firstRowLinks[key] ?? "#"}
                        className="text-gray-300"
                      >
                        {footer[key]}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={key}
                      className="text-gray-300 opacity-50 cursor-not-allowed"
                      aria-disabled="true"
                    >
                      {footer[key]}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-3 border-t border-gray-400 pt-3 text-center text-white flex flex-col items-center lg:flex-row lg:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex gap-2">
            <ModeToggle />
            <PiPinterestLogoThin className="text-2xl cursor-pointer" />
            <PiLinkedinLogoThin className="text-2xl cursor-pointer" />
            <PiTwitterLogoThin className="text-2xl cursor-pointer" />
          </div>
        </div>
    </div>
  );
}

export default Links;
