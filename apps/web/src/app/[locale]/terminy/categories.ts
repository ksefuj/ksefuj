import type { DeadlineType } from "@/lib/tax-deadlines";

export type Category = "zus" | "vat" | "annual" | "reminder";

export const CATEGORY_ORDER: readonly Category[] = ["zus", "vat", "annual", "reminder"];

const BY_TYPE: Record<DeadlineType, Category> = {
  zusAdvance: "zus",
  healthAnnual: "zus",
  jpkVat: "vat",
  vatUe: "vat",
  vat9m: "vat",
  annualReturn: "annual",
  ksefStart: "annual",
  ksefPenalties: "annual",
  pkd: "annual",
  contributionHoliday: "reminder",
  malyZusPlus: "reminder",
  taxFormChange: "reminder",
  ikze: "reminder",
  ksefTokens: "reminder",
};

export function categoryOf(type: DeadlineType): Category {
  return BY_TYPE[type];
}

/** Pastel tokens per category: chip (background + text), dot, and the accent bar in the details. */
export const CATEGORY_STYLES: Record<Category, { chip: string; dot: string; bar: string }> = {
  zus: { chip: "bg-violet-100 text-violet-800", dot: "bg-violet-400", bar: "bg-violet-400" },
  vat: { chip: "bg-sky-100 text-sky-800", dot: "bg-sky-400", bar: "bg-sky-400" },
  annual: {
    chip: "bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-400",
    bar: "bg-emerald-400",
  },
  reminder: { chip: "bg-slate-100 text-slate-700", dot: "bg-slate-400", bar: "bg-slate-300" },
};
