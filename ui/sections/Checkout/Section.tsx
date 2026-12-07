import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type SideBarMainProps = {
	children?: ReactNode;
	className?: string;
};

 function Section({children,
	className,
}: SideBarMainProps) {
	return (
		<section
			className={cn(
				"flex w-full flex-col gap-4  xl:col-span-2",
				className,
			)}
		>
			{children}
		</section>
	);
}

export default Section