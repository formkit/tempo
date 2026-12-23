import { afterEach, describe, it, expect, vi } from "vitest"
import { diffMonths } from "../diffMonths"
import { addMonth } from "../addMonth"
import { date } from "../date"

process.env.TZ = "America/New_York"

afterEach(() => {
  vi.useRealTimers()
})

describe("differenceInMonths", () => {
  it("should give 11 months", () => {
    expect(diffMonths("2025-04-13", "2024-04-14")).toBe(11)
  })

  it("should give 12 months", () => {
    expect(diffMonths("2025-04-14", "2024-04-14")).toBe(12)
  })

  it("should give a negative amount when the right side is in the future", () => {
    expect(diffMonths("2024-04-14", "2025-04-15")).toBe(-12)
  })

  it("should give 8 months" /* till it's xmas */, () => {
    expect(diffMonths("2024-12-25", "2024-04-13")).toBe(8)
  })

  it("should give 3 full months", () => {
    expect(diffMonths("2024-04-13", "2023-12-25")).toBe(3) // not yet full 4 months
  })

  it("should still be a full month even if the left one is shorter", () => {
    expect(diffMonths("2024-02-29", "2024-01-31")).toBe(1)
  })

  it("should also be a negative full month when swapped", () => {
    expect(diffMonths("2024-01-31", "2024-02-29")).toBe(-1)
  })

  it("should not count a month that is a few hours short", () => {
    expect(diffMonths("2024-03-15T09:00:00", "2024-02-15T10:00:00")).toBe(0)
    expect(diffMonths("2024-02-15T10:00:00", "2024-03-15T09:00:00")).toBe(0)
    expect(diffMonths("2024-03-15T10:00:00", "2024-02-15T10:00:00")).toBe(1)
    expect(diffMonths("2025-02-15T09:00:00", "2024-02-15T10:00:00")).toBe(11)
  })

  it("returns zero across the repeated hour in New York", () => {
    const earlier = "2024-11-03T01:45:00-04:00"
    const later = "2024-11-03T01:15:00-05:00"
    expect(diffMonths(later, earlier)).toBe(0)
    expect(diffMonths(earlier, later)).toBe(0)
  })

  it("keeps a completed month when the clock goes back", () => {
    const start = "2024-10-03T01:30:00-04:00"
    expect(diffMonths("2024-11-03T01:15:00-04:00", start)).toBe(0)
    expect(diffMonths("2024-11-03T01:15:00-05:00", start)).toBe(1)
  })

  it("moves an anniversary in a skipped hour forward by the gap", () => {
    const start = "2024-02-10T02:30:00-05:00"
    expect(diffMonths("2024-03-10T03:15:00-04:00", start)).toBe(0)
    expect(diffMonths("2024-03-10T03:30:00-04:00", start)).toBe(1)
  })

  it("different should be 3 month compared to the current time", () => {
    vi.useFakeTimers()
    vi.setSystemTime(date("2024-04-07T09:10:00.000Z"))
    const compare = addMonth(null, 3)

    expect(diffMonths(compare)).toBe(3)
  })
})

describe("diffMonths month-end anniversaries", () => {
  it("respects the time of day on a clamped anniversary", () => {
    expect(diffMonths("2026-02-28T01:00:00", "2026-01-31T23:00:00")).toBe(0)
    expect(diffMonths("2026-02-28T23:00:00", "2026-01-31T23:00:00")).toBe(1)
    expect(diffMonths("2026-02-28T00:00:00", "2026-01-31T00:00:00")).toBe(1)
    expect(diffMonths("2025-02-28T01:00:00", "2024-02-29T23:00:00")).toBe(11)
    expect(diffMonths("2026-01-31T23:00:00", "2026-02-28T01:00:00")).toBe(0)
  })
})
