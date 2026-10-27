

import { ReactNode } from "react"


type GuestRowProps = {
  title: string
  description: string
  field: "adults" | "children"
  children: ReactNode
}

export function GuestRow({ title, description, field, children }: GuestRowProps) {
  return (
    <div
      key={field}
      className="flex items-center justify-between gap-3 py-3"
    >
      <div className="flex items-center gap-2">
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {children}
      </div>
    </div>
  )
}
