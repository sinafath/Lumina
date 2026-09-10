


type CardDetailsProps = {
    children: React.ReactNode;
};

function CardDetails({ children }: CardDetailsProps) {
    return (
        <div className="flex flex-col items-start justify-between gap-1 p-3 lg:gap-2 lg:p-4">
            {children}
        </div>
    );
}

export default CardDetails;
