function toPersianNumerals(num: number | string): string {
  return new Intl.NumberFormat("fa-IR", {
    useGrouping: false
  }).format(Number(num));
}
export default toPersianNumerals