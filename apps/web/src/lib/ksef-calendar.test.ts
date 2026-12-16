import { describe, expect, it } from "vitest";
import {
  getMilestoneStatus,
  getNextMilestone,
  KSEF_MILESTONES,
  type Milestone,
  PENALTIES_RANGE_END,
  statusKey,
  TIMELINE_END,
  TIMELINE_START,
  timelinePercent,
  warsawDay,
} from "./ksef-calendar";

const at = (iso: string) => new Date(iso);

describe("warsawDay", () => {
  it("uses the Polish calendar day, not UTC", () => {
    expect(warsawDay(at("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
    expect(warsawDay(at("2026-07-01T22:30:00Z"))).toBe("2026-07-02");
    expect(warsawDay(at("2026-12-31T22:59:00Z"))).toBe("2026-12-31");
  });
});

describe("getMilestoneStatus", () => {
  const m = { date: "2026-12-31" };

  it("counts calendar days until the date", () => {
    expect(getMilestoneStatus(m, at("2026-12-30T10:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 1,
    });
    expect(getMilestoneStatus(m, at("2026-10-19T10:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 73,
    });
  });

  it("is 'today' on the day itself, whatever the hour", () => {
    expect(getMilestoneStatus(m, at("2026-12-30T23:00:00Z"))).toEqual({ phase: "today" });
    expect(getMilestoneStatus(m, at("2026-12-31T20:00:00Z"))).toEqual({ phase: "today" });
  });

  it("is 'past' from the next Polish day", () => {
    expect(getMilestoneStatus(m, at("2026-12-31T23:00:00Z"))).toEqual({ phase: "past" });
    expect(getMilestoneStatus(m, at("2030-01-01T00:00:00Z"))).toEqual({ phase: "past" });
  });

  it("handles the DST change without drifting a day", () => {
    expect(getMilestoneStatus({ date: "2026-04-01" }, at("2026-03-28T12:00:00Z"))).toEqual({
      phase: "upcoming",
      days: 4,
    });
  });
});

describe("statusKey", () => {
  const start: Milestone = KSEF_MILESTONES[1];
  const end: Milestone = KSEF_MILESTONES[2];
  const penalties: Milestone = KSEF_MILESTONES[3];

  it("maps start milestones", () => {
    expect(statusKey(start, { phase: "upcoming", days: 3 })).toBe("inDays");
    expect(statusKey(start, { phase: "today" })).toBe("startsToday");
    expect(statusKey(start, { phase: "past" })).toBe("inForce");
  });

  it("maps end milestones", () => {
    expect(statusKey(end, { phase: "upcoming", days: 3 })).toBe("inDays");
    expect(statusKey(end, { phase: "today" })).toBe("lastDay");
    expect(statusKey(end, { phase: "past" })).toBe("ended");
  });

  it("never claims an uncertain milestone is in force", () => {
    expect(penalties.uncertain).toBe(true);
    expect(statusKey(penalties, { phase: "upcoming", days: 10 })).toBe("inDaysUncertain");
    expect(statusKey(penalties, { phase: "today" })).toBe("checkCurrent");
    expect(statusKey(penalties, { phase: "past" })).toBe("checkCurrent");
  });
});

describe("KSEF_MILESTONES", () => {
  it("is sorted by date and has unique ids", () => {
    const dates = KSEF_MILESTONES.map((x) => x.date);
    expect([...dates].sort()).toEqual(dates);
    expect(new Set(KSEF_MILESTONES.map((x) => x.id)).size).toBe(KSEF_MILESTONES.length);
  });
});

describe("timelinePercent", () => {
  it("maps the track bounds to 0 and 100", () => {
    expect(timelinePercent(TIMELINE_START)).toBe(0);
    expect(timelinePercent(TIMELINE_END)).toBe(100);
  });

  it("clamps days outside the track", () => {
    expect(timelinePercent("2025-01-01")).toBe(0);
    expect(timelinePercent("2030-01-01")).toBe(100);
  });

  it("orders milestones and the penalty range end left to right", () => {
    const positions = [...KSEF_MILESTONES.map((m) => m.date), PENALTIES_RANGE_END].map(
      timelinePercent,
    );
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(positions[positions.length - 1]).toBeLessThan(100);
  });
});

describe("getNextMilestone", () => {
  it("returns the nearest milestone that has not passed", () => {
    expect(getNextMilestone(at("2026-12-11T10:00:00Z"))?.id).toBe("reliefsEnd");
    expect(getNextMilestone(at("2026-03-15T10:00:00Z"))?.id).toBe("allTaxpayers");
  });

  it("keeps a milestone on its own day and moves on the day after (Polish time)", () => {
    expect(getNextMilestone(at("2026-12-31T12:00:00Z"))?.id).toBe("reliefsEnd");
    expect(getNextMilestone(at("2026-12-31T23:30:00Z"))?.id).toBe("penalties");
  });

  it("returns undefined once every milestone is in the past", () => {
    expect(getNextMilestone(at("2027-01-02T10:00:00Z"))).toBeUndefined();
  });

  it("does not depend on the order of the list", () => {
    const shuffled = [...KSEF_MILESTONES].reverse();
    expect(getNextMilestone(at("2026-12-11T10:00:00Z"), shuffled)?.id).toBe("reliefsEnd");
  });
});
