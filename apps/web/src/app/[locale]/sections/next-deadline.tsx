"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TrackedLink } from "@/components/tracked-link";
import { getNextMilestone, type MilestoneId } from "@/lib/ksef-calendar";
import { CalendarStatus } from "./calendar-status";
import { homeLinkClasses } from "./home-section";

interface NextDeadlineProps {
  /** Article explaining each milestone, resolved for the current locale on the server. */
  articles: Partial<Record<MilestoneId, { href: string; title: string }>>;
  /** ISO time the page was rendered at. Used for the first paint so hydration matches. */
  renderedAt: string;
}

/**
 * Banner with the nearest calendar milestone. Which milestone is "next" depends on the visitor's
 * clock, so it is picked client-side (seeded with `renderedAt`); renders nothing once every
 * milestone has passed.
 */
export function NextDeadline({ articles, renderedAt }: NextDeadlineProps) {
  const t = useTranslations("landing.calendar");
  const locale = useLocale();
  const [now, setNow] = useState(() => new Date(renderedAt));

  useEffect(() => {
    setNow(new Date());
  }, []);

  const milestone = getNextMilestone(now);
  if (!milestone) {
    return null;
  }

  const article = articles[milestone.id];
  const date = new Date(`${milestone.date}T12:00:00Z`).toLocaleDateString(locale, {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <aside aria-labelledby="next-deadline-label" className="pb-10 md:pb-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-x-8 gap-y-3 rounded-xl border border-violet-200 bg-violet-50/60 p-5 md:grid-cols-[auto_1fr] md:items-center md:p-6">
          <div>
            <p
              id="next-deadline-label"
              className="text-xs font-semibold uppercase tracking-widest text-violet-700"
            >
              {t("nextLabel")}
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <time
                dateTime={milestone.date}
                className="font-display text-2xl font-bold tabular-nums tracking-tight text-slate-900 md:text-3xl"
              >
                {date}
              </time>
              <span className="text-sm font-semibold">
                <CalendarStatus milestone={milestone} renderedAt={renderedAt} />
              </span>
              {milestone.uncertain && (
                <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-px text-xs font-medium text-amber-700">
                  {t("uncertainBadge")}
                </span>
              )}
            </p>
          </div>
          <div className="md:border-l md:border-violet-200 md:pl-8">
            <p className="font-semibold text-slate-900">{t(`items.${milestone.id}.title`)}</p>
            <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {milestone.id === "reliefsEnd" && (
                <TrackedLink
                  prefetch={false}
                  href={`${locale === "pl" ? "" : `/${locale}`}/czy-musze-ksef`}
                  className={homeLinkClasses}
                  event="homepage_next_deadline_check_clicked"
                  eventProps={{ locale, milestone: milestone.id }}
                >
                  {t("checkLink")}
                </TrackedLink>
              )}
              {article && (
                <TrackedLink
                  prefetch={false}
                  href={article.href}
                  className={homeLinkClasses}
                  event="homepage_next_deadline_clicked"
                  eventProps={{ locale, milestone: milestone.id }}
                >
                  {article.title}
                </TrackedLink>
              )}
              <a href="#calendar" className={homeLinkClasses}>
                {t("title")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
