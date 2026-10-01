import type { ReactNode } from "react";

function Description({ children }: { children: ReactNode }) {
    return <p className="text-[#EBEBEA]">{children}</p>;
}

export default Description;