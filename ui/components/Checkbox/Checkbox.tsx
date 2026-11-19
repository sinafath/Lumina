"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/ui/components/Base/skeleton";
import type { CheckboxProps } from "./CheckboxContent";

const CheckboxContent = dynamic(() => import("./CheckboxContent"), {
  loading: () => (
    <div aria-hidden="true" className="me-auto flex w-full items-center gap-2">
      <Skeleton className="size-5 rounded-1" />
      <Skeleton className="h-4 w-32" />
    </div>
  ),
});

function Checkbox(props: CheckboxProps) {
  return <CheckboxContent {...props} />;
}

export default Checkbox;
