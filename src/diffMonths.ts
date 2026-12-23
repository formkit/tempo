import { date } from "./date"
import type { DateInput, MaybeDateInput } from "./types"
import { monthDays } from "./monthDays"

/**
 * Returns the difference between 2 dates in months.
 * @param dateA - A date to compare with the dateB date
 * @param [dateB] - A date to compare with the dateA date or nothing to compare with the current time
 */
export function diffMonths(dateA: DateInput, dateB?: MaybeDateInput): number
/**
 * Returns the difference between 2 dates in months.
 * @param [dateA] - A date to compare with the dateB date or null to compare with the current time
 * @param dateB - A date to compare with the dateA date
 */
export function diffMonths(dateA: MaybeDateInput, dateB: DateInput): number

export function diffMonths(dateA: MaybeDateInput, dateB?: MaybeDateInput): number {
  const l = date(dateA)
  const r = date(dateB)
  // if the dateB one is bigger, we switch them around as it's easier to do
  if (l < r) {
    const rs = diffMonths(r, l)
    return rs == 0 ? 0 : -rs
  }

  // we first get the amount of calendar months
  const months = (l.getFullYear() - r.getFullYear()) * 12 + (l.getMonth() - r.getMonth())
  if (months === 0) return 0

  // Compare instants so a repeated or skipped hour is resolved by Date.
  // Clamp the anniversary to the last day of the target month (Jan 31 → Feb 28).
  const day = Math.min(r.getDate(), monthDays(l))
  r.setFullYear(l.getFullYear(), l.getMonth(), day)
  return l < r ? months - 1 : months
}
