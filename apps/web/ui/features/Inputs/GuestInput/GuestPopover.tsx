"use client"

import CountDisplay from "./CountDisplay"
import { MinusButton } from "./MinusButton"
import { PlusButton } from "./PlusButton"
import { GuestRow } from "./GuestRow"
import {  Popover } from "@/ui/components/Base/popover"
import { useDictionary } from "@/ui/lib/hooks/useDictionary"
import { Button } from "@/ui/components/Buttons"
import { useGuest } from "./GuestContext"

type Field = "adults" | "children"
type Rows = { field: Field; title: string; description: string }[]

function GuestPopover() {
  const { closePopover } = useGuest()
  const {
    dictionary: {
      guest: { popover: { adultDescription, adults,
        childDescription, children, description, done, title } },
    }
  } = useDictionary()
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
       max-md:w-[calc(100%-3.64rem)]  w-[min(22rem,calc(100vw-2rem))]
          bg-popover border border-gray-400 p-3
        text-foreground
        mt-1
        outline-none
      "
    >
        <div className="mb-4">
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="divide-y">
          {rows.map(({ field, title, description }) => (
            <GuestRow key={title} field={field} title={title} 
            description={description}>
              <MinusButton field={field} />
              <CountDisplay field={field} />
              <PlusButton field={field} />
            </GuestRow>
          ))}
        </div>
        <div className="mt-2 flex justify-end">
          <Button
            type="button"
            size="xs"
            onClick={closePopover}
          >
            {done}
          </Button>
        </div>
    </Popover>
  )
}

export type { Field }
export default GuestPopover
