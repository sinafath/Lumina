import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LeftSideBarContainerProps = {
	children?: ReactNode;
	className?: string;
};

 function LeftSideBarContainer({
	children,
	className,
}: LeftSideBarContainerProps) {
	return (
		<div
			className={cn(
				"flex w-full flex-col items-center gap-5 xl:flex-row xl:items-start xl:py-5",
				className,
			)}
		>
			{children}
		</div>
	);
}


export default LeftSideBarContainer