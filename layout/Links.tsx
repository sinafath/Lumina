const linksGroups = [
    ["Shop", "All Experiences", "Destinations", "Private Escapes", "Seasonal Journeys"],
    ["Learn", "Journal", "Travel Guides", "Our Curators", "Stories"],
    ["Company", "About Us", "Careers", "Press", "Contact"],
    ["Support", "Help Center", "Safety & Trust", "Privacy Policy", "Terms of Service"],
];

 function Links() {
    return (
        <div className="border border-[#AAA] p-3 w-full">
            <div className="mb-4">
                <div className="text-xl font-bold text-[#F4B942]">Lumina</div>
                <p className="mt-2 text-white">Extraordinary moments, impeccably curated.</p>
            </div>
            <div className="flex flex-col gap-2 xl:flex-row">
                {linksGroups.map(([title, ...links]) => (
                    <section key={title} className="border xl:w-full border-[#AAA] p-2">
                        <h2 className="text-xl text-white">{title}</h2>
                        <div className="mt-2 flex flex-col gap-2">
                            {links.map((link) => (
                                <p key={link} className="text-[#D5D5D5]">{link}</p>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
            <div className="mt-3 border-t border-[#AAA] pt-3 text-center text-white">
                © 2026 Lumina Experiences. All rights reserved. Dubai
            </div>
        </div>
    );
}

export default Links