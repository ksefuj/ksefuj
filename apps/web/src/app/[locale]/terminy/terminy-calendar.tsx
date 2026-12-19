"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import * as amplitude from "@amplitude/analytics-browser";
import { cn } from "@/lib/utils";
import { warsawDay } from "@/lib/ksef-calendar";
import {
  FIRST_MONTH,
  isMonthInRange,
  monthOf,
  type MonthRef,
  shiftMonth,
} from "@/lib/calendar-grid";
import {
  buildEvents,
  countExtras,
  DEFAULT_PROFILE,
  encodeProfile,
  parseProfile,
  type Profile,
} from "@/lib/tax-deadlines";
import { monthHeading, renderEvent, type Translate } from "@/lib/terminy-render";
import { CalendarToolbar } from "./calendar-toolbar";
import { CATEGORY_ORDER, CATEGORY_STYLES } from "./categories";
import { DayDetails } from "./day-details";
import { ExportMenu } from "./export-menu";
import { FilterBar } from "./filter-bar";
import { MonthAgenda } from "./month-agenda";
import { MonthGrid } from "./month-grid";
import type { DayContext, EventView, ViewMode } from "./types";
import { YearView } from "./year-view";

const STORAGE_KEY = "terminy:profile";
const PROFILE_PARAMS = ["vat", "adv", "form", "x"] as const;
const DEFAULT_ORIGIN = "https://ksefuj.to";

function readStoredProfile(): Profile | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? null : parseProfile(new URLSearchParams(saved));
  } catch {
    return null;
  }
}

function writeStoredProfile(profile: Profile | null) {
  try {
    if (profile) {
      localStorage.setItem(STORAGE_KEY, encodeProfile(profile));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // localStorage unavailable
  }
}

function sameMonth(a: MonthRef, b: MonthRef): boolean {
  return a.year === b.year && a.month === b.month;
}

export function TerminyCalendar({ postHref }: { postHref: string }) {
  const locale = useLocale();
  const tRaw = useTranslations("content.terminy");
  const t = tRaw as unknown as Translate;

  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [now, setNow] = useState<Date | null>(null);
  const [origin, setOrigin] = useState(DEFAULT_ORIGIN);
  const [view, setView] = useState<ViewMode>("month");
  const [month, setMonth] = useState<MonthRef>(FIRST_MONTH);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [flashing, setFlashing] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);

  // The URL wins over localStorage. Read after mount so the static HTML matches the first render.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = PROFILE_PARAMS.some((name) => params.has(name));
    const stored = fromUrl ? null : readStoredProfile();
    setProfile(fromUrl ? parseProfile(params) : (stored ?? DEFAULT_PROFILE));
    const current = new Date();
    setNow(current);
    setOrigin(window.location.origin);
    const todayMonth = monthOf(warsawDay(current));
    // `?m=2027-03` (from the homepage teaser) opens that month; otherwise today's month.
    const requested = /^(\d{4})-(\d{2})$/.exec(params.get("m") ?? "");
    const requestedMonth = requested
      ? { year: Number(requested[1]), month: Number(requested[2]) }
      : null;
    if (requestedMonth && requestedMonth.month >= 1 && isMonthInRange(requestedMonth)) {
      setMonth(requestedMonth);
    } else if (isMonthInRange(todayMonth)) {
      setMonth(todayMonth);
    }
  }, []);

  // Keep "today" fresh for tabs left open: on returning to the tab and at the next Warsaw midnight.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      const current = new Date();
      const day = warsawDay(current);
      // Binary-search the first instant of the next Warsaw day (DST-safe, at most 25h away).
      let low = current.getTime();
      let high = low + 26 * 3_600_000;
      while (high - low > 1_000) {
        const mid = Math.floor((low + high) / 2);
        if (warsawDay(new Date(mid)) === day) {
          low = mid;
        } else {
          high = mid;
        }
      }
      const delay = high - current.getTime() + 500;
      timer = setTimeout(() => {
        setNow(new Date());
        schedule();
      }, delay);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        setNow(new Date());
      }
    };
    schedule();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  // Briefly tint the grid after a filter change so the effect is visible.
  useEffect(() => {
    if (!flashing) {
      return;
    }
    const timer = setTimeout(() => setFlashing(false), 600);
    return () => clearTimeout(timer);
  }, [flashing]);

  const applyProfile = useCallback(
    (next: Profile) => {
      setProfile(next);
      writeStoredProfile(next);
      const query = encodeProfile(next);
      const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      window.history.replaceState(window.history.state, "", url);
      amplitude.track("terminy_profile_changed", {
        locale,
        vat: next.vat,
        advances: next.advances,
        taxForm: next.taxForm,
        extrasCount: countExtras(next),
      });
      setFlashing(true);
    },
    [locale],
  );

  const reset = useCallback(() => {
    applyProfile(DEFAULT_PROFILE);
    writeStoredProfile(null);
  }, [applyProfile]);

  const today = now ? warsawDay(now) : null;

  const views = useMemo<EventView[]>(
    () =>
      buildEvents(profile).map((event) => ({
        event,
        view: renderEvent(t, event, { url: "" }),
      })),
    [profile, t],
  );

  const eventsByDay = useMemo(() => {
    const map = new Map<string, EventView[]>();
    for (const item of views) {
      const list = map.get(item.event.date);
      if (list) {
        list.push(item);
      } else {
        map.set(item.event.date, [item]);
      }
    }
    return map;
  }, [views]);

  const upcoming = useMemo(
    () => (today ? views.filter(({ event }) => event.date >= today).slice(0, 3) : []),
    [views, today],
  );

  const ctx: DayContext = { t, today, eventsByDay };

  const monthItems = views.filter(({ event }) => {
    const ref = monthOf(event.date);
    return sameMonth(ref, month);
  });

  const todayMonth = today ? monthOf(today) : null;
  const canToday =
    todayMonth !== null && isMonthInRange(todayMonth) && !sameMonth(todayMonth, month);

  const goToMonth = useCallback((next: MonthRef) => {
    if (isMonthInRange(next)) {
      setMonth(next);
    }
  }, []);

  const selectDay = useCallback(
    (isoDay: string) => {
      setSelectedDay(isoDay);
      const ref = monthOf(isoDay);
      if (isMonthInRange(ref)) {
        setMonth(ref);
      }
      amplitude.track("terminy_day_selected", {
        locale,
        month: `${ref.year}-${String(ref.month).padStart(2, "0")}`,
      });
      if (window.matchMedia("(max-width: 1023px)").matches) {
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        requestAnimationFrame(() =>
          detailsRef.current?.scrollIntoView({
            block: "nearest",
            behavior: smooth ? "smooth" : "auto",
          }),
        );
      }
    },
    [locale],
  );

  const changeView = (next: ViewMode) => {
    if (next !== view) {
      setView(next);
      amplitude.track("terminy_view_changed", { locale, view: next });
    }
  };

  const pickDayFromYear = (isoDay: string) => {
    setView("month");
    amplitude.track("terminy_view_changed", { locale, view: "month" });
    selectDay(isoDay);
  };

  const pickMonthFromYear = (next: MonthRef) => {
    setView("month");
    amplitude.track("terminy_view_changed", { locale, view: "month" });
    setSelectedDay(null);
    goToMonth(next);
  };

  const title =
    view === "month" ? monthHeading(t, month.month, month.year) : t("calendar.yearHeading");
  const showPanel = view === "month";

  return (
    <div data-popover-boundary className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 md:flex-nowrap">
          <CalendarToolbar
            t={t}
            title={title}
            view={view}
            canPrev={isMonthInRange(shiftMonth(month, -1))}
            canNext={isMonthInRange(shiftMonth(month, 1))}
            canToday={canToday}
            onPrev={() => goToMonth(shiftMonth(month, -1))}
            onNext={() => goToMonth(shiftMonth(month, 1))}
            onToday={() => todayMonth && goToMonth(todayMonth)}
            onViewChange={changeView}
          />
          <div className="w-full md:ml-auto md:w-auto">
            <ExportMenu t={t} locale={locale} profile={profile} origin={origin} />
          </div>
        </div>
        <FilterBar t={t} profile={profile} onChange={applyProfile} onReset={reset} />
      </div>

      <div className={cn("grid gap-6", showPanel && "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]")}>
        <div className="min-w-0 space-y-3">
          <div
            className={cn(
              "rounded-2xl transition-[background-color,box-shadow] duration-500",
              flashing && "bg-violet-50 ring-4 ring-violet-100",
            )}
          >
            {view === "month" ? (
              <MonthGrid
                month={month}
                ctx={ctx}
                selectedDay={selectedDay}
                onSelect={selectDay}
                onMonthChange={goToMonth}
              />
            ) : (
              <YearView ctx={ctx} onPickDay={pickDayFromYear} onPickMonth={pickMonthFromYear} />
            )}
          </div>
          <ul
            aria-label={t("calendar.legendLabel")}
            className="flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-slate-500"
          >
            {CATEGORY_ORDER.map((category) => (
              <li key={category} className="flex items-center gap-1.5">
                <span className={cn("h-2 w-2 rounded-full", CATEGORY_STYLES[category].dot)} />
                {t(`categories.${category}`)}
              </li>
            ))}
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white ring-2 ring-amber-400" />
              {t("list.uncertain")}
            </li>
          </ul>
        </div>
        {showPanel && (
          <div ref={detailsRef} className="lg:sticky lg:top-24 lg:self-start">
            <div aria-live="polite">
              <DayDetails
                t={t}
                now={now}
                selectedDay={selectedDay}
                events={selectedDay ? (eventsByDay.get(selectedDay) ?? []) : []}
                upcoming={upcoming}
                postHref={postHref}
                onClear={() => setSelectedDay(null)}
                onPickDay={selectDay}
              />
            </div>
          </div>
        )}
      </div>

      {view === "month" && (
        <MonthAgenda
          t={t}
          month={month}
          items={monthItems}
          now={now}
          selectedDay={selectedDay}
          onSelect={selectDay}
        />
      )}
    </div>
  );
}
