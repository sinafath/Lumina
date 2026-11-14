"use client";

import type { ReactNode } from "react";
import { cn } from "@/ui/lib/utils";
import { useControllerForm } from "../Form/FormAppContext";

type RangeDateFieldProps = {
  children: ReactNode;
  className?: string;
  theme?: "dark" | "light";

};

function RangeDateField({ children, className, theme }: RangeDateFieldProps) {
   const {
    fieldState:{error}
  } = useControllerForm("dateRange")
  const themeClassName =
    theme === "light"
      ? ` border-gray-400 text-white placeholder:text-gray-200`
      : `border-gray-800 text-black placeholder:text-gray-900`;

  return (
    <div
      className={cn(className, "mx-0 w-full flex-1 border-b pb-2 lg:h-8.75 text-start")}
    >
      {children}
    </div>
  );
}

export default RangeDateField;
