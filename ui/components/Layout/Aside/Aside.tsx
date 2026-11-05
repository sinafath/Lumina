import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";

type AsideProps = {
	children?: ReactNode;
	className?: string;
};

 function Aside({ children, className }: AsideProps) {
	return (
		<aside
			className={cn(
				`w-full xl:flex-[1_1_0%]
				 md:flex md:flex-row xl:flex-col
				 md:gap-4 md:mt-5 xl:mt-0`,
				
				className,
			)}
		>
			{children}
		</aside>
	);
}

export default Aside