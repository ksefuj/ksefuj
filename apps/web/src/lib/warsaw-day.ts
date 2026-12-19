/** Calendar-day helpers anchored to Polish time, so statuses flip at Polish midnight. */

export type DayStatus =
  /** `date` is in the future; `days` is the number of calendar days left (>= 1). */
  | { phase: "upcoming"; days: number }
  /** `date` is today. */
  | { phase: "today" }
  /** `date` is in the past. */
  | { phase: "past" };

const WARSAW_DAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Warsaw",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Calendar day (`YYYY-MM-DD`) of `now` in Poland. */
export function warsawDay(now: Date): string {
  return WARSAW_DAY.format(now);
}

function dayNumber(isoDay: string): number {
  const [y, m, d] = isoDay.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** Status of a dated item relative to `now`. Pure: callers pass the current time. */
export function getDeadlineStatus(item: { date: string }, now: Date): DayStatus {
  const diff = dayNumber(item.date) - dayNumber(warsawDay(now));
  if (diff > 0) {
    return { phase: "upcoming", days: diff };
  }
  return diff === 0 ? { phase: "today" } : { phase: "past" };
}
