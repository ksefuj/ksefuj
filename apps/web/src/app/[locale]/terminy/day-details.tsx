"use client";

import Link from "next/link";
import { Badge } from "@/components/badge";
import { cn } from "@/lib/utils";
import { getMilestoneStatus } from "@/lib/ksef-calendar";
import { holidayOn } from "@/lib/polish-holidays";
import { formatDate, type Translate } from "@/lib/terminy-render";
import { CATEGORY_STYLES, categoryOf } from "./categories";
import type { EventView } from "./types";

/** Today / tomorrow / passed / uncertain / noShift badges of one event. */
export function EventBadges({ t, item, now }: { t: Translate; item: EventView; now: Date | null }) {
  const { event } = item;
  const status = now ? getMilestoneStatus(event, now) : null;
  return (
    <>
      {status?.phase === "today" && <Badge variant="info">{t("list.today")}</Badge>}
      {status?.phase === "upcoming" && status.days === 1 && (
        <Badge variant="info">{t("list.tomorrow")}</Badge>
      )}
      {status?.phase === "past" && <Badge>{t("list.passed")}</Badge>}
      {event.badges.includes("uncertain") && (
        <span title={t("list.uncertainHint")}>
          <Badge variant="warning">{t("list.uncertain")}</Badge>
        </span>
      )}
      {event.badges.includes("noShift") && (
        <span title={t("list.noShiftHint")}>
          <Badge>{t("list.noShift")}</Badge>
        </span>
      )}
    </>
  );
}

function EventCard({ t, item, now }: { t: Translate; item: EventView; now: Date | null }) {
  const { event, view } = item;
  return (
    <li className="relative space-y-1.5 pl-4">
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0.5 left-0 top-0.5 w-1 rounded-full",
          CATEGORY_STYLES[categoryOf(event.type)].bar,
        )}
      />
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
    </li>
  );
}

const panelClass = "space-y-4 rounded-2xl border border-slate-200 bg-white p-5";

/** Selected day: every deadline in full, or "Najbliższe terminy" when nothing is selected. */
export function DayDetails({
  t,
  now,
  selectedDay,
  events,
  upcoming,
  postHref,
  onClear,
  onPickDay,
}: {
  t: Translate;
  now: Date | null;
  selectedDay: string | null;
  events: readonly EventView[];
  upcoming: readonly EventView[];
  postHref: string;
  onClear: () => void;
  onPickDay: (isoDay: string) => void;
}) {
  if (selectedDay) {
    const holiday = holidayOn(selectedDay);
    return (
      <section aria-labelledby="terminy-details" className={panelClass}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="terminy-details" className="text-lg font-bold leading-snug text-slate-900">
              {formatDate(t, selectedDay)}
            </h2>
            {holiday && (
              <p className="mt-0.5 text-sm font-medium text-rose-600">{t(`holidays.${holiday}`)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 rounded-lg px-2 py-1 text-sm text-violet-600 transition-colors hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-300"
          >
            {t("details.back")}
          </button>
        </div>
        {events.length === 0 ? (
          <p className="text-sm text-slate-500">{t("details.empty")}</p>
        ) : (
          <ul className="space-y-5">
            {events.map((item) => (
              <EventCard key={item.event.id} t={t} item={item} now={now} />
            ))}
          </ul>
        )}
        <p className="border-t border-slate-100 pt-3 text-sm">
          <Link
            href={postHref}
            className="text-violet-600 underline transition-colors hover:text-violet-700"
          >
            {t("footer.readPost")}
          </Link>
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="terminy-upcoming" className={panelClass}>
      <h2 id="terminy-upcoming" className="text-lg font-bold text-slate-900">
        {t("upcoming.title")}
      </h2>
      {now !== null && upcoming.length === 0 && (
        <p className="text-sm text-slate-500">{t("upcoming.empty")}</p>
      )}
      {now !== null && upcoming.length > 0 && (
        <ul className="space-y-2">
          {upcoming.map((item) => {
            const { event, view } = item;
            const status = getMilestoneStatus(event, now);
            const days = status.phase === "upcoming" ? status.days : 0;
            return (
              <li key={event.id}>
                <button
                  type="button"
                  onClick={() => onPickDay(event.date)}
                  className="block w-full rounded-xl border border-slate-200 p-3 text-left transition-colors hover:border-violet-300 hover:bg-violet-50/40 focus:outline-none focus:ring-2 focus:ring-violet-300"
                >
                  <span className="block text-xs font-semibold text-violet-700">
                    {t("upcoming.inDays", { days })}
                  </span>
                  <span className="mt-0.5 block font-bold leading-snug text-slate-900">
                    {view.title}
                  </span>
                  <span className="block text-sm text-slate-500">{formatDate(t, event.date)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-xs text-slate-500">{t("details.hint")}</p>
    </section>
  );
}
