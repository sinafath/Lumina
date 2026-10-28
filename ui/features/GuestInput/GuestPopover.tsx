
import  CountDisplay  from "./CountDisplay"
import { MinusButton } from "./MinusButton"
import { PlusButton } from "./PlusButton"
import { GuestRow } from "./GuestRow"
import { AriaButton, Dialog, Popover  } from "@/ui/lib/reactAria"

import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries"

type Field = "adults" | "children"
type Rows = { field: Field; title: string; description: string }[]

 async function GuestPopover() {
  const { dictionary } = await getCurrentDictionary()
  const rows: Rows = [
    {
      field: "adults",
      title: dictionary["guest.popover.adults"],
      description: dictionary["guest.popover.adultDescription"],
    },
    {
      field: "children",
      title: dictionary["guest.popover.children"],
      description: dictionary["guest.popover.childDescription"],
    },
  ]
  return (
    <Popover
      placement="bottom start"
      offset={0}
      className="
        w-[min(22rem,calc(100vw-2rem))]
          bg-popover  border border-gray-400  p-3
        text-foreground
        mt-1
        outline-none
      "
    >
      <Dialog className="outline-none">
        <div className="mb-4">
          <h2 className="text-base font-semibold">
            {dictionary["guest.popover.title"]}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {dictionary["guest.popover.description"]}
          </p>
        </div>
        <div className="divide-y">
          {rows.map(({ field, title, description }) => (
            <GuestRow
              key={title}
              field={field}
              title={title}
              description={description}
            >
              <MinusButton field={field} />
              <CountDisplay field={field} />
              <PlusButton field={field} />
            </GuestRow>
          ))}
        </div>
        <div className="mt-2 flex justify-end">
          <AriaButton
            slot="close"
            className="
              rounded-sm bg-primary px-3 py-2
              text-sm  text-primary-foreground
              transition-opacity hover:opacity-90
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-ring
            "
          >
            {dictionary["guest.popover.done"]}
          </AriaButton>
        </div>
      </Dialog>
    </Popover>
  )
}
export type { Field }
export default  GuestPopover