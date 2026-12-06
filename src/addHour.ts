import { date } from "./date"
import type { MaybeDateInput } from "./types"

/**
 * Returns a new date object 1/n hours after the original one.
 * @param [inputDate] - A date to increment or null to increment from the current time.
 * @param [count] - The quantity to add.
 */
export function addHour(inputDate?: MaybeDateInput, count = 1) {
  const d = date(inputDate)
  // Shift by elapsed time so the repeated hour at the end of DST is not skipped or doubled.
  d.setTime(d.getTime() + count * 3600000)
  return d
}
