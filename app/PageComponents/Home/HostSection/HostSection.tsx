type ArrowButtonProps = {
    children: string;
    className?: string;
};



function ArrowButton({ children, className = "" }: ArrowButtonProps) {
    return (
        <button className={`cursor-pointer flex py-2 px-3 justify-center items-center gap-2 rounded-lg bg-[#E8C670] text-[#1A1A1A] text-lg ${className}`}>
            {children}
            <svg
                width="37"
                height="15"
                viewBox="0 0 37 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-9 relative "
            >
                <path
                    d="M36.7071 8.07106C37.0976 7.68054 37.0976 7.04737 36.7071 6.65685L30.3431 0.292885C29.9526 -0.0976396 29.3195 -0.0976396 28.9289 0.292885C28.5384 0.683409 28.5384 1.31657 28.9289 1.7071L34.5858 7.36395L28.9289 13.0208C28.5384 13.4113 28.5384 14.0445 28.9289 14.435C29.3195 14.8255 29.9526 14.8255 30.3431 14.435L36.7071 8.07106ZM0 7.36395L0 8.36395H36V7.36395V6.36395H0L0 7.36395Z"
                    fill="#1A1A1A"
                />
            </svg>
        </button>
    );
}





export function HostForm() {
    return (
        <section className="border border-[#AAA] p-3 w-full">
            <h2 className="text-2xl text-white">Become a Host</h2>
            <form className="mt-4 flex flex-col gap-5">
                {["Name", "Type of Experience", "Email"].map((label) => (
                    <label key={label} className="border-b border-[#AAA] pb-2  text-[#EBEBEA]">{label}<input aria-label={label} className="block w-full bg-transparent outline-none" /></label>
                ))}
                <label className="flex h-18 items-start border-b border-[#AAA]  text-[#EBEBEA]">Description<textarea aria-label="Description" className="block h-full w-full resize-none bg-transparent outline-none" /></label>
                <ArrowButton>Submit</ArrowButton>
            </form>
        </section>
    );
}


