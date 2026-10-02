"use client";

import { useState } from "react";
import { ParagraphBig } from "@/components/Paragraphs";

const preview = "Discover the magic of the Mediterranean from a new perspective. Your private sunset yacht experience offers a secluded journey along the coast, away from crowded harbors and tourist boats.";
const remainingDescription = "Accompanied by an experienced captain and a professional crew, you will enjoy a three-hour cruise featuring premium open-bar service, a bespoke charcuterie and seafood platter, and comfortable lounging areas both on deck and in the salon. This is more than a boat ride — it is a private, tailored moment of tranquility and elegance designed for those who appreciate the finer things in life.";

function ExperienceDescription() {
    const [expanded, setExpanded] = useState(false);

    return (
        <ParagraphBig className="text-[#D5D5D5] lg:text-lg">
            {preview}{expanded ? ` ${remainingDescription}` : "..."}{" "}
            <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
                className="text-[#F4B942]"
            >
                {expanded ? "less" : "more"}
            </button>
        </ParagraphBig>
    );
}

export default ExperienceDescription