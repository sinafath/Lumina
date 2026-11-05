import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type FooterProps = {
	children: ReactNode;
	className?: string;
};

function Footer({ children, className = "" }: FooterProps) {
	return (
		<footer className={cn("footer flex flex-col gap-5 w-full xl:flex-row", className)}>
			{children}
		</footer>
	);
}

export default Footer
