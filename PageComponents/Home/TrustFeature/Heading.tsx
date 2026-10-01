import type { ReactNode } from "react";

function Heading({ children }: { children: ReactNode }) {
    return <h2 className="text-lg text-white lg:text-xl">{children}</h2>;
}

export default Heading;