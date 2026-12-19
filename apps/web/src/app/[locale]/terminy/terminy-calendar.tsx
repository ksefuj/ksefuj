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
import { MonthAgenda } from "./month-agenda";
import { MonthGrid } from "./month-grid";
import { Popover } from "./popover";
import { ProfileControls } from "./profile-controls";
import type { DayContext, EventView, ViewMode } from "./types";
import { YearView } from "./year-view";

const STORAGE_KEY = "terminy:profile";
const HINT_KEY = "terminy:hint-dismissed";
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

function hintAlreadyDismissed(): boolean {
  try {
    return localStorage.getItem(HINT_KEY) !== null;
  } catch {
    return false;
  }
}

function rememberHintDismissed() {
  try {
    localStorage.setItem(HINT_KEY, "1");
  } catch {
    // localStorage unavailable
  }
}

function sameMonth(a: MonthRef, b: MonthRef): boolean {
  return a.year === b.year && a.month === b.month;
}

function PersonIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 text-slate-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="7" r="3" />
      <path d="M4 16.5c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5" />
    </svg>
  );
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
  const [hintVisible, setHintVisible] = useState(false);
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
    if (isMonthInRange(todayMonth)) {
      setMonth(todayMonth);
    }
    setHintVisible(!fromUrl && stored === null && !hintAlreadyDismissed());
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

  const dismissHint = useCallback(() => {
    setHintVisible(false);
    rememberHintDismissed();
  }, []);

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
      dismissHint();
    },
    [locale, dismissHint],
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

  const summary = [
    t(`summary.vat.${profile.vat}`),
    t(`summary.taxForm.${profile.taxForm}`),
    ...(countExtras(profile) > 0 ? [t("summary.reminders", { count: countExtras(profile) })] : []),
  ].join(" · ");

  const title =
    view === "month" ? monthHeading(t, month.month, month.year) : t("calendar.yearHeading");
  const showPanel = view === "month";

  return (
    <div className="space-y-6">
      <div className="space-y-3">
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
          <div className="flex min-w-0 flex-1 items-center gap-2 md:ml-auto md:flex-none">
            <div className="relative min-w-0 flex-1 md:flex-none">
              <Popover
                title={t("profile.title")}
                closeLabel={t("calendar.close")}
                onOpenChange={(open) => open && dismissHint()}
                triggerClassName="flex h-10 w-full min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-left text-sm font-medium text-slate-700 transition-colors hover:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300 md:max-w-[22rem]"
                trigger={
                  <>
                    <PersonIcon />
                    <span className="truncate">{summary}</span>
                  </>
                }
                panelClassName="md:w-[28rem]"
              >
                {() => (
                  <ProfileControls
                    t={t}
                    profile={profile}
                    onChange={applyProfile}
                    onReset={reset}
                  />
                )}
              </Popover>
              {hintVisible && (
                <div
                  role="note"
                  className="absolute left-0 top-full z-30 mt-2 flex w-72 md:left-auto md:right-0 max-w-[calc(100vw-2rem)] items-start gap-2 rounded-xl border border-violet-200 bg-violet-50 p-3 text-sm text-violet-900 shadow-sm"
                >
                  <p className="flex-1">{t("profile.hint")}</p>
                  <button
                    type="button"
                    onClick={dismissHint}
                    aria-label={t("profile.hintDismiss")}
                    className="-m-1 rounded-md p-1 text-violet-500 transition-colors hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-300"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 5l10 10M15 5L5 15" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
            <ExportMenu t={t} locale={locale} profile={profile} origin={origin} />
          </div>
        </div>
      </div>

      <div className={cn("grid gap-6", showPanel && "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]")}>
        <div className="min-w-0 space-y-3">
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

      {view === "month" && <MonthAgenda t={t} month={month} items={monthItems} now={now} />}
    </div>
  );
}
