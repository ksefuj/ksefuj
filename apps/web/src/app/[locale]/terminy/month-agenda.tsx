import { cn } from "@/lib/utils";
import { formatDateShort, type Translate } from "@/lib/terminy-render";
import { getMilestoneStatus } from "@/lib/ksef-calendar";
import type { MonthRef } from "@/lib/calendar-grid";
import { CATEGORY_STYLES, categoryOf } from "./categories";
import { EventBadges } from "./day-details";
import type { EventView } from "./types";

/** Plain list of the visible month's deadlines: a readable, printable alternative to the grid. */
export function MonthAgenda({
  t,
  month,
  items,
  now,
}: {
  t: Translate;
  month: MonthRef;
  items: readonly EventView[];
  now: Date | null;
}) {
  return (
    <section aria-labelledby="terminy-agenda" className="space-y-3">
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
          {items.map((item) => {
            const { event, view } = item;
            const isPast = now !== null && getMilestoneStatus(event, now).phase === "past";
            return (
              <li
                key={event.id}
                className={cn(
                  "grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[6rem_1fr]",
                  isPast && "opacity-60",
                )}
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-700 sm:pt-0.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      CATEGORY_STYLES[categoryOf(event.type)].dot,
                    )}
                  />
                  {formatDateShort(t, event.date)}
                </p>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold leading-snug text-slate-900">{view.title}</p>
                    <EventBadges t={t} item={item} now={now} />
                  </div>
                  <p className="text-sm text-slate-600">{view.description}</p>
                  <p className="text-xs text-slate-500">
                    {t("list.appliesTo")} {view.appliesTo}
                    {view.shiftedFrom && (
                      <>
                        {" · "}
                        <span title={view.shiftedFromHint}>{view.shiftedFrom}</span>
                      </>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
