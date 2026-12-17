"use client";

import { useContext, useEffect, useRef, type ReactNode } from "react";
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
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (error) {
      node.setAttribute("aria-invalid", "true");
    } else {
      node.removeAttribute("aria-invalid");
    }
  }, [error]);

  return (
    <BaseSelectTrigger
      ref={ref}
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