import { ParagraphBig } from "@/components/Paragraphs";

const preview = "Discover the magic of the Mediterranean from a new perspective. Your private sunset yacht experience offers a secluded journey along the coast, away from crowded harbors and tourist boats.";
const remainingDescription = "Accompanied by an experienced captain and a professional crew, you will enjoy a three-hour cruise featuring premium open-bar service, a bespoke charcuterie and seafood platter, and comfortable lounging areas both on deck and in the salon. This is more than a boat ride — it is a private, tailored moment of tranquility and elegance designed for those who appreciate the finer things in life.";

function ExperienceDescription() {
    return (
        <ParagraphBig className="text-[#D5D5D5] lg:text-lg">
            <label className="cursor-pointer xl:cursor-default">
                <input
                    type="checkbox"
                    aria-label="Toggle full experience description"
                    className="peer sr-only xl:hidden"
                />
                {preview}
                <span className="peer-checked:hidden xl:hidden">..</span>
                <span className="peer-checked:hidden text-[#F4B942] xl:hidden"> more</span>
                <span className="hidden peer-checked:inline xl:inline">
                    {` ${remainingDescription} `}
                    <span className="text-[#F4B942] xl:hidden">less</span>
                </span>
            </label>
        </ParagraphBig>
    );
}

export default ExperienceDescription