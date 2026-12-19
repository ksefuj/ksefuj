import { describe, expect, it } from "vitest";
import {
  buildMonthWeeks,
  clampMonth,
  isMonthInRange,
  isWeekend,
  monthOf,
  shiftMonth,
} from "./calendar-grid";

describe("calendar grid", () => {
  it("lays January 2027 out in 5 Monday-first weeks", () => {
    const weeks = buildMonthWeeks({ year: 2027, month: 1 });
    expect(weeks).toHaveLength(5);
    expect(weeks[0][0]).toBe("2026-12-28");
    expect(weeks[0][4]).toBe("2027-01-01");
    expect(weeks[4][6]).toBe("2027-01-31");
  });

  it("uses 6 weeks when the month needs them", () => {
    const weeks = buildMonthWeeks({ year: 2027, month: 8 });
    expect(weeks).toHaveLength(6);
    expect(weeks[0][0]).toBe("2027-07-26");
    expect(weeks[5][2]).toBe("2027-09-01");
  });

  it("shifts months across the year boundary and bounds the range", () => {
    expect(shiftMonth({ year: 2027, month: 12 }, 1)).toEqual({ year: 2028, month: 1 });
    expect(shiftMonth({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 });
    expect(isMonthInRange({ year: 2026, month: 12 })).toBe(true);
    expect(isMonthInRange({ year: 2026, month: 11 })).toBe(false);
    expect(isMonthInRange({ year: 2028, month: 1 })).toBe(true);
    expect(isMonthInRange({ year: 2028, month: 2 })).toBe(false);
    expect(monthOf("2027-03-05")).toEqual({ year: 2027, month: 3 });
  });

  it("clamps a month to the nearest end of the range", () => {
    expect(clampMonth({ year: 2026, month: 5 })).toEqual({ year: 2026, month: 12 });
    expect(clampMonth({ year: 2029, month: 1 })).toEqual({ year: 2028, month: 1 });
    expect(clampMonth({ year: 2027, month: 6 })).toEqual({ year: 2027, month: 6 });
  });

  it("knows weekends", () => {
    expect(isWeekend("2027-01-02")).toBe(true);
    expect(isWeekend("2027-01-04")).toBe(false);
  });
});
