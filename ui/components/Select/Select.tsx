"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/ui/components/Base/skeleton";
import type { SelectDemoProps } from "./SelectDemoContent";

const SelectDemoContent = dynamic(() => import("./SelectDemoContent"), {
  loading: () => (
    <Skeleton className="h-8.75 w-full rounded-none border-b" />
  ),
});

export function SelectDemo(props: SelectDemoProps) {
  return <SelectDemoContent {...props} />;
}

export default SelectDemo;
