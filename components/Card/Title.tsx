type TitleProps = {
    children: string;
};

function Title({ children }: TitleProps) {
    return <h2 className="text-lg text-white">{children}</h2>;
}

export default Title;
