type Polygon = { className?: string }

function Polygon({ className }: Polygon) {
    return (
        <svg className={className} width="9" height="10" viewBox="0 0 9 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.36328 3.36731C8.36321 3.94462 8.36307 5.38753 7.36328 5.96497L2.75 8.62903C1.75012 9.2062 0.500252 8.48465 0.5 7.3302V2.00305C0.5 0.84835 1.75 0.126874 2.75 0.704224L7.36328 3.36731Z" className="fill-[#D9D9D9] stroke-[#EBEBEA]" />
        </svg>
    );
}
export default Polygon