import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import type { themeType } from "@/ui/components/Input/theme";
import GuestInputClient from "./GuestInputClient";

async function GuestInput({ theme = "light" }: { theme?: themeType }) {
  const {
    dictionary: {
      guest,
      common: { guests },
    },
  } = await getCurrentDictionary();

  return <GuestInputClient theme={theme} guest={guest} guests={guests} />;
}

export default GuestInput;
