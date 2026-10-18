import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarMainProps = {
	children?: ReactNode;
	className?: string;
};

 function SideBarMain({
	children,
	className,
}: SideBarMainProps) {
	return (
		<main
			className={cn(
				"flex w-full flex-col gap-4 xl:flex-[2_1_0%]",
				className,
			)}
		>
			{children}
		</main>
	);
}

export default SideBarMain