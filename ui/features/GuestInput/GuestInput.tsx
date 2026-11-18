import { themeType } from "@/ui/components/Input/theme"
import GuestProvider from "./GuestContext"
import { GuestTrigger } from "./GuestTrigger"
import GuestPopover from "./GuestPopover"
import GuestLabel from "./GuestLabel"
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"
import { DialogTrigger } from "@/ui/components/Base/reactAria"

async function GuestInput({ theme = "light" }: { theme?: themeType }) {
  const {
    dictionary: {
      guest,
      common: { guests },
    },
  } = await getCurrentDictionary()

  return (
    <GuestProvider>
      <DialogTrigger>
        <GuestTrigger theme={theme}>
          <GuestLabel
            label={guest}
          >
            <span className="text-base">{guests}</span>
          </GuestLabel>
        </GuestTrigger>
        <GuestPopover />
      </DialogTrigger>
    </GuestProvider>
  )
}

export default GuestInput
