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
				`w-full 
				 md:grid md:grid-cols-2  xl:flex xl:flex-col
				 md:gap-4 md:mt-5 xl:mt-0 xl:col-span-1 `,
				
				className,
			)}
		>
			{children}
		</aside>
	);
}

export default Aside