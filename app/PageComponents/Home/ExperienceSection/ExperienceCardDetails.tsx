type ExperienceCardDetailsProps = {
    title: string;
    details: string;
    rating?: string;
};

function ExperienceCardDetails({ title, details, rating }: ExperienceCardDetailsProps) {
    return (
        <div className="flex flex-col items-start justify-between gap-1 p-3 lg:gap-2 lg:p-4">
            <h2 className="text-lg text-white">{title}</h2>
            <div className="flex w-full flex-row items-start justify-between">
                <p className="text-base text-[#EBEBEA]">{details}</p>
                {rating ? <span className="text-base text-[#F4B942]">{rating}</span> : null}
            </div>
        </div>
    );
}

export default ExperienceCardDetails;
