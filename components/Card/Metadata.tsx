type MetadataProps = {
    children: string;
};

function Metadata({ children }: MetadataProps) {
    return <p className="text-base text-[#EBEBEA]">{children}</p>;
}

export default Metadata;
