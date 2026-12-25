
import GuestProvider from "./GuestContext";
import { GuestTrigger } from "./GuestTrigger";
import GuestPopover from "./GuestPopover";
import GuestLabel from "./GuestLabel";
import type { themeType } from "@/ui/components/Input/theme";

type GuestInputContentProps = {
  color?: themeType;
};
function GuestInput({
  color = "white",
}: GuestInputContentProps) {
  return (
    <GuestProvider>
      <GuestTrigger color={color}>
        <GuestLabel/>
      </GuestTrigger>
      <GuestPopover />
    </GuestProvider>
  );
}

export default GuestInput;
