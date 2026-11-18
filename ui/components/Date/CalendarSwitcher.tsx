"use client"
import { Button } from "@/ui/components/Base/button"
import { useCalendar } from "./CalendarProvider";

type CalendarSwitcherProps = {
    gregory: string,
    persian: string
}
function CalendarSwitcher ({gregory,persian}:CalendarSwitcherProps){
      const {setCalendar,calendar} = useCalendar()

  return <Button className="w-fit" onClick={(e) => {
    e.preventDefault()
    setCalendar((prev) => (prev === "gregory" ? "persian" : "gregory"))
  }}>{calendar === "gregory"?  persian : gregory}</Button>
}

export default CalendarSwitcher