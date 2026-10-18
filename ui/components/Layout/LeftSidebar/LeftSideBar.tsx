import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarProps = {
	children?: ReactNode;
	className?: string;
};

 function SideBar({ children, className }: SideBarProps) {
	return (
		<nav
			className={cn(
				`w-full xl:flex-[1_1_0%]
				 md:flex md:flex-row xl:flex-col
				 md:gap-4 md:mt-5 xl:mt-0`,
				
				className,
			)}
		>
			{children}
		</nav>
	);
}

export default SideBar