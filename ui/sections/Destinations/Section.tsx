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
				"flex w-full flex-col gap-4 xl:flex-[2_1_0%]",
				className,
			)}
		>
			{children}
		</section>
	);
}

export default Section