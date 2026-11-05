import { Lumina, PiPinterestLogoThin, PiLinkedinLogoThin, PiTwitterLogoThin } from "@/ui/components/Icons";
import { getCurrentDictionary, type Dictionary } from "@/ui/lib/i18n/dictionaries";
import { ModeToggle } from "../../DarkMode/DarkMode";

type FooterKey = keyof Dictionary["footer"];

const linksGroups: FooterKey[][] = [
  ["shop", "allExperiences", "destinations", "privateEscapes", "seasonalJourneys"],
  ["learn", "journal", "travelGuides", "ourCurators", "stories"],
  ["company", "aboutUs", "careers", "press", "contact"],
  ["support", "helpCenter", "safetyTrust", "privacyPolicy", "terms"],
];

async function Links() {
  const {
    dictionary: { footer },
  } = await getCurrentDictionary();

  return (
    <div className="min-w-0 xl:flex-[2_1_0%]">
      <div className="border border-gray-400 p-3 lg:p-4">
        <div className="mb-4">
          <Lumina />
          <p className="mt-2 lg:mt-3 text-white">{footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 lg:gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-row">
          {linksGroups.map(([titleKey, ...linkKeys]) => (
            <article
              key={titleKey}
              className="border flex flex-col lg:w-full gap-2 lg:gap-3 xl:w-full border-gray-400 p-2 lg:p-3"
            >
              <h2 className="text-xl lg:text-2xl text-white">{footer[titleKey]}</h2>
              <div className="flex flex-col gap-2">
                {linkKeys.map((key) => (
                  <a key={key} className="text-gray-300">
                    {footer[key]}
                  </a>
                ))}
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
    </div>
  );
}

export default Links;
