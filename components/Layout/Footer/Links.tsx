import { Lumina } from "@/components/Icons";

const linksGroups = [
    ["Shop", "All Experiences", "Destinations", "Private Escapes", "Seasonal Journeys"],
    ["Learn", "Journal", "Travel Guides", "Our Curators", "Stories"],
    ["Company", "About Us", "Careers", "Press", "Contact"],
    ["Support", "Help Center", "Safety & Trust", "Privacy Policy", "Terms of Service"],
];

function Links() {
    return (
        <div className="min-w-0 xl:flex-[2_1_0%]">
            <div className="border border-[#AAA] p-3 lg:p-4">
                <div className="mb-4">
                    <Lumina/>
                    <p className="mt-2 lg:mt-3 text-white">Extraordinary moments, impeccably curated.</p>
                </div>
                <div className="flex flex-col gap-2 lg:gap-3 md:flex-row md:flex-wrap lg:flex-nowrap">
                    {linksGroups.map(([title, ...links]) => (
                        <section key={title} className="border md:w-[calc(50%-.4rem)] flex flex-col gap-2 lg:gap-3 
                        xl:w-full border-[#AAA] p-2 lg:p-3">
                            <h2 className="text-xl lg:text-2xl text-white">{title}</h2>
                            <div className="flex flex-col gap-2">
                                {links.map((link) => (
                                    <a key={link} className="text-[#D5D5D5]">{link}</a>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
                <div className="mt-3 border-t border-[#AAA] pt-3 text-center text-white  
                 flex flex-col items-center lg:flex-row lg:justify-between">
                    <p>© 2026 Lumina Experiences. All rights reserved. Dubai</p>
                    <div className="flex gap-2">
                        <p className="text-[#FFF] w-fit">
                            &#91;Instagram&#93;
                        </p>
                        <p className="text-[#FFF]  w-fit">
                            &#91;Pinterest&#93;
                        </p>
                        <p className="text-[#FFF] w-fit">
                            &#91;LinkedIn&#93;
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Links