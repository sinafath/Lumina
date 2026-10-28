
import { Polygon } from "@/ui/components/Icons";
import type { ReactNode } from "react";

type ChildrenProps = {
  children: ReactNode;
};

function ImageFrame({ children }: ChildrenProps) {
  return <div className="h-36 md:h-full  w-full relative">{children}</div>;
}

function RoundButton({ children }: ChildrenProps) {
  return (
    <div className="rounded-full border  border-[#D9D9D9]
    flex items-center justify-center w-full h-full">
      {children}
    </div>
  );
}

function ImageControl({ children }: ChildrenProps) {
  return (
    <div className="absolute inset-s-6 top-6 lg:inset-s-9.5 
        lg:top-auto lg:bottom-10  h-6.25 w-6.25
         md:w-10 md:h-10 flex items-center justify-center">
      {children}
    </div>
  );
}

function ImageColumn({ children }: ChildrenProps) {
  return (
    <div className="relative md:basis-1/2 flex w-full flex-col 
    items-center justify-center gap-2.5 border-t border-gray-400
     md:border-none lg:pt-6.5 lg:pe-4 lg:pb-6.5 lg:ps-6.5 p-3">
      {children}
    </div>
  );
}

export {
  ImageColumn,
  ImageFrame,
  ImageControl,
  RoundButton
  , Polygon
};