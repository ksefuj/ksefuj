import type { DeadlineEvent } from "./tax-deadlines";

/** Translator scoped to `content.terminy` (next-intl client hook or server `getTranslations`). */
export type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface RenderedEvent {
  title: string;
  /** Description plus the notes that apply to the profile. */
  description: string;
  /** Sentence explaining the shift, only for moved deadlines. */
  shiftNote?: string;
  /** Statutory date label ("Przesunięty z 20 lutego") and its explanation, only for moved deadlines. */
  shiftedFrom?: string;
  shiftedFromHint?: string;
  appliesTo: string;
}

/** ISO weekday, 1 = Monday ... 7 = Sunday. */
export function isoWeekday(isoDay: string): number {
  const [y, m, d] = isoDay.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() || 7;
}

/** "poniedziałek, 22 lutego" */
export function formatDate(t: Translate, isoDay: string): string {
  return t("list.date", {
    weekday: t(`weekdays.long.${isoWeekday(isoDay)}`),
    day: Number(isoDay.slice(8, 10)),
    monthGen: t(`months.genitive.${Number(isoDay.slice(5, 7))}`),
  });
}

/** "20 lutego": day and genitive month, no weekday. */
export function formatDayMonth(t: Translate, isoDay: string): string {
  return `${Number(isoDay.slice(8, 10))} ${t(`months.genitive.${Number(isoDay.slice(5, 7))}`)}`;
}

/** "pn 22.2" */
export function formatDateShort(t: Translate, isoDay: string): string {
  return t("list.dateShort", {
    weekdayShort: t(`weekdays.short.${isoWeekday(isoDay)}`),
    day: Number(isoDay.slice(8, 10)),
    monthNumber: Number(isoDay.slice(5, 7)),
  });
}

/** "Styczeń 2027": month in nominative with an upper-case first letter. */
export function monthHeading(t: Translate, month: number, year: number): string {
  const name = t(`months.nominative.${month}`);
  return t("list.monthHeading", {
    month: name.charAt(0).toLocaleUpperCase() + name.slice(1),
    year,
  });
}

function withYear(t: Translate, label: string, year: number, eventYear: number): string {
  return year === eventYear ? label : t("periodWithYear", { label, year });
}

/**
 * Fills the copy templates for one event. A year is spelled out only when the period belongs to a
 * different year than the deadline (December 2026 settled in January 2027). Titles never carry it.
 */
export function renderEvent(
  t: Translate,
  event: DeadlineEvent,
  { url }: { url: string },
): RenderedEvent {
  const { params } = event;
  const eventYear = Number(event.date.slice(0, 4));
  const monthName = t(`months.nominative.${params.month}`);
  const quarterName = params.quarter === undefined ? "" : t(`quarters.${params.quarter}`);

  const base: Record<string, string | number> = {
    month: monthName,
    monthLoc: t(`months.locative.${params.month}`),
    year: params.year,
    nextYear: params.year + 1,
    url,
  };
  if (event.type === "ikze") {
    base.limit = t(`events.ikzeLimit.${params.year}`);
  }
  if (params.taxForm) {
    base.advance = t(`events.advance.${params.taxForm}`);
  }
  if (params.monthNext !== undefined) {
    base.monthNext = t(`months.nominative.${params.monthNext}`);
    base.monthNextLoc = t(`months.locative.${params.monthNext}`);
  }
  const titleValues = { ...base, quarter: quarterName };
  const bodyValues = {
    ...base,
    period: withYear(t, monthName, params.year, eventYear),
    quarter: params.quarter === undefined ? "" : withYear(t, quarterName, params.year, eventYear),
  };

  const fill = (key: string, values: Record<string, string | number>) =>
    // A period-ending value ("2026 r.") followed by the sentence's own period would double up.
    t(key, values).replace(/\.\.(?!\.)/g, ".");

  const prefix = `events.${event.templateKey}`;
  const description = [fill(`${prefix}.description`, bodyValues)]
    .concat(event.notes.map((note) => fill(`events.${note}`, bodyValues)))
    .join(" ");

  const rendered: RenderedEvent = {
    title: fill(`${prefix}.${event.titleKey}`, titleValues),
    description,
    appliesTo: event.appliesTo.map((key) => t(`appliesTo.${key}`, bodyValues)).join(", "),
  };
  if (event.originalDate) {
    const originalDate = formatDayMonth(t, event.originalDate);
    rendered.shiftNote = t("events.shiftNote", { originalDate, date: formatDate(t, event.date) });
    rendered.shiftedFrom = t("list.shiftedFrom", { originalDate });
    rendered.shiftedFromHint = t("list.shiftedFromHint", { originalDate });
  }
  return rendered;
}
