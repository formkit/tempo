import { date } from "./date"
import type { MaybeDateInput } from "./types"

/**
 * Gets the what day of the year a given date is. For example, August 1st is
 * the 213th day of the year on non- years and 214th on leap years.
 * @param [inputDate] - The input date or nothing for the current day.
 */
export function dayOfYear(inputDate?: MaybeDateInput): number {
  const d = date(inputDate)
  // Count calendar days independently of local offset changes or skipped dates.
  const year = d.getFullYear()
  const day = new Date(0)
  const yearEnd = new Date(0)
  day.setUTCFullYear(year, d.getMonth(), d.getDate())
  yearEnd.setUTCFullYear(year, 0, 0)
  return (+day - +yearEnd) / 86400000
}
