"use client"
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import { Button } from "../Buttons";
import { useCalendar } from "./CalendarProvider";

function CalendarSwitcher() {
  const { setCalendar, calendar } = useCalendar()
  const { dictionary: { date: { gregory, persian } } } = useDictionary()
  return <Button hasArrowIcon size="xs" className="w-fit" onClick={(e) => {
    e.preventDefault()
    setCalendar((prev) => (prev === "gregory" ? "persian" : "gregory"))
  }}>{calendar === "gregory" ? persian : gregory}</Button>
}

export default CalendarSwitcher