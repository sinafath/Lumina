import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LeftSideBarMainProps = {
	children?: ReactNode;
	className?: string;
};

 function LeftSideBarMain({
	children,
	className,
}: LeftSideBarMainProps) {
	return (
		<main
			className={cn(
				"flex w-full flex-col gap-4 md:flex-row md:flex-wrap xl:flex-[2_1_0%] ",		
				className,
			)}
		>
			{children}
		</main>
	);
}

export default LeftSideBarMain