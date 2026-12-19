/**
 * Polish public holidays (days off work). Pure date arithmetic, no locale: the page maps the ids to
 * names under `content.terminy.holidays`, and the tests use the same table to guard the deadline
 * shifts.
 */

export type HolidayId =
  | "newYear"
  | "epiphany"
  | "easter"
  | "easterMonday"
  | "labourDay"
  | "constitutionDay"
  | "pentecost"
  | "corpusChristi"
  | "assumption"
  | "allSaints"
  | "independenceDay"
  | "christmasEve"
  | "christmas"
  | "boxingDay";

const FIXED: readonly (readonly [string, HolidayId])[] = [
  ["01-01", "newYear"],
  ["01-06", "epiphany"],
  ["05-01", "labourDay"],
  ["05-03", "constitutionDay"],
  ["08-15", "assumption"],
  ["11-01", "allSaints"],
  ["11-11", "independenceDay"],
  ["12-24", "christmasEve"],
  ["12-25", "christmas"],
  ["12-26", "boxingDay"],
];

function iso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** `isoDay` plus `days` calendar days. */
export function addDays(isoDay: string, days: number): string {
  const [y, m, d] = isoDay.split("-").map(Number);
  return iso(new Date(Date.UTC(y, m - 1, d + days)));
}

/** Easter Sunday (anonymous Gregorian algorithm). */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(new Date(Date.UTC(year, month - 1, day)));
}

const cache = new Map<number, ReadonlyMap<string, HolidayId>>();

/** Public holidays of `year` keyed by `YYYY-MM-DD`. */
export function polishHolidays(year: number): ReadonlyMap<string, HolidayId> {
  const cached = cache.get(year);
  if (cached) {
    return cached;
  }
  const easter = easterSunday(year);
  const map = new Map<string, HolidayId>([
    ...FIXED.map(([md, id]) => [`${year}-${md}`, id] as const),
    [easter, "easter"],
    [addDays(easter, 1), "easterMonday"],
    [addDays(easter, 49), "pentecost"],
    [addDays(easter, 60), "corpusChristi"],
  ]);
  cache.set(year, map);
  return map;
}

/** The holiday falling on `isoDay`, if any. */
export function holidayOn(isoDay: string): HolidayId | undefined {
  return polishHolidays(Number(isoDay.slice(0, 4))).get(isoDay);
}
