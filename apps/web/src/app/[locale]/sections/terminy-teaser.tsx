"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import * as amplitude from "@amplitude/analytics-browser";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import {
  buildMonthWeeks,
  FIRST_MONTH,
  isMonthInRange,
  isWeekend,
  monthOf,
  type MonthRef,
} from "@/lib/calendar-grid";
import { getMilestoneStatus, warsawDay } from "@/lib/ksef-calendar";
import { holidayOn } from "@/lib/polish-holidays";
import { buildEvents, DEFAULT_PROFILE } from "@/lib/tax-deadlines";
import { formatDate, monthHeading, renderEvent, type Translate } from "@/lib/terminy-render";
import { CATEGORY_STYLES, categoryOf } from "../terminy/categories";
import { dayAriaLabel } from "../terminy/day-label";
import type { EventView } from "../terminy/types";
import { homeLinkClasses } from "./home-section";

const EVENTS = buildEvents(DEFAULT_PROFILE);

const monthParam = (ref: MonthRef) => `${ref.year}-${String(ref.month).padStart(2, "0")}`;

/** Homepage teaser for /terminy: a small month grid, the next deadlines and a link to the calendar. */
export function TerminyTeaser() {
  const locale = useLocale();
  const t = useTranslations("landing.terminyTeaser");
  const tc = useTranslations("content.terminy") as unknown as Translate;
  // Server HTML and first client render show January 2027; today is read after mount.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const today = now ? warsawDay(now) : null;
  const month: MonthRef = useMemo(() => {
    const current = today ? monthOf(today) : null;
    return current && isMonthInRange(current) ? current : FIRST_MONTH;
  }, [today]);

  const views = useMemo<EventView[]>(
    () => EVENTS.map((event) => ({ event, view: renderEvent(tc, event, { url: "" }) })),
    [tc],
  );
  const eventsByDay = useMemo(() => {
    const map = new Map<string, EventView[]>();
    for (const item of views) {
      map.set(item.event.date, [...(map.get(item.event.date) ?? []), item]);
    }
    return map;
  }, [views]);
  const upcoming = views.filter(({ event }) => event.date >= (today ?? "0000")).slice(0, 3);

  const track = (target: "cta" | "day" | "deadline") =>
    amplitude.track("homepage_terminy_teaser_clicked", { locale, target });
  const monthHref = (ref: MonthRef) => ({ pathname: "/terminy", query: { m: monthParam(ref) } });

  return (
    <div className="grid gap-x-10 gap-y-5 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_19rem] md:p-6">
      <div className="md:col-start-1 md:row-start-1">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
          {t("title")}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t("subtitle")}</p>
      </div>

      <div
        role="grid"
        aria-label={t("gridLabel", { month: monthHeading(tc, month.month, month.year) })}
        className="md:col-start-2 md:row-span-2 md:row-start-1"
      >
        <p className="mb-2 text-sm font-bold text-slate-900">
          {monthHeading(tc, month.month, month.year)}
        </p>
        <div role="row" className="grid grid-cols-7 text-center">
          {[1, 2, 3, 4, 5, 6, 7].map((weekday) => (
            <span
              key={weekday}
              role="columnheader"
              className="pb-1 text-[10px] font-semibold uppercase text-slate-400"
            >
              {tc(`weekdays.short.${weekday}`).slice(0, 2)}
            </span>
          ))}
        </div>
        {buildMonthWeeks(month).map((week) => (
          <div key={week[0]} role="row" className="grid grid-cols-7">
            {week.map((isoDay) => {
              const inMonth = monthOf(isoDay).month === month.month;
              if (!inMonth) {
                return <span key={isoDay} role="gridcell" aria-hidden="true" className="h-8" />;
              }
              const events = eventsByDay.get(isoDay) ?? [];
              const holiday = holidayOn(isoDay);
              const isToday = isoDay === today;
              const categories = [...new Set(events.map(({ event }) => categoryOf(event.type)))];
              const classes = cn(
                "relative flex h-8 items-center justify-center rounded-lg text-xs tabular-nums",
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
              return (
                <span key={isoDay} role="gridcell" className="block">
                  {events.length > 0 ? (
                    <Link
                      href={monthHref(month)}
                      aria-label={dayAriaLabel(tc, isoDay, events, today)}
                      onClick={() => track("day")}
                      className={cn(
                        classes,
                        "font-semibold transition-colors hover:bg-violet-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
                      )}
                    >
                      {content}
                    </Link>
                  ) : (
                    <span
                      title={holiday ? tc(`holidays.${holiday}`) : undefined}
                      className={classes}
                    >
                      {content}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      <div className="space-y-4 md:col-start-1 md:row-start-2">
        {upcoming.length > 0 && (
          <ul className="divide-y divide-slate-100">
            {upcoming.map(({ event, view }) => {
              const status = now ? getMilestoneStatus(event, now) : null;
              const days = status?.phase === "upcoming" ? status.days : 0;
              return (
                <li key={event.id}>
                  <Link
                    href={monthHref(monthOf(event.date))}
                    onClick={() => track("deadline")}
                    className="flex items-baseline justify-between gap-4 py-2 text-sm transition-colors hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold text-slate-900">{view.title}</span>
                      <span className="block text-xs text-slate-500">
                        {formatDate(tc, event.date)}
                      </span>
                    </span>
                    {status && (
                      <span className="shrink-0 text-xs font-semibold text-violet-700">
                        {tc("upcoming.inDays", { days })}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        <Link
          href="/terminy"
          onClick={() => track("cta")}
          className={cn("inline-block text-sm font-semibold", homeLinkClasses)}
        >
          {t("cta")} →
        </Link>
      </div>
    </div>
  );
}
