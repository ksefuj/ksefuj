"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import * as amplitude from "@amplitude/analytics-browser";
import { getDeadlineStatus } from "@/lib/warsaw-day";
import { homeLinkClasses } from "./home-section";

export interface NextDeadlineItem {
  id: string;
  /** `YYYY-MM-DD` */
  date: string;
  type: string;
  title: string;
  /** "poniedziałek, 22 lutego", rendered on the server. */
  dateLabel: string;
}

/**
 * Strip with the nearest deadline of the business calendar (default profile). Seeded with the
 * server's render time so hydration matches, then re-picked with the visitor's clock. Renders
 * nothing once every deadline has passed.
 */
export function NextDeadline({
  items,
  renderedAt,
}: {
  items: NextDeadlineItem[];
  renderedAt: string;
}) {
  const t = useTranslations("landing.nextDeadline");
  const locale = useLocale();
  const [now, setNow] = useState(() => new Date(renderedAt));

  useEffect(() => {
    setNow(new Date());
  }, []);

  const item = items.find((candidate) => getDeadlineStatus(candidate, now).phase !== "past");
  if (!item) {
    return null;
  }
  const status = getDeadlineStatus(item, now);
  const days = status.phase === "upcoming" ? status.days : 0;

  return (
    <aside aria-labelledby="next-deadline-label" className="pb-10 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-x-8 gap-y-2 rounded-xl border border-violet-200 bg-violet-50/60 p-5 md:grid-cols-[auto_1fr_auto] md:items-center md:p-6">
          <div>
            <p
              id="next-deadline-label"
              className="text-xs font-semibold uppercase tracking-widest text-violet-700"
            >
              {t("label")}
            </p>
            <p className="mt-1 text-sm font-semibold text-violet-800">{t("inDays", { days })}</p>
          </div>
          <div className="md:border-l md:border-violet-200 md:pl-8">
            <p className="font-display text-lg font-bold tracking-tight text-slate-900 md:text-xl">
              {item.title}
            </p>
            <p className="mt-0.5 text-sm text-slate-600">
              <time dateTime={item.date}>{item.dateLabel}</time>
            </p>
          </div>
          <Link
            href={{ pathname: "/terminy", query: { m: item.date.slice(0, 7) } }}
            onClick={() =>
              amplitude.track("homepage_next_deadline_clicked", { locale, eventType: item.type })
            }
            className={`text-sm font-semibold ${homeLinkClasses}`}
          >
            {t("link")} →
          </Link>
        </div>
      </div>
    </aside>
  );
}
