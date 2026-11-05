import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarContainerProps = {
	children?: ReactNode;
	className?: string;
};

 function Main({
	children,
	className,
}: SideBarContainerProps) {
	return (
		<main
			className={cn(
				"flex w-full flex-col items-center gap-5 xl:flex-row xl:items-start xl:py-5",
				className,
			)}
		>
			{children}
		</main>
	);
}


export default Main