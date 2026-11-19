"use client";

import { DialogTrigger } from "@/ui/components/Base/reactAria";
import GuestProvider from "./GuestContext";
import { GuestTrigger } from "./GuestTrigger";
import GuestPopover from "./GuestPopover";
import GuestLabel from "./GuestLabel";
import type { Dictionary } from "@/ui/lib/i18n/dictionaries";
import type { themeType } from "@/ui/components/Input/theme";

type GuestInputContentProps = {
  theme: themeType;
  guest: Dictionary["guest"];
  guests: string;
};

function GuestInputContent({
  theme,
  guest,
  guests,
}: GuestInputContentProps) {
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
