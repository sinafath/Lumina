"use client";

import { useContext, type ReactNode } from "react";
import { SelectTrigger as BaseSelectTrigger } from "@/ui/components/Base/select";
import { cn } from "cn";
import type { themeType } from "../Input/theme";
import { SelectFieldContext } from "./SelectBaseControlled";

const colorStyles = {
  white: "border-gray-400 text-white placeholder:text-gray-200",
  black: "border-gray-800 text-black placeholder:text-gray-900",
};

type Props = {
  color?: themeType;
  className?: string;
  children?: ReactNode;
};

export default function SelectTriggerStyled({
  color = "white",
  className,
  children,
  ...props
}: Props) {
  const ctx = useContext(SelectFieldContext);
  const error = ctx?.error;

  return (
    <BaseSelectTrigger
      color={color}
      aria-invalid={!!error}
      className={cn(
        colorStyles[color],
        "mx-auto w-full border-b bg-transparent pb-2 text-start lg:h-full",
        error && "border-red-500",
        className,
      )}
      {...props}
    >
      {children}
    </BaseSelectTrigger>
  );
}