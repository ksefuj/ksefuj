import { cn } from "@/lib/utils";
import { formatDateShort, type Translate } from "@/lib/terminy-render";
import { getMilestoneStatus } from "@/lib/ksef-calendar";
import type { MonthRef } from "@/lib/calendar-grid";
import { CATEGORY_STYLES, categoryOf } from "./categories";
import type { EventView } from "./types";

/** Compact list of the visible month's deadlines: a readable, printable alternative to the grid. */
export function MonthAgenda({
  t,
  month,
  items,
  now,
  selectedDay,
  onSelect,
}: {
  t: Translate;
  month: MonthRef;
  items: readonly EventView[];
  now: Date | null;
  selectedDay: string | null;
  onSelect: (isoDay: string) => void;
}) {
  return (
    <section aria-labelledby="terminy-agenda" className="space-y-2">
      <div className="flex flex-wrap items-baseline gap-x-3 border-b border-slate-200 pb-2">
        <h2 id="terminy-agenda" className="text-lg font-bold text-slate-900">
          {t("agenda.title", {
            monthLoc: t(`months.locative.${month.month}`),
            year: month.year,
          })}
        </h2>
        {items.length > 0 && (
          <span className="text-sm text-slate-500">
            {t("list.monthCount", { count: items.length })}
          </span>
        )}
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500">
          {t("list.emptyMonth", { monthLoc: t(`months.locative.${month.month}`) })}
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map(({ event, view }) => {
            const isPast = now !== null && getMilestoneStatus(event, now).phase === "past";
            return (
              <li key={event.id}>
                <button
                  type="button"
                  onClick={() => onSelect(event.date)}
                  aria-pressed={event.date === selectedDay}
                  className={cn(
                    "flex w-full flex-wrap items-center gap-x-3 gap-y-0.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-violet-50/60 focus:outline-none focus:ring-2 focus:ring-violet-300",
                    event.date === selectedDay && "bg-violet-50",
                    isPast && "opacity-60",
                  )}
                >
                  <span className="w-16 shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-center text-xs font-semibold tabular-nums text-slate-700">
                    {formatDateShort(t, event.date)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      CATEGORY_STYLES[categoryOf(event.type)].dot,
                    )}
                  />
                  <span className="min-w-0 flex-1 basis-48 text-sm font-semibold text-slate-900">
                    {view.title}
                  </span>
                  <span className="min-w-0 text-xs text-slate-500 sm:max-w-[40%] sm:truncate">
                    {t("list.appliesTo")} {view.appliesTo}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
