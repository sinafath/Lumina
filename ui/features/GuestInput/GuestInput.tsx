"use client";

import { DialogTrigger } from "@/ui/components/Base/reactAria";
import GuestProvider from "./GuestContext";
import { GuestTrigger } from "./GuestTrigger";
import GuestPopover from "./GuestPopover";
import GuestLabel from "./GuestLabel";
import type { themeType } from "@/ui/components/Input/theme";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";

type GuestInputContentProps = {
  theme: themeType;
};

function GuestInputContent({
  theme,
}: GuestInputContentProps) {
  const {
    dictionary: {
      guest,
      common: { guests },
    },
  } = useDictionary()
  return (
    <GuestProvider>
      <DialogTrigger>
        <GuestTrigger theme={theme}>
          <GuestLabel label={guest}>
            <span className="text-base">{guests}</span>
          </GuestLabel>
        </GuestTrigger>
        <GuestPopover labels={guest.popover} />
      </DialogTrigger>
    </GuestProvider>
  );
}

export default GuestInputContent;
