"use client"

import CountDisplay from "./CountDisplay"
import { MinusButton } from "./MinusButton"
import { PlusButton } from "./PlusButton"
import { GuestRow } from "./GuestRow"
import { AriaButton, Dialog, Popover } from "@/ui/components/Base/reactAria"
import type { Dictionary } from "@/ui/lib/i18n/dictionaries"

type Field = "adults" | "children"
type Rows = { field: Field; title: string; description: string }[]

type GuestPopoverProps = {
  labels: Dictionary["guest"]["popover"]
}

function GuestPopover({ labels }: GuestPopoverProps) {
  const { adults, adultDescription, children, childDescription, title, description, done } = labels
  const rows: Rows = [
    {
      field: "adults",
      title: adults,
      description: adultDescription,
    },
    {
      field: "children",
      title: children,
      description: childDescription,
    },
  ]

  return (
    <Popover
      placement="bottom start"
      offset={0}
      className="
        w-[min(22rem,calc(100vw-2rem))]
          bg-popover border border-gray-400 p-3
        text-foreground
        mt-1
        outline-none
      "
    >
      <Dialog className="outline-none">
        <div className="mb-4">
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="divide-y">
          {rows.map(({ field, title, description }) => (
            <GuestRow key={title} field={field} title={title} description={description}>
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
              text-sm text-primary-foreground
              transition-opacity hover:opacity-90
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-ring
            "
          >
            {done}
          </AriaButton>
        </div>
      </Dialog>
    </Popover>
  )
}

export type { Field }
export default GuestPopover
