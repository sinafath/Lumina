
"use client"

import { CountDisplay } from "./CountDisplay"
import { MinusButton } from "./MinusButton"
import { PlusButton } from "./PlusButton"
import { Dialog, Popover } from "react-aria-components"
import { GuestRow } from "./GuestRow"
import {   Button as AriaButton } from "react-aria-components"

type field =  "adults" | "children"
type rows =  { field: field, title: string, description: string }[]

 function GuestPopover() {
  const rows:rows= [{
    field: "adults",
    title: "Adults",
    description: "Ages 18 or above"
  },
  {
    field: "children",
    title: "Children",
    description: "Ages 0–17"
  }]
  return (
    <Popover
      placement="bottom start"
      offset={0}
      className="
        w-[min(22rem,calc(100vw-2rem))]
          bg-background  border border-gray-400  p-3
        text-foreground
        mt-1
        outline-none
      "
    >
      <Dialog className="outline-none">
        <div className="mb-4">
          <h2 className="text-base font-semibold">
            Guests and rooms
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Who's coming along?
          </p>
        </div>
        <div className="divide-y">
          {rows.map(({ field, title, description }) =>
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
          )
          }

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
            Done
          </AriaButton>
        </div>
      </Dialog>
    </Popover>
  )
}
export default GuestPopover
export type {field}