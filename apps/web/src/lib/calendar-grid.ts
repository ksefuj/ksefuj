/** Month-grid arithmetic for the deadlines calendar. Weeks start on Monday; dates are `YYYY-MM-DD`. */

export interface MonthRef {
  year: number;
  /** 1-12 */
  month: number;
}

export const FIRST_MONTH: MonthRef = { year: 2026, month: 12 };
export const LAST_MONTH: MonthRef = { year: 2028, month: 1 };

function index({ year, month }: MonthRef): number {
  return year * 12 + (month - 1);
}

export function isMonthInRange(ref: MonthRef): boolean {
  return index(ref) >= index(FIRST_MONTH) && index(ref) <= index(LAST_MONTH);
}

/** `ref` itself when in range, else the nearest end of the range. */
export function clampMonth(ref: MonthRef): MonthRef {
  if (index(ref) < index(FIRST_MONTH)) {
    return FIRST_MONTH;
  }
  return index(ref) > index(LAST_MONTH) ? LAST_MONTH : ref;
}

export function shiftMonth(ref: MonthRef, delta: number): MonthRef {
  const next = index(ref) + delta;
  return { year: Math.floor(next / 12), month: (next % 12) + 1 };
}

export function monthOf(isoDay: string): MonthRef {
  return { year: Number(isoDay.slice(0, 4)), month: Number(isoDay.slice(5, 7)) };
}

export function toIso(year: number, month: number, day: number): string {
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
}

export function daysInMonth({ year, month }: MonthRef): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Monday-based weekday offset of the 1st (0 = Monday ... 6 = Sunday). */
export function firstWeekdayOffset({ year, month }: MonthRef): number {
  return (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
}

/** Whole weeks (5 or 6) covering the month, including the leading and trailing days of its neighbours. */
export function buildMonthWeeks(ref: MonthRef): string[][] {
  const offset = firstWeekdayOffset(ref);
  const rows = Math.ceil((offset + daysInMonth(ref)) / 7);
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: 7 }, (_, col) => toIso(ref.year, ref.month, 1 - offset + row * 7 + col)),
  );
}

/** ISO weekday of `isoDay`: 1 = Monday ... 7 = Sunday. */
export function weekdayOf(isoDay: string): number {
  const [y, m, d] = isoDay.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() || 7;
}

export function isWeekend(isoDay: string): boolean {
  return weekdayOf(isoDay) >= 6;
}

/** `isoDay` plus `days` calendar days. */
export function addDaysIso(isoDay: string, days: number): string {
  const [y, m, d] = isoDay.split("-").map(Number);
  return toIso(y, m, d + days);
}
