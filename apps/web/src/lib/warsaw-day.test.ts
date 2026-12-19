import { describe, expect, it } from "vitest";
import { getDeadlineStatus, warsawDay } from "./warsaw-day";

const at = (iso: string) => new Date(iso);

describe("warsawDay", () => {
  it("uses the Polish calendar day, not UTC", () => {
    expect(warsawDay(at("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
    expect(warsawDay(at("2026-07-01T22:30:00Z"))).toBe("2026-07-02");
    expect(warsawDay(at("2026-12-31T22:59:00Z"))).toBe("2026-12-31");
  });
});

describe("getDeadlineStatus", () => {
  const m = { date: "2026-12-31" };

  it("counts calendar days until the date", () => {
    expect(getDeadlineStatus(m, at("2026-12-30T10:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 1,
    });
    expect(getDeadlineStatus(m, at("2026-10-19T10:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 73,
    });
  });

  it("is 'today' on the day itself, whatever the hour", () => {
    expect(getDeadlineStatus(m, at("2026-12-30T23:00:00Z"))).toEqual({ phase: "today" });
    expect(getDeadlineStatus(m, at("2026-12-31T20:00:00Z"))).toEqual({ phase: "today" });
  });

  it("is 'past' from the next Polish day", () => {
    expect(getDeadlineStatus(m, at("2026-12-31T23:00:00Z"))).toEqual({ phase: "past" });
    expect(getDeadlineStatus(m, at("2030-01-01T00:00:00Z"))).toEqual({ phase: "past" });
  });

  it("handles the DST change without drifting a day", () => {
    expect(getDeadlineStatus({ date: "2026-04-01" }, at("2026-03-28T12:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 4,
    });
  });
});
