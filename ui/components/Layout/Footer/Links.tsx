import { Lumina, PiPinterestLogoThin, PiLinkedinLogoThin, PiTwitterLogoThin } from "@/ui/components/Icons";
import { getCurrentDictionary, type MessageKey } from "@/ui/lib/i18n/dictionaries";
import { ModeToggle } from "../../DarkMode/DarkMode";

const linksGroups: MessageKey[][] = [
    ["footer.shop", "footer.allExperiences", "footer.destinations", "footer.privateEscapes", "footer.seasonalJourneys"],
    ["footer.learn", "footer.journal", "footer.travelGuides", "footer.ourCurators", "footer.stories"],
    ["footer.company", "footer.aboutUs", "footer.careers", "footer.press", "footer.contact"],
    ["footer.support", "footer.helpCenter", "footer.safetyTrust", "footer.privacyPolicy", "footer.terms"],
];

async function Links() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <div className="min-w-0 xl:flex-[2_1_0%]">
            <div className="border border-gray-400 p-3 lg:p-4">
                <div className="mb-4">
                    <Lumina />
                    <p className="mt-2 lg:mt-3 text-white">{dictionary["footer.tagline"]}</p>
                </div>
                <div className="flex flex-col gap-2 lg:gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-row">
                    {linksGroups.map(([titleKey, ...linkKeys]) => (
                        <article key={titleKey} className="border flex flex-col lg:w-full gap-2 lg:gap-3 xl:w-full border-gray-400 p-2 lg:p-3">
                            <h2 className="text-xl lg:text-2xl text-white">{dictionary[titleKey]}</h2>
                            <div className="flex flex-col gap-2">
                                {linkKeys.map((key) => (
                                    <a key={key} className="text-gray-300">{dictionary[key]}</a>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
                <div className="mt-3 border-t border-gray-400 pt-3 text-center text-white flex flex-col items-center lg:flex-row lg:justify-between">
                    <p>{dictionary["footer.copyright"]}</p>
                    <div className="flex gap-2">
                        <ModeToggle/>
                        <PiPinterestLogoThin className="text-2xl cursor-pointer"/>
                        <PiLinkedinLogoThin className="text-2xl cursor-pointer"/>
                        <PiTwitterLogoThin className="text-2xl cursor-pointer"/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Links;
