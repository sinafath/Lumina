type ExperienceCardImageProps = {
    src: string;
    alt: string;
};

function ExperienceCardImage({ src, alt }: ExperienceCardImageProps) {
    return (
        <div className="border-t border-[#AAA] p-3 lg:p-4">
            <img src={src} className="h-[283px] w-full object-cover" alt={alt} />
        </div>
    );
}

export default ExperienceCardImage;
