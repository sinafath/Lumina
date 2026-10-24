"use client"
import { Button } from "@/ui/shadcn/button"
import { useDate } from "./DateProvider";

type CalendarSwitcherProps = {
    gregory: string,
    persian: string
}
function CalendarSwitcher ({gregory,persian}:CalendarSwitcherProps){
      const {setCalendar,calendar} = useDate()

  return <Button className="w-fit mb-2 ms-2" onClick={(e) => {
    e.preventDefault()
    setCalendar((prev) => (prev === "gregory" ? "persian" : "gregory"))
  }}>{calendar === "gregory"?  persian : gregory}</Button>
}

export default CalendarSwitcher