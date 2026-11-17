import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarMainProps = {
	children?: ReactNode;
	className?: string;
};

 function Column({children,
	className,
}: SideBarMainProps) {
	return (
		<section
			className={cn(
				"flex w-full xl:col-span-2 gap-4 flex-col",
				className,
			)}
		>
			{children}
		</section>
	);
}

export default Column