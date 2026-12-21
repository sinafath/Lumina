import {  Locale } from "../i18n/dictionaries"

 function formatNumber(value: number, locale: Locale) {
  return  new Intl.NumberFormat(locale ).format(value)
}
export default formatNumber