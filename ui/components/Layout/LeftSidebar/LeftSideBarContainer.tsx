import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarContainerProps = {
	children?: ReactNode;
	className?: string;
};

 function SideBarContainer({
	children,
	className,
}: SideBarContainerProps) {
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


export default SideBarContainer