import { describe, it, expect, vi } from "vitest"
import { parts } from "../parts"
process.env.TZ = "America/New_York"

describe("parts", () => {
  it("can determine a cyrillic long vs short month", () => {
    expect(parts("long", "ru").find((p) => p.partName === "month")?.token).toBe(
      "MMMM"
    )
  })
  it("uses a Z format when the time style is full", () => {
    expect(
      parts({ time: "full" }, "en").find((p) => p.partName === "timeZoneName")
        ?.token
    ).toBe("Z")
  })
  it("uses a ZZ format when the time style is long", () => {
    expect(
      parts({ time: "long" }, "en").find((p) => p.partName === "timeZoneName")
        ?.token
    ).toBe("ZZ")
  })
  it("preserves escaped tokens in format() and parse() after style formats run first", async () => {
    vi.resetModules()
    const { format } = await import("../format")
    const { parse } = await import("../parse")
    const d = new Date("2024-01-15T15:30:00Z")

    // Populate shared token pattern cache via style formats first
    format(d, { date: "full", time: "full" }, "en")
    format(d, { date: "short", time: "short" }, "en")

    expect(format(d, "C\\heckin: MMM D, YYYY", "en")).toBe(
      "Checkin: Jan 15, 2024"
    )
    expect(format(d, "YYYY-MM-DD \\M \\D \\YY", "en")).toBe(
      "2024-01-15 M D YY"
    )
    expect(format(d, "YYYY-MM-DDTHH:mm:ss\\Z", "en")).toBe(
      "2024-01-15T10:30:00Z"
    )

    const formatted = format(d, "MMMM D, YYYY \\At h:mm A", "en")
    expect(formatted).toBe("January 15, 2024 At 10:30 AM")
    expect(parse(formatted, "MMMM D, YYYY \\At h:mm A", "en")).toEqual(
      new Date("2024-01-15T10:30:00")
    )
  })
})
