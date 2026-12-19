"use client";

import { cn } from "@/lib/utils";
import {
  buildMonthWeeks,
  FIRST_MONTH,
  isWeekend,
  LAST_MONTH,
  monthOf,
  type MonthRef,
  shiftMonth,
} from "@/lib/calendar-grid";
import { holidayOn } from "@/lib/polish-holidays";
import { monthHeading } from "@/lib/terminy-render";
import { CATEGORY_ORDER, CATEGORY_STYLES, categoryOf } from "./categories";
import { dayAriaLabel } from "./day-label";
import type { DayContext } from "./types";

const MONTH_COUNT =
  (LAST_MONTH.year - FIRST_MONTH.year) * 12 + (LAST_MONTH.month - FIRST_MONTH.month) + 1;
const MONTHS: MonthRef[] = Array.from({ length: MONTH_COUNT }, (_, i) =>
  shiftMonth(FIRST_MONTH, i),
);

/** Twelve months (plus January of the next year) at a glance; days with deadlines carry dots. */
export function YearView({
  ctx,
  onPickDay,
  onPickMonth,
}: {
  ctx: DayContext;
  onPickDay: (isoDay: string) => void;
  onPickMonth: (month: MonthRef) => void;
}) {
  const { t, today, eventsByDay } = ctx;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-4">
      {MONTHS.map((month) => (
        <section key={`${month.year}-${month.month}`} className="space-y-1.5">
          <h3 className="text-sm font-bold text-slate-900">
            <button
              type="button"
              onClick={() => onPickMonth(month)}
              className="rounded-md px-1 py-0.5 transition-colors hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              {monthHeading(t, month.month, month.year)}
            </button>
          </h3>
          <div className="rounded-2xl border border-slate-200 bg-white p-1.5">
            <div className="grid grid-cols-7 text-center text-[10px] font-semibold uppercase text-slate-400">
              {[1, 2, 3, 4, 5, 6, 7].map((weekday) => (
                <span key={weekday} className="py-1">
                  {t(`weekdays.short.${weekday}`).slice(0, 2)}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {buildMonthWeeks(month)
                .flat()
                .map((isoDay) => {
                  const inMonth = monthOf(isoDay).month === month.month;
                  if (!inMonth) {
                    return <span key={isoDay} aria-hidden="true" className="h-8" />;
                  }
                  const events = eventsByDay.get(isoDay) ?? [];
                  const isToday = isoDay === today;
                  const holiday = holidayOn(isoDay);
                  const categories = CATEGORY_ORDER.filter((category) =>
                    events.some(({ event }) => categoryOf(event.type) === category),
                  );
                  const classes = cn(
                    "relative flex h-8 flex-col items-center justify-center rounded-lg text-xs tabular-nums",
                    isWeekend(isoDay) && "bg-slate-50 text-slate-400",
                    holiday && "bg-rose-50 text-rose-600",
                    !holiday && !isWeekend(isoDay) && "text-slate-700",
                    isToday && "ring-2 ring-inset ring-violet-500",
                    today !== null && isoDay < today && "opacity-60",
                  );
                  const content = (
                    <>
                      <span className={cn(isToday && "font-bold text-violet-700")}>
                        {Number(isoDay.slice(8, 10))}
                      </span>
                      {categories.length > 0 && (
                        <span className="absolute bottom-0.5 flex gap-px" aria-hidden="true">
                          {categories.map((category) => (
                            <span
                              key={category}
                              className={cn("h-1 w-1 rounded-full", CATEGORY_STYLES[category].dot)}
                            />
                          ))}
                        </span>
                      )}
                    </>
                  );
                  return events.length > 0 ? (
                    <button
                      key={isoDay}
                      type="button"
                      aria-label={dayAriaLabel(t, isoDay, events, today)}
                      onClick={() => onPickDay(isoDay)}
                      className={cn(
                        classes,
                        "font-semibold transition-colors hover:bg-violet-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
                      )}
                    >
                      {content}
                    </button>
                  ) : (
                    <span
                      key={isoDay}
                      title={holiday ? t(`holidays.${holiday}`) : undefined}
                      className={classes}
                    >
                      {content}
                    </span>
                  );
                })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
