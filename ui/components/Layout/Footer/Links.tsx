import { Lumina } from "@/ui/components/Icons";

const linksGroups = [
    ["Shop", "All Experiences", "Destinations", "Private Escapes", "Seasonal Journeys"],
    ["Learn", "Journal", "Travel Guides", "Our Curators", "Stories"],
    ["Company", "About Us", "Careers", "Press", "Contact"],
    ["Support", "Help Center", "Safety & Trust", "Privacy Policy", "Terms of Service"],
];

function Links() {
    return (
        <div className="min-w-0 xl:flex-[2_1_0%]">
            <div className="border border-gray-400 p-3 lg:p-4">
                <div className="mb-4">
                    <Lumina/>
                    <p className="mt-2 lg:mt-3 text-white">Extraordinary moments, impeccably curated.</p>
                </div>
                <div className="flex flex-col gap-2 lg:gap-3 md:grid md:grid-cols-2 lg:flex lg:flex-row">
                    {linksGroups.map(([title, ...links]) => (
                        <article key={title} className="border flex flex-col lg:w-full gap-2 lg:gap-3 
                        xl:w-full border-gray-400 p-2 lg:p-3">
                            <h2 className="text-xl lg:text-2xl text-white">{title}</h2>
                            <div className="flex flex-col gap-2">
                                {links.map((link) => (
                                    <a key={link} className="text-gray-300">{link}</a>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
                <div className="mt-3 border-t border-gray-400 pt-3 text-center text-white  
                 flex flex-col items-center lg:flex-row lg:justify-between">
                    <p>© 2026 Lumina Experiences. All rights reserved. Dubai</p>
                    <div className="flex gap-2">
                        <p className="text-white w-fit">
                            &#91;Instagram&#93;
                        </p>
                        <p className="text-white  w-fit">
                            &#91;Pinterest&#93;
                        </p>
                        <p className="text-white w-fit">
                            &#91;LinkedIn&#93;
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Links