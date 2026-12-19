import { describe, expect, it } from "vitest";
import { easterSunday, holidayOn, polishHolidays } from "./polish-holidays";

describe("polish holidays", () => {
  it("computes Easter", () => {
    expect(easterSunday(2027)).toBe("2027-03-28");
    expect(easterSunday(2028)).toBe("2028-04-16");
  });

  it("lists the 2027 holidays", () => {
    expect([...polishHolidays(2027).keys()].sort()).toEqual([
      "2027-01-01",
      "2027-01-06",
      "2027-03-28",
      "2027-03-29",
      "2027-05-01",
      "2027-05-03",
      "2027-05-16",
      "2027-05-27",
      "2027-08-15",
      "2027-11-01",
      "2027-11-11",
      "2027-12-24",
      "2027-12-25",
      "2027-12-26",
    ]);
  });

  it("names a holiday by its date", () => {
    expect(holidayOn("2027-05-27")).toBe("corpusChristi");
    expect(holidayOn("2027-05-28")).toBeUndefined();
  });
});
