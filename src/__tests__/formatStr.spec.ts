import { describe, it, expect } from "vitest"
import { formatStr } from "../formatStr"
import { format } from "../format"
import { parse } from "../parse"
import { date } from "../date"
import { escapeTokens } from "../common"
process.env.TZ = "America/New_York"

describe("formatStr", () => {
  it("can parse en locale full date format into parts", () => {
    expect(formatStr("full", "en")).toEqual("dddd, MMMM D, YYYY")
  })

  it("can parse a french locale full date format into parts", () => {
    expect(formatStr("full", "ja")).toEqual("YYYY年M月D日dddd")
  })

  it("can parse en locale short date formats into parts", () => {
    expect(formatStr("short", "en")).toEqual("M/D/YY")
  })

  it("can parse zh locale full date format into parts", () => {
    expect(formatStr("full", "zh")).toEqual("YYYY年M月D日dddd")
  })

  it("can parse zh locale long date format into parts", () => {
    expect(formatStr("long", "zh")).toEqual("YYYY年M月D日")
  })

  it("can parse en locale short date formats into parts", () => {
    expect(formatStr("short", "zh")).toEqual("YYYY/M/D")
  })

  it("can parse en locale with full date in object format", () => {
    expect(formatStr({ date: "full" }, "en")).toEqual("dddd, MMMM D, YYYY")
  })

  it("can parse en locale with full time in object format", () => {
    expect(formatStr({ time: "full" }, "en")).toEqual("h:mm:ss A Z")
  })

  it("can parse en locale with long time in object format", () => {
    expect(formatStr({ time: "long" }, "en")).toEqual("h:mm:ss A ZZ")
  })

  it("can parse en locale with medium time in object format", () => {
    expect(formatStr({ time: "medium" }, "en")).toEqual("h:mm:ss A")
  })

  it("can parse en locale with short time in object format", () => {
    expect(formatStr({ time: "short" }, "en")).toEqual("h:mm A")
  })
  it("can parse en locale with short time and long date in object format", () => {
    expect(formatStr({ date: "long", time: "short" }, "en")).toEqual(
      "MMMM D, YYYY at h:mm A"
    )
  })
  it("does not count escaped characters as parts", () => {
    expect(format("2023-01-01T13:14Z", "MMM D \\at hh:mm A")).toBe(
      "Jan 1 at 08:14 AM"
    )
  })
  it("uses the ZZ token for long time", () => {
    expect(formatStr({ time: "long" }, "en")).toBe("h:mm:ss A ZZ")
  })
  it("uses the Z token for full time", () => {
    expect(formatStr({ time: "full" }, "en")).toBe("h:mm:ss A Z")
  })
  it("escapes every token occurrence in literals when escapeLiterals is true", () => {
    const d = date("2024-03-04T14:05:00")
    const esFmt = formatStr({ date: "long", time: "short" }, "es", true)
    expect(esFmt).toContain("\\a l\\a\\s")
    const esFormatted = format(d, esFmt, "es")
    expect(esFormatted).toBe(format(d, { date: "long", time: "short" }, "es"))
    expect(parse(esFormatted, esFmt, "es")).toEqual(d)

    const lvFmt = formatStr("full", "lv", true)
    expect(lvFmt).toContain("g\\a\\d\\a")
    expect(format(d, lvFmt, "lv")).toBe(format(d, "full", "lv"))
  })
  it("escapes repeated and consecutive token characters without double-escaping", () => {
    expect(escapeTokens(" a las ")).toBe(" \\a l\\a\\s ")
    expect(escapeTokens(" pada ")).toBe(" p\\a\\d\\a ")
    expect(escapeTokens("pass")).toBe("p\\a\\s\\s")
    expect(escapeTokens("add")).toBe("\\a\\d\\d")
    expect(escapeTokens("MM")).toBe("\\M\\M")
    expect(escapeTokens("YYYY")).toBe("\\YY\\YY")
    expect(escapeTokens("SSS")).toBe("\\SSS")
    expect(format("2024-03-04T14:05:06", escapeTokens("pass add"), "en")).toBe(
      "pass add"
    )
  })
})
