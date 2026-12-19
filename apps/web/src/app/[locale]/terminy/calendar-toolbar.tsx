"use client";

import { cn } from "@/lib/utils";
import type { Translate } from "@/lib/terminy-render";
import type { ViewMode } from "./types";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"} />
    </svg>
  );
}

const iconButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-600";

/** Month navigation, "Dziś" and the Miesiąc | Rok switch. */
export function CalendarToolbar({
  t,
  title,
  view,
  canPrev,
  canNext,
  canToday,
  onPrev,
  onNext,
  onToday,
  onViewChange,
}: {
  t: Translate;
  title: string;
  view: ViewMode;
  canPrev: boolean;
  canNext: boolean;
  canToday: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: ViewMode) => void;
}) {
  const views: ViewMode[] = ["month", "year"];
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2">
      <div className="flex min-w-0 basis-full items-center gap-1.5 md:basis-auto">
        {view === "month" && (
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            aria-label={t("calendar.prevMonth")}
            className={iconButton}
          >
            <Chevron direction="left" />
          </button>
        )}
        <h2
          aria-live="polite"
          className="min-w-0 flex-1 text-center text-lg font-bold tracking-tight text-slate-900 md:min-w-[11rem] md:flex-none"
        >
          {title}
        </h2>
        {view === "month" && (
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            aria-label={t("calendar.nextMonth")}
            className={iconButton}
          >
            <Chevron direction="right" />
          </button>
        )}
      </div>
      {view === "month" && (
        <button
          type="button"
          onClick={onToday}
          disabled={!canToday}
          className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:text-slate-700"
        >
          {t("calendar.today")}
        </button>
      )}
      <div
        role="radiogroup"
        aria-label={t("calendar.viewLabel")}
        className="inline-flex rounded-lg bg-slate-100 p-0.5"
      >
        {views.map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={view === value}
            onClick={() => onViewChange(value)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-violet-300",
              view === value
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700",
            )}
          >
            {t(value === "month" ? "calendar.viewMonth" : "calendar.viewYear")}
          </button>
        ))}
      </div>
    </div>
  );
}
