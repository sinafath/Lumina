type RatingProps = {
    children: string;
};

function Rating({ children }: RatingProps) {
    return <span className="text-base text-[#F4B942]">{children}</span>;
}

export default Rating;
