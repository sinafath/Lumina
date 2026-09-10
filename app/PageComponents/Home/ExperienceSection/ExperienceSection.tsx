type ExperienceSectionProps = {
    title: string;
    details: string;
    image: string;
    rating?: string;
    action?: string;
};

const experiences = [
    {
        title: "Private Sunset Yacht",
        details: "Dubai • 4 hours",
        rating: "★ 4.98 (33)",
        image: "/amein-shareef77-HlIH5xlq_ig-unsplash 1.png",
    },
];

function ExperienceSection() {
    return (
        <section className="border border-[#AAA]">
            {experiences.map(({ title, details, image, rating }) => (<>
                <div className="flex flex-col items-start justify-between gap-1  p-3">
                    <h2 className="text-lg text-white">{title}</h2>
                    <div className=" flex flex-row  justify-between items-start w-full">
                        <p className="text-base text-[#EBEBEA]">{details}</p>
                         <span className="text-base text-[#F4B942]">{rating}</span> 

                    </div>

                </div>
                <div className="border-t border-[#AAA] p-3">
                    <img src={image} className="h-[283px] w-full object-cover" alt={title} />
                </div>
            </>
            )
            )}

        </section>
    );
}

export default ExperienceSection