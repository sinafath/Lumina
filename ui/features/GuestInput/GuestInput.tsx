"use client";

import { DialogTrigger } from "@/ui/components/Base/reactAria";
import GuestProvider from "./GuestContext";
import { GuestTrigger } from "./GuestTrigger";
import GuestPopover from "./GuestPopover";
import GuestLabel from "./GuestLabel";
import type { themeType } from "@/ui/components/Input/theme";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";

type GuestInputContentProps = {
  color?: themeType;
};
function GuestInputContent({
  color = "white",
}: GuestInputContentProps) {
  return (
    <GuestProvider>
      <DialogTrigger>
        <GuestTrigger color={color}>
          <GuestLabel/>
        </GuestTrigger>
        <GuestPopover />
      </DialogTrigger>
    </GuestProvider>
  );
}

export default GuestInputContent;
