"use client";

import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  addDaysIso,
  buildMonthWeeks,
  daysInMonth,
  isMonthInRange,
  isWeekend,
  monthOf,
  type MonthRef,
  toIso,
} from "@/lib/calendar-grid";
import { holidayOn } from "@/lib/polish-holidays";
import { CATEGORY_STYLES, categoryOf } from "./categories";
import { dayAriaLabel } from "./day-label";
import type { DayContext, EventView } from "./types";

const MAX_CHIPS = 2;

function numberTone(isToday: boolean, isHoliday: boolean, muted: boolean): string {
  if (isToday) {
    return "bg-violet-600 text-white";
  }
  if (isHoliday) {
    return "text-rose-600";
  }
  return muted ? "text-slate-400" : "text-slate-700";
}

function MonthCell({
  isoDay,
  inMonth,
  events,
  ctx,
  selected,
  focusable,
  onSelect,
  onKeyDown,
  register,
}: {
  isoDay: string;
  inMonth: boolean;
  events: readonly EventView[];
  ctx: DayContext;
  selected: boolean;
  focusable: boolean;
  onSelect: (isoDay: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, isoDay: string) => void;
  register: (isoDay: string, node: HTMLButtonElement | null) => void;
}) {
  const { t, today } = ctx;
  const holiday = holidayOn(isoDay);
  const weekend = isWeekend(isoDay);
  const isToday = isoDay === today;
  const isPast = today !== null && isoDay < today;
  const shown = events.slice(0, MAX_CHIPS);
  const extra = events.length - shown.length;
  const holidayName = holiday ? t(`holidays.${holiday}`) : undefined;

  return (
    <div
      role="gridcell"
      aria-selected={selected}
      className={cn(
        "relative bg-white",
        (weekend || !inMonth) && "bg-slate-50/80",
        holiday && inMonth && "bg-rose-50/60",
      )}
    >
      <button
        ref={(node) => register(isoDay, node)}
        type="button"
        tabIndex={focusable ? 0 : -1}
        aria-label={dayAriaLabel(t, isoDay, events, today)}
        aria-pressed={selected}
        title={holidayName}
        onClick={() => onSelect(isoDay)}
        onKeyDown={(event) => onKeyDown(event, isoDay)}
        className={cn(
          "flex h-full min-h-[3.5rem] w-full flex-col gap-1 p-1 text-left transition-colors focus:outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400 md:min-h-[5.5rem] md:p-1.5",
          "hover:bg-violet-50/60",
          selected && "bg-violet-50 ring-2 ring-inset ring-violet-300",
          isToday && "ring-2 ring-inset ring-violet-500",
          !inMonth && "opacity-60",
          isPast && inMonth && "opacity-70",
        )}
      >
        <span
          className={cn(
            "flex h-6 min-w-6 items-center justify-center self-start rounded-full px-1 text-xs font-semibold tabular-nums md:text-[13px]",
            numberTone(isToday, Boolean(holiday), weekend || !inMonth),
          )}
        >
          {Number(isoDay.slice(8, 10))}
        </span>

        {/* Desktop: chips. */}
        <span className="hidden min-w-0 flex-col gap-0.5 md:flex" aria-hidden="true">
          {shown.map(({ event, view }) => {
            const uncertain = event.badges.includes("uncertain");
            return (
              <span
                key={event.id}
                className={cn(
                  "flex min-w-0 items-start gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium leading-[1.2]",
                  CATEGORY_STYLES[categoryOf(event.type)].chip,
                  uncertain && "ring-1 ring-inset ring-amber-400",
                )}
              >
                {uncertain && (
                  <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                )}
                <span className="line-clamp-2 break-words">{view.title}</span>
              </span>
            );
          })}
          {extra > 0 && (
            <span className="px-1.5 text-[11px] font-semibold text-slate-500">+{extra}</span>
          )}
        </span>

        {/* Mobile: dots. */}
        {events.length > 0 && (
          <span className="mt-auto flex flex-wrap gap-0.5 px-0.5 md:hidden" aria-hidden="true">
            {events.slice(0, 4).map(({ event }) => (
              <span
                key={event.id}
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  CATEGORY_STYLES[categoryOf(event.type)].dot,
                  event.badges.includes("uncertain") && "ring-1 ring-amber-400 ring-offset-1",
                )}
              />
            ))}
          </span>
        )}
      </button>
    </div>
  );
}

/** The month grid: Monday-first, with roving focus and arrow/Page key navigation. */
export function MonthGrid({
  month,
  ctx,
  selectedDay,
  onSelect,
  onMonthChange,
}: {
  month: MonthRef;
  ctx: DayContext;
  selectedDay: string | null;
  onSelect: (isoDay: string) => void;
  onMonthChange: (month: MonthRef) => void;
}) {
  const { t, eventsByDay } = ctx;
  const weeks = buildMonthWeeks(month);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocus = useRef<string | null>(null);
  const first = toIso(month.year, month.month, 1);

  const [focusDay, setFocusDay] = useState<string | null>(null);
  const inGrid = (day: string | null): day is string =>
    day !== null && weeks.some((week) => week.includes(day));
  const tabStop = [focusDay, selectedDay, ctx.today].find(inGrid) ?? first;

  useEffect(() => {
    if (pendingFocus.current) {
      buttons.current.get(pendingFocus.current)?.focus();
      pendingFocus.current = null;
    }
  }, [month.year, month.month]);

  const moveTo = (target: string) => {
    const targetMonth = monthOf(target);
    const sameMonth = targetMonth.year === month.year && targetMonth.month === month.month;
    if (!sameMonth && !isMonthInRange(targetMonth)) {
      return;
    }
    setFocusDay(target);
    if (sameMonth) {
      buttons.current.get(target)?.focus();
    } else {
      pendingFocus.current = target;
      onMonthChange(targetMonth);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, isoDay: string) => {
    const deltas: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    if (event.key in deltas) {
      event.preventDefault();
      moveTo(addDaysIso(isoDay, deltas[event.key]));
    } else if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      const current = monthOf(isoDay);
      const delta = event.key === "PageUp" ? -1 : 1;
      const index = current.year * 12 + current.month - 1 + delta;
      const next = { year: Math.floor(index / 12), month: (index % 12) + 1 };
      const day = Math.min(Number(isoDay.slice(8, 10)), daysInMonth(next));
      moveTo(toIso(next.year, next.month, day));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const week = weeks.find((row) => row.includes(isoDay));
      if (week) {
        moveTo(event.key === "Home" ? week[0] : week[6]);
      }
    }
  };

  const register = (isoDay: string, node: HTMLButtonElement | null) => {
    if (node) {
      buttons.current.set(isoDay, node);
    } else {
      buttons.current.delete(isoDay);
    }
  };

  return (
    <div
      role="grid"
      aria-label={t("calendar.gridLabel")}
      className="grid grid-cols-7 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200"
    >
      <div role="row" className="contents">
        {[1, 2, 3, 4, 5, 6, 7].map((weekday) => (
          <div
            key={weekday}
            role="columnheader"
            className={cn(
              "bg-slate-50 py-2 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500",
              weekday >= 6 && "text-slate-400",
            )}
          >
            {t(`weekdays.short.${weekday}`)}
          </div>
        ))}
      </div>
      {weeks.map((week) => (
        <div key={week[0]} role="row" className="contents">
          {week.map((isoDay) => (
            <MonthCell
              key={isoDay}
              isoDay={isoDay}
              inMonth={monthOf(isoDay).month === month.month}
              events={eventsByDay.get(isoDay) ?? []}
              ctx={ctx}
              selected={isoDay === selectedDay}
              focusable={isoDay === tabStop}
              onSelect={(day) => {
                setFocusDay(day);
                onSelect(day);
              }}
              onKeyDown={handleKeyDown}
              register={register}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
