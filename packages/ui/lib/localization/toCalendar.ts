import { AnyCalendarDate, GregorianCalendar, PersianCalendar, toCalendar } from "@internationalized/date";

function toPersian<T extends AnyCalendarDate>(date: T) {
    return toCalendar(date, new PersianCalendar)
} 

function toGregorian<T extends AnyCalendarDate>(date: T) {
    return toCalendar(date, new GregorianCalendar)
}
export { toPersian, toGregorian }

