"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/ui/components/Base/skeleton";
import type { Dictionary } from "@/ui/lib/i18n/dictionaries";
import type { themeType } from "@/ui/components/Input/theme";

type GuestInputContentProps = {
  theme: themeType;
  guest: Dictionary["guest"];
  guests: string;
};

const GuestInputContent = dynamic(
  () => import("./GuestInputContent"),
  {
    loading: () => (
      <Skeleton className="h-8.75 w-full rounded-none border-b" />
    ),
  },
);

function GuestInputClient(props: GuestInputContentProps) {
  return <GuestInputContent {...props} />;
}

export default GuestInputClient;
