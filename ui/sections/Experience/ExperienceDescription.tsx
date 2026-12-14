import { ParagraphBig } from "@/ui/components/Paragraphs";

type ExperienceDescriptionProps = {
    preview: string;
    remainingDescription: string;
    labels: {
        more: string;
        less: string;
    };
};

function ExperienceDescription({ preview, remainingDescription,
     labels: { more, less } }: ExperienceDescriptionProps) {
    return (
        <ParagraphBig className="text-gray-300 lg:text-lg">
            <label className="cursor-pointer xl:cursor-default">
                <input
                    type="checkbox"
                    className="peer sr-only xl:hidden"
                />
                {preview}
                <span className="peer-checked:hidden xl:hidden">...</span>
                <span className="peer-checked:hidden text-primary-300 xl:hidden"> {more}</span>
                <span className="hidden peer-checked:inline xl:inline">
                    {" "}{remainingDescription}{" "}
                    <span className="text-primary-300 xl:hidden">{less}</span>
                </span>
            </label>
        </ParagraphBig>
    );
}

export default ExperienceDescription