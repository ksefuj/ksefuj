import { describe, expect, it } from "vitest";
import {
  ANNUAL_RETURN,
  buildEvents,
  DEFAULT_PROFILE,
  encodeProfile,
  HEALTH_ANNUAL,
  JPK_DATES,
  parseProfile,
  type Profile,
  ZUS_DATES,
} from "./tax-deadlines";
import { addDays, easterSunday, polishHolidays } from "./polish-holidays";

// --- Holiday helper: Polish public holidays, from the shared table the calendar page uses -------

const easter = easterSunday;

function holidays(year: number): Set<string> {
  return new Set(polishHolidays(year).keys());
}

function isWorkingDay(isoDay: string): boolean {
  const [y, m, d] = isoDay.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !holidays(y).has(isoDay);
}

function nextWorkingDay(isoDay: string): string {
  let day = isoDay;
  while (!isWorkingDay(day)) {
    day = addDays(day, 1);
  }
  return day;
}

describe("holiday helper", () => {
  it("knows the 2027 movable holidays", () => {
    expect(easter(2027)).toBe("2027-03-28");
    const h = holidays(2027);
    expect(h.has("2027-03-29")).toBe(true); // Easter Monday
    expect(h.has("2027-05-16")).toBe(true); // Pentecost Sunday
    expect(h.has("2027-05-27")).toBe(true); // Corpus Christi
    expect(h.has("2027-12-24")).toBe(true);
  });
});

describe("hand-written dates", () => {
  it.each([
    ["ZUS", ZUS_DATES],
    ["JPK", JPK_DATES],
    ["health annual", [HEALTH_ANNUAL]],
    ["annual return", [ANNUAL_RETURN]],
  ] as const)(
    "%s: every date is the statutory date moved to the next working day",
    (_, entries) => {
      for (const entry of entries) {
        expect(entry.date, entry.statutory).toBe(nextWorkingDay(entry.statutory));
      }
    },
  );

  it("uses the 20th and 25th as statutory dates", () => {
    expect(ZUS_DATES.every((e) => e.statutory.endsWith("-20"))).toBe(true);
    expect(JPK_DATES.every((e) => e.statutory.endsWith("-25"))).toBe(true);
    expect(ZUS_DATES).toHaveLength(14);
    expect(JPK_DATES).toHaveLength(14);
  });
});

const allExtras: Profile["extras"] = {
  vatUe: true,
  vat9m: true,
  contributionHoliday: true,
  malyZusPlus: true,
  taxFormChange: true,
  ikze: true,
  ksefTokens: true,
};

function dates(events: readonly { date: string }[]): string[] {
  return events.map((e) => e.date);
}

describe("buildEvents", () => {
  it("builds the default profile (monthly VAT, monthly advances, scale)", () => {
    const events = buildEvents(DEFAULT_PROFILE);
    // 2 KSeF + 14 ZUS + 1 health + 14 JPK + 2 PKD + 1 annual return
    expect(events).toHaveLength(34);
    // December 2026 comes first.
    expect(events[0]).toMatchObject({
      id: "2026-12-21-zus-advance",
      originalDate: "2026-12-20",
      params: { month: 11, year: 2026 },
    });
    expect(events.find((e) => e.id === "2026-12-28-jpk-vat")).toMatchObject({
      templateKey: "jpkV7m",
      originalDate: "2026-12-25",
      params: { month: 11, year: 2026 },
    });
    expect(events.find((e) => e.id === "2026-12-31-pkd")).toMatchObject({
      templateKey: "pkdSelfChange",
      badges: [],
    });
    expect(events.find((e) => e.id === "2026-12-31-pkd")?.originalDate).toBeUndefined();
    expect(events.find((e) => e.id === "2027-01-01-ksef-start")).toBeDefined();
    expect(events.find((e) => e.id === "2028-01-01-ksef-penalties")).toMatchObject({
      templateKey: "ksefPenalties",
      badges: [],
      appliesTo: ["everyone"],
    });
    expect(events.find((e) => e.type === "ksefPenalties")?.originalDate).toBeUndefined();
    const jan20 = events.find((e) => e.id === "2027-01-20-zus-advance");
    expect(jan20).toMatchObject({
      templateKey: "zusAdvanceMonthly",
      params: { month: 12, year: 2026 },
      notes: ["yearEndAdvanceNote"],
    });
    const feb22 = events.find((e) => e.id === "2027-02-22-zus-advance");
    expect(feb22?.originalDate).toBe("2027-02-20");
    expect(feb22?.notes).toEqual([]);
    const annual = events.find((e) => e.type === "annualReturn");
    expect(annual).toMatchObject({
      date: "2027-04-30",
      templateKey: "annualReturn.scale",
      titleKey: "titleWithJpk",
      notes: ["annualReturn.jpkPkpirNote"],
    });
    expect(events.filter((e) => e.templateKey === "jpkV7m")).toHaveLength(14);
    expect(events.find((e) => e.date === "2027-09-27")?.originalDate).toBe("2027-09-25");
  });

  it("is sorted by date", () => {
    const sorted = dates(buildEvents({ ...DEFAULT_PROFILE, extras: allExtras }));
    expect(sorted).toEqual([...sorted].sort());
  });

  it("builds quarterly VAT, quarterly advances and lump sum", () => {
    const events = buildEvents({
      vat: "quarterly",
      advances: "quarterly",
      taxForm: "lumpSum",
      extras: DEFAULT_PROFILE.extras,
    });
    const zus = events.filter((e) => e.type === "zusAdvance");
    expect(zus.filter((e) => e.templateKey === "zusAdvanceQuarterly").map((e) => e.date)).toEqual([
      "2027-01-20",
      "2027-04-20",
      "2027-07-20",
      "2027-10-20",
      "2028-01-20",
    ]);
    expect(zus.filter((e) => e.templateKey === "zusOnly")).toHaveLength(9);
    expect(zus.find((e) => e.date === "2027-01-20")?.params).toMatchObject({
      quarter: 4,
      year: 2026,
    });
    expect(zus.find((e) => e.date === "2028-01-20")?.params).toMatchObject({
      quarter: 4,
      year: 2027,
    });
    const quarter = events.filter((e) => e.templateKey === "jpkV7kQuarter");
    expect(dates(quarter)).toEqual([
      "2027-01-25",
      "2027-04-26",
      "2027-07-26",
      "2027-10-25",
      "2028-01-25",
    ]);
    const records = events.filter((e) => e.templateKey === "jpkV7kRecords");
    expect(dates(records)).toEqual([
      "2026-12-28",
      "2027-02-25",
      "2027-03-25",
      "2027-05-25",
      "2027-06-25",
      "2027-08-25",
      "2027-09-27",
      "2027-11-25",
      "2027-12-27",
    ]);
    const annual = events.find((e) => e.type === "annualReturn");
    expect(annual).toMatchObject({
      templateKey: "annualReturn.lumpSum",
      titleKey: "title",
      notes: ["annualReturn.jpkLaterNote"],
    });
  });

  it("uses the EWP note for lump sum with monthly VAT", () => {
    const events = buildEvents({ ...DEFAULT_PROFILE, taxForm: "lumpSum" });
    expect(events.find((e) => e.type === "annualReturn")?.notes).toEqual([
      "annualReturn.jpkEwpNote",
    ]);
  });

  it("builds exempt VAT with VAT-UE and VAT-9M as standalone events", () => {
    const events = buildEvents({
      ...DEFAULT_PROFILE,
      vat: "exempt",
      extras: { ...DEFAULT_PROFILE.extras, vatUe: true, vat9m: true },
    });
    expect(events.filter((e) => e.type === "jpkVat")).toHaveLength(0);
    const ue = events.filter((e) => e.type === "vatUe");
    const nine = events.filter((e) => e.type === "vat9m");
    expect(dates(ue)).toEqual(dates(JPK_DATES));
    expect(dates(nine)).toEqual(dates(JPK_DATES));
    expect(ue[0].params).toMatchObject({ month: 11, year: 2026 });
    expect(events.find((e) => e.type === "annualReturn")?.notes).toEqual([
      "annualReturn.jpkLaterNote",
    ]);
  });

  it("ignores VAT-9M for active VAT and merges VAT-UE into the JPK event", () => {
    const events = buildEvents({
      ...DEFAULT_PROFILE,
      extras: { ...DEFAULT_PROFILE.extras, vatUe: true, vat9m: true },
    });
    expect(events.filter((e) => e.type === "vat9m" || e.type === "vatUe")).toHaveLength(0);
    const jpk = events.filter((e) => e.type === "jpkVat");
    expect(jpk.every((e) => e.titleKey === "titleWithVatUe" && e.notes.includes("vatUeNote"))).toBe(
      true,
    );
  });

  it("adds every extra", () => {
    const events = buildEvents({ ...DEFAULT_PROFILE, vat: "exempt", extras: allExtras });
    const holiday = events.filter((e) => e.type === "contributionHoliday");
    expect(dates(holiday)).toEqual([
      "2026-12-31",
      "2027-01-31",
      "2027-02-28",
      "2027-03-31",
      "2027-04-30",
      "2027-05-31",
      "2027-06-30",
      "2027-07-31",
      "2027-08-31",
      "2027-09-30",
      "2027-10-31",
      "2027-11-30",
      "2027-12-31",
    ]);
    expect(holiday.map((e) => e.params.monthNext)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1,
    ]);
    expect(holiday.filter((e) => e.badges.includes("noShift")).map((e) => e.date)).toEqual([
      "2027-01-31",
      "2027-02-28",
      "2027-07-31",
      "2027-10-31",
    ]);
    expect(events.find((e) => e.type === "malyZusPlus")).toMatchObject({
      date: "2027-01-29",
      badges: ["uncertain"],
    });
    expect(events.find((e) => e.type === "taxFormChange")).toMatchObject({
      date: "2027-02-19",
      badges: ["uncertain"],
    });
    expect(events.find((e) => e.type === "ksefTokens")).toMatchObject({
      date: "2027-11-30",
      badges: ["uncertain"],
    });
    const ikze = events.filter((e) => e.type === "ikze");
    expect(ikze.map((e) => [e.date, e.params.year])).toEqual([
      ["2026-12-31", 2026],
      ["2027-12-31", 2027],
    ]);
    expect(ikze.every((e) => e.badges.includes("noShift"))).toBe(true);
    expect(holiday[0].params).toMatchObject({ month: 12, year: 2026, monthNext: 1 });
    expect(events.find((e) => e.id === "2027-02-22-zus-advance")?.notes).toEqual([
      "malyZusPlusAnnualNote",
    ]);
    expect(events.find((e) => e.type === "annualReturn")?.notes).toEqual([
      "annualReturn.jpkLaterNote",
      "annualReturn.ikzeNote",
    ]);
  });

  it("keeps ids unique and independent of the profile where events overlap", () => {
    const full = buildEvents({ ...DEFAULT_PROFILE, extras: allExtras });
    const ids = full.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    const quarterly = buildEvents({
      vat: "quarterly",
      advances: "quarterly",
      taxForm: "linear",
      extras: DEFAULT_PROFILE.extras,
    });
    const baseIds = new Set(buildEvents(DEFAULT_PROFILE).map((e) => e.id));
    // Same deadlines keep the same id whatever the profile, so subscribers keep event identity.
    expect(quarterly.every((e) => baseIds.has(e.id))).toBe(true);
  });
});

describe("profile query", () => {
  it("round-trips every combination of the main options", () => {
    for (const vat of ["monthly", "quarterly", "exempt"] as const) {
      for (const advances of ["monthly", "quarterly"] as const) {
        for (const taxForm of ["scale", "linear", "lumpSum"] as const) {
          const profile: Profile = { vat, advances, taxForm, extras: allExtras };
          for (const includeDefaults of [false, true]) {
            const query = encodeProfile(profile, { includeDefaults });
            expect(parseProfile(new URLSearchParams(query))).toEqual(profile);
          }
        }
      }
    }
  });

  it("omits defaults unless asked", () => {
    expect(encodeProfile(DEFAULT_PROFILE)).toBe("");
    expect(encodeProfile(DEFAULT_PROFILE, { includeDefaults: true })).toBe(
      "vat=m&adv=m&form=skala",
    );
    expect(
      encodeProfile({
        ...DEFAULT_PROFILE,
        vat: "exempt",
        extras: { ...DEFAULT_PROFILE.extras, vatUe: true, ikze: true },
      }),
    ).toBe("vat=z&x=ue,ikze");
  });

  it("falls back to defaults on garbage", () => {
    expect(parseProfile(new URLSearchParams(""))).toEqual(DEFAULT_PROFILE);
    expect(
      parseProfile(new URLSearchParams("vat=zzz&adv=&form=%00&x=nope,,ue,,%E2%9C%93")),
    ).toEqual({ ...DEFAULT_PROFILE, extras: { ...DEFAULT_PROFILE.extras, vatUe: true } });
    expect(parseProfile(new URLSearchParams("vat=q&vat=z")).vat).toBe("quarterly");
  });
});
