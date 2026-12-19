/**
 * Tax and ZUS deadline calendar (December 2026 - January 2028) for a sole proprietorship (JDG)
 * without employees.
 *
 * Locale-independent data and logic. Dates are hand-written and already shifted from weekends and
 * holidays (art. 12 § 5 of the Tax Ordinance); `tax-deadlines.test.ts` recomputes the shift from the
 * statutory date and guards the list. Copy lives in i18n under `content.terminy` and is rendered by
 * the caller (page via next-intl, feed via a server translator).
 *
 * Facts and legal bases: apps/web/content/pl/blog/kalendarz-jdg-2027.mdx.
 */

export type VatMode = "monthly" | "quarterly" | "exempt";
export type AdvanceMode = "monthly" | "quarterly";
export type TaxForm = "scale" | "linear" | "lumpSum";

export interface ProfileExtras {
  vatUe: boolean;
  vat9m: boolean;
  contributionHoliday: boolean;
  malyZusPlus: boolean;
  taxFormChange: boolean;
  ikze: boolean;
  ksefTokens: boolean;
}

export interface Profile {
  vat: VatMode;
  advances: AdvanceMode;
  taxForm: TaxForm;
  extras: ProfileExtras;
}

export const DEFAULT_PROFILE: Profile = {
  vat: "monthly",
  advances: "monthly",
  taxForm: "scale",
  extras: {
    vatUe: false,
    vat9m: false,
    contributionHoliday: false,
    malyZusPlus: false,
    taxFormChange: false,
    ikze: false,
    ksefTokens: false,
  },
};

/** Bump when any date or rule below changes. Used as DTSTAMP so the calendar feed is deterministic. */
export const DEADLINES_DATA_VERSION = "2026-12-19T18:00:00Z";
/** Day the dates were last checked against the sources (`YYYY-MM-DD`). */
export const DEADLINES_CHECKED_ON = "2026-12-19";
/** Polish slug of the post with legal bases and sources. */
export const DEADLINES_POST_SLUG = "kalendarz-jdg-2027";

export type DeadlineType =
  | "ksefStart"
  | "ksefPenalties"
  | "zusAdvance"
  | "healthAnnual"
  | "jpkVat"
  | "vatUe"
  | "vat9m"
  | "pkd"
  | "malyZusPlus"
  | "taxFormChange"
  | "contributionHoliday"
  | "annualReturn"
  | "ksefTokens"
  | "ikze";

/** Stable slug per type: the second half of the event id, and so of the feed UID. */
const TYPE_SLUGS: Record<DeadlineType, string> = {
  ksefStart: "ksef-start",
  ksefPenalties: "ksef-penalties",
  zusAdvance: "zus-advance",
  healthAnnual: "health-annual",
  jpkVat: "jpk-vat",
  vatUe: "vat-ue",
  vat9m: "vat-9m",
  pkd: "pkd",
  malyZusPlus: "maly-zus-plus",
  taxFormChange: "tax-form-change",
  contributionHoliday: "contribution-holiday",
  annualReturn: "annual-return",
  ksefTokens: "ksef-tokens",
  ikze: "ikze",
};

export type EventBadge = "uncertain" | "noShift";

/** Message keys under `events.` that add a sentence to the description. */
export type NoteKey =
  | "yearEndAdvanceNote"
  | "malyZusPlusAnnualNote"
  | "vatUeNote"
  | "annualReturn.jpkPkpirNote"
  | "annualReturn.jpkEwpNote"
  | "annualReturn.jpkLaterNote"
  | "annualReturn.ikzeNote";

export type AppliesToKey =
  | "everyone"
  | "vatMonthly"
  | "vatQuarterly"
  | "vatUe"
  | "vat9m"
  | "b2bInvoices"
  | "contributionHoliday"
  | "malyZusPlus"
  | "taxFormChange"
  | "scale"
  | "linear"
  | "lumpSum"
  | "ksefTokens"
  | "ikze";

export interface EventParams {
  /** Month (1-12) the event is about: the settled period, or the deadline month for holidays. */
  month: number;
  /** Year of `month`. */
  year: number;
  /** Quarter (1-4) settled by the event, if any. Its year is `year`. */
  quarter?: number;
  /** Month (1-12) of the contribution holiday, deadline month + 1. */
  monthNext?: number;
  /** Tax form, for the wording of the advance ("PIT" or "ryczałt"). Set on ZUS events. */
  taxForm?: TaxForm;
}

export interface DeadlineEvent {
  /** Stable across profiles and time: `<date>-<type slug>`. */
  id: string;
  /** Calendar day in Poland, `YYYY-MM-DD`, already shifted. */
  date: string;
  type: DeadlineType;
  /** Message path under `events.`, e.g. `zusAdvanceMonthly` or `annualReturn.scale`. */
  templateKey: string;
  /** Which title variant to use under `events.<templateKey>`. */
  titleKey: "title" | "titleWithVatUe" | "titleWithJpk";
  params: EventParams;
  badges: EventBadge[];
  notes: NoteKey[];
  appliesTo: AppliesToKey[];
  /** Statutory date when the deadline was moved to a later working day. */
  originalDate?: string;
}

interface DateEntry {
  /** Date in the statute, before any shift. */
  statutory: string;
  /** Date after moving Saturday, Sunday and holidays to the next working day. */
  date: string;
}

// Hand-written on purpose: guarded by tax-deadlines.test.ts.
export const ZUS_DATES: readonly DateEntry[] = [
  { statutory: "2026-12-20", date: "2026-12-21" },
  { statutory: "2027-01-20", date: "2027-01-20" },
  { statutory: "2027-02-20", date: "2027-02-22" },
  { statutory: "2027-03-20", date: "2027-03-22" },
  { statutory: "2027-04-20", date: "2027-04-20" },
  { statutory: "2027-05-20", date: "2027-05-20" },
  { statutory: "2027-06-20", date: "2027-06-21" },
  { statutory: "2027-07-20", date: "2027-07-20" },
  { statutory: "2027-08-20", date: "2027-08-20" },
  { statutory: "2027-09-20", date: "2027-09-20" },
  { statutory: "2027-10-20", date: "2027-10-20" },
  { statutory: "2027-11-20", date: "2027-11-22" },
  { statutory: "2027-12-20", date: "2027-12-20" },
  { statutory: "2028-01-20", date: "2028-01-20" },
];

export const JPK_DATES: readonly DateEntry[] = [
  { statutory: "2026-12-25", date: "2026-12-28" },
  { statutory: "2027-01-25", date: "2027-01-25" },
  { statutory: "2027-02-25", date: "2027-02-25" },
  { statutory: "2027-03-25", date: "2027-03-25" },
  { statutory: "2027-04-25", date: "2027-04-26" },
  { statutory: "2027-05-25", date: "2027-05-25" },
  { statutory: "2027-06-25", date: "2027-06-25" },
  { statutory: "2027-07-25", date: "2027-07-26" },
  { statutory: "2027-08-25", date: "2027-08-25" },
  { statutory: "2027-09-25", date: "2027-09-27" },
  { statutory: "2027-10-25", date: "2027-10-25" },
  { statutory: "2027-11-25", date: "2027-11-25" },
  { statutory: "2027-12-25", date: "2027-12-27" },
  { statutory: "2028-01-25", date: "2028-01-25" },
];

export const HEALTH_ANNUAL: DateEntry = { statutory: "2027-05-20", date: "2027-05-20" };
export const ANNUAL_RETURN: DateEntry = { statutory: "2027-04-30", date: "2027-04-30" };

/** Last day of each month (never shifted). `noShift` marks the ones that fall on a weekend. */
const CONTRIBUTION_HOLIDAY_DATES: readonly { date: string; noShift: boolean }[] = [
  { date: "2026-12-31", noShift: false },
  { date: "2027-01-31", noShift: true },
  { date: "2027-02-28", noShift: true },
  { date: "2027-03-31", noShift: false },
  { date: "2027-04-30", noShift: false },
  { date: "2027-05-31", noShift: false },
  { date: "2027-06-30", noShift: false },
  { date: "2027-07-31", noShift: true },
  { date: "2027-08-31", noShift: false },
  { date: "2027-09-30", noShift: false },
  { date: "2027-10-31", noShift: true },
  { date: "2027-11-30", noShift: false },
  { date: "2027-12-31", noShift: false },
];

const KSEF_START = "2027-01-01";
const KSEF_PENALTIES_DATE = "2028-01-01";
const PKD_SELF_CHANGE_DATE = "2026-12-31";
const PKD_DATE = "2027-01-31";
const MALY_ZUS_PLUS_DATE = "2027-01-29";
const TAX_FORM_CHANGE_DATE = "2027-02-19";
const KSEF_TOKENS_DATE = "2027-11-30";
/** Last day of paying in for the IKZE relief of the same year. */
const IKZE_DATES: readonly string[] = ["2026-12-31", "2027-12-31"];
const MALY_ZUS_PLUS_ANNUAL_NOTE_DATE = "2027-02-22";

function monthOf(date: string): number {
  return Number(date.slice(5, 7));
}

function yearOf(date: string): number {
  return Number(date.slice(0, 4));
}

/** Month before the one `date` falls in: the period a monthly deadline settles. */
function previousMonth(date: string): { month: number; year: number } {
  const month = monthOf(date);
  return month === 1
    ? { month: 12, year: yearOf(date) - 1 }
    : { month: month - 1, year: yearOf(date) };
}

/** Quarter settled by a deadline in Jan/Apr/Jul/Oct, or undefined in other months. */
function quarterSettledAt(date: string): number | undefined {
  switch (monthOf(date)) {
    case 1:
      return 4;
    case 4:
      return 1;
    case 7:
      return 2;
    case 10:
      return 3;
    default:
      return undefined;
  }
}

function makeEvent(
  date: string,
  type: DeadlineType,
  templateKey: string,
  params: EventParams,
  extra: Partial<
    Pick<DeadlineEvent, "titleKey" | "badges" | "notes" | "appliesTo" | "originalDate">
  > = {},
): DeadlineEvent {
  return {
    id: `${date}-${TYPE_SLUGS[type]}`,
    date,
    type,
    templateKey,
    titleKey: extra.titleKey ?? "title",
    params,
    badges: extra.badges ?? [],
    notes: extra.notes ?? [],
    appliesTo: extra.appliesTo ?? ["everyone"],
    ...(extra.originalDate ? { originalDate: extra.originalDate } : {}),
  };
}

function originalOf(entry: DateEntry): string | undefined {
  return entry.statutory === entry.date ? undefined : entry.statutory;
}

/** All deadlines for a profile, sorted by date (stable within a day). */
export function buildEvents(profile: Profile): DeadlineEvent[] {
  const { vat, advances, taxForm, extras } = profile;
  const events: DeadlineEvent[] = [];

  events.push(
    makeEvent(
      KSEF_START,
      "ksefStart",
      "ksefStart",
      { month: 1, year: 2027 },
      {
        appliesTo: ["b2bInvoices"],
      },
    ),
  );

  events.push(
    makeEvent(
      KSEF_PENALTIES_DATE,
      "ksefPenalties",
      "ksefPenalties",
      { month: 1, year: 2028 },
      { appliesTo: ["everyone"] },
    ),
  );

  for (const entry of ZUS_DATES) {
    const prev = previousMonth(entry.date);
    const quarter = quarterSettledAt(entry.date);
    const notes: NoteKey[] = [];
    if (monthOf(entry.date) === 1) {
      notes.push("yearEndAdvanceNote");
    }
    if (extras.malyZusPlus && entry.date === MALY_ZUS_PLUS_ANNUAL_NOTE_DATE) {
      notes.push("malyZusPlusAnnualNote");
    }
    let templateKey: string;
    let params: EventParams;
    if (advances === "monthly") {
      templateKey = "zusAdvanceMonthly";
      params = { month: prev.month, year: prev.year, taxForm };
    } else if (quarter !== undefined) {
      templateKey = "zusAdvanceQuarterly";
      params = { month: prev.month, year: prev.year, quarter, taxForm };
    } else {
      templateKey = "zusOnly";
      params = { month: prev.month, year: prev.year, taxForm };
    }
    events.push(
      makeEvent(entry.date, "zusAdvance", templateKey, params, {
        notes,
        originalDate: originalOf(entry),
      }),
    );
  }

  events.push(
    makeEvent(HEALTH_ANNUAL.date, "healthAnnual", "healthAnnual", { month: 4, year: 2027 }),
  );

  for (const entry of JPK_DATES) {
    const prev = previousMonth(entry.date);
    const originalDate = originalOf(entry);
    if (vat === "exempt") {
      if (extras.vatUe) {
        events.push(
          makeEvent(
            entry.date,
            "vatUe",
            "vatUe",
            { month: prev.month, year: prev.year },
            {
              appliesTo: ["vatUe"],
              originalDate,
            },
          ),
        );
      }
      if (extras.vat9m) {
        events.push(
          makeEvent(
            entry.date,
            "vat9m",
            "vat9m",
            { month: prev.month, year: prev.year },
            {
              appliesTo: ["vat9m"],
              originalDate,
            },
          ),
        );
      }
      continue;
    }
    const quarter = quarterSettledAt(entry.date);
    const withUe = extras.vatUe;
    const common = {
      titleKey: withUe ? ("titleWithVatUe" as const) : ("title" as const),
      notes: withUe ? (["vatUeNote"] as NoteKey[]) : [],
      originalDate,
    };
    if (vat === "monthly") {
      events.push(
        makeEvent(
          entry.date,
          "jpkVat",
          "jpkV7m",
          { month: prev.month, year: prev.year },
          {
            ...common,
            appliesTo: ["vatMonthly"],
          },
        ),
      );
    } else if (quarter !== undefined) {
      events.push(
        makeEvent(
          entry.date,
          "jpkVat",
          "jpkV7kQuarter",
          { month: prev.month, year: prev.year, quarter },
          { ...common, appliesTo: ["vatQuarterly"] },
        ),
      );
    } else {
      events.push(
        makeEvent(
          entry.date,
          "jpkVat",
          "jpkV7kRecords",
          { month: prev.month, year: prev.year },
          {
            ...common,
            appliesTo: ["vatQuarterly"],
          },
        ),
      );
    }
  }

  events.push(makeEvent(PKD_SELF_CHANGE_DATE, "pkd", "pkdSelfChange", { month: 12, year: 2026 }));
  events.push(makeEvent(PKD_DATE, "pkd", "pkd", { month: 1, year: 2027 }));

  if (extras.malyZusPlus) {
    events.push(
      makeEvent(
        MALY_ZUS_PLUS_DATE,
        "malyZusPlus",
        "malyZusPlus",
        { month: 1, year: 2027 },
        {
          badges: ["uncertain"],
          appliesTo: ["malyZusPlus"],
        },
      ),
    );
  }

  if (extras.taxFormChange) {
    events.push(
      makeEvent(
        TAX_FORM_CHANGE_DATE,
        "taxFormChange",
        "taxFormChange",
        { month: 2, year: 2027 },
        {
          badges: ["uncertain"],
          appliesTo: ["taxFormChange"],
        },
      ),
    );
  }

  if (extras.contributionHoliday) {
    for (const entry of CONTRIBUTION_HOLIDAY_DATES) {
      const month = monthOf(entry.date);
      events.push(
        makeEvent(
          entry.date,
          "contributionHoliday",
          "contributionHoliday",
          { month, year: yearOf(entry.date), monthNext: month === 12 ? 1 : month + 1 },
          {
            badges: entry.noShift ? ["noShift"] : [],
            appliesTo: ["contributionHoliday"],
          },
        ),
      );
    }
  }

  const annualNotes: NoteKey[] = [];
  if (vat === "monthly") {
    annualNotes.push(
      taxForm === "lumpSum" ? "annualReturn.jpkEwpNote" : "annualReturn.jpkPkpirNote",
    );
  } else {
    annualNotes.push("annualReturn.jpkLaterNote");
  }
  if (extras.ikze) {
    annualNotes.push("annualReturn.ikzeNote");
  }
  events.push(
    makeEvent(
      ANNUAL_RETURN.date,
      "annualReturn",
      `annualReturn.${taxForm}`,
      { month: 4, year: 2027 },
      {
        titleKey: vat === "monthly" ? "titleWithJpk" : "title",
        notes: annualNotes,
        appliesTo: [taxForm],
      },
    ),
  );

  if (extras.ksefTokens) {
    events.push(
      makeEvent(
        KSEF_TOKENS_DATE,
        "ksefTokens",
        "ksefTokens",
        { month: 11, year: 2027 },
        {
          badges: ["uncertain"],
          appliesTo: ["ksefTokens"],
        },
      ),
    );
  }

  if (extras.ikze) {
    for (const date of IKZE_DATES) {
      events.push(
        makeEvent(
          date,
          "ikze",
          "ikze",
          { month: 12, year: yearOf(date) },
          {
            badges: ["noShift"],
            appliesTo: ["ikze"],
          },
        ),
      );
    }
  }

  // Array.prototype.sort is stable: events on one day keep their insertion order.
  return events.sort((a, b) => a.date.localeCompare(b.date));
}

// --- Profile <-> query string -------------------------------------------------------------

const VAT_CODES: Record<VatMode, string> = { monthly: "m", quarterly: "q", exempt: "z" };
const ADVANCE_CODES: Record<AdvanceMode, string> = { monthly: "m", quarterly: "q" };
const FORM_CODES: Record<TaxForm, string> = {
  scale: "skala",
  linear: "liniowy",
  lumpSum: "ryczalt",
};
const EXTRA_CODES: readonly (readonly [keyof ProfileExtras, string])[] = [
  ["vatUe", "ue"],
  ["vat9m", "9m"],
  ["contributionHoliday", "wak"],
  ["malyZusPlus", "mzp"],
  ["taxFormChange", "forma"],
  ["ikze", "ikze"],
  ["ksefTokens", "tok"],
];

function invert<K extends string>(map: Record<K, string>): Map<string, K> {
  return new Map((Object.entries(map) as [K, string][]).map(([key, code]) => [code, key]));
}

const VAT_BY_CODE = invert(VAT_CODES);
const ADVANCE_BY_CODE = invert(ADVANCE_CODES);
const FORM_BY_CODE = invert(FORM_CODES);

/**
 * Encodes a profile as `vat=m&adv=q&form=skala&x=ue,ikze`. By default values equal to the defaults
 * are left out (short page URLs); the feed URL asks for all of them so it does not depend on defaults.
 */
export function encodeProfile(
  profile: Profile,
  { includeDefaults = false }: { includeDefaults?: boolean } = {},
): string {
  const params = new URLSearchParams();
  if (includeDefaults || profile.vat !== DEFAULT_PROFILE.vat) {
    params.set("vat", VAT_CODES[profile.vat]);
  }
  if (includeDefaults || profile.advances !== DEFAULT_PROFILE.advances) {
    params.set("adv", ADVANCE_CODES[profile.advances]);
  }
  if (includeDefaults || profile.taxForm !== DEFAULT_PROFILE.taxForm) {
    params.set("form", FORM_CODES[profile.taxForm]);
  }
  const extras = EXTRA_CODES.filter(([key]) => profile.extras[key]).map(([, code]) => code);
  if (extras.length > 0) {
    params.set("x", extras.join(","));
  }
  // Commas stay readable in the extras list.
  return params.toString().replace(/%2C/g, ",");
}

/** Reads a profile from query params. Unknown or missing values fall back to the defaults. */
export function parseProfile(params: { get(name: string): string | null }): Profile {
  const extras = { ...DEFAULT_PROFILE.extras };
  const codes = new Set((params.get("x") ?? "").split(",").map((code) => code.trim()));
  for (const [key, code] of EXTRA_CODES) {
    extras[key] = codes.has(code);
  }
  return {
    vat: VAT_BY_CODE.get(params.get("vat") ?? "") ?? DEFAULT_PROFILE.vat,
    advances: ADVANCE_BY_CODE.get(params.get("adv") ?? "") ?? DEFAULT_PROFILE.advances,
    taxForm: FORM_BY_CODE.get(params.get("form") ?? "") ?? DEFAULT_PROFILE.taxForm,
    extras,
  };
}

/** Number of ticked extras, for analytics. */
export function countExtras(profile: Profile): number {
  return EXTRA_CODES.filter(([key]) => profile.extras[key]).length;
}
