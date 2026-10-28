
import { ParagraphBig } from "@/ui/components/Paragraphs";
import ArrowButton from "@/ui/components/Buttons";
import H2 from "@/ui/components/Titltes/H2";
import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { H1 } from "@/ui/components/Titltes";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

type ChildrenProps = {
  children: ReactNode;
};

function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={cn(`flex w-full md:flex-row flex-col justify-center border
         border-gray-400 border-t-0 border-b-0`, className)}>
      {children}
    </div>
  );
}


function HeroTextContent({ children }: ChildrenProps) {
  return (
    <div className="flex lg:py-0 lg:px-4 lg:h-103.75 lg:flex-col lg:justify-center 
        lg:items-start lg:gap-4 w-full md:border-e md:border-gray-400 flex-col items-start gap-3 p-3">
      {children}
    </div>
  );
}


function ContentColumn({ children }: ChildrenProps) {
  return <div className="flex-1 overflow-hidden">{children}</div>;
}

export {
  Container,
  ContentColumn,
  HeroTextContent, H2, ArrowButton, ParagraphBig,H1
};