"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/ui/components/Base/skeleton";
import type { RangeDatePickerContentProps } from "./RangeDatePicker";

const RangeDatePickerContent = dynamic(
  () => import("./RangeDatePickerContent"),
  {
    loading: () => (
      <Skeleton className="h-8.75 w-full rounded-none border-b" />
    ),
    
  },
);

function RangeDatePickerClient(props: RangeDatePickerContentProps) {
  return <RangeDatePickerContent {...props} />;
}

export default RangeDatePickerClient;
