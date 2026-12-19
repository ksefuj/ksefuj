"use client";

import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import * as amplitude from "@amplitude/analytics-browser";
import { Badge } from "@/components/badge";
import { cn } from "@/lib/utils";
import { getMilestoneStatus, warsawDay } from "@/lib/ksef-calendar";
import {
  type AdvanceMode,
  buildEvents,
  countExtras,
  DEFAULT_PROFILE,
  encodeProfile,
  parseProfile,
  type Profile,
  type ProfileExtras,
  type TaxForm,
  type VatMode,
} from "@/lib/tax-deadlines";
import {
  formatDate,
  formatDateShort,
  monthHeading,
  renderEvent,
  type Translate,
} from "@/lib/terminy-render";

const STORAGE_KEY = "terminy:profile";
const PROFILE_PARAMS = ["vat", "adv", "form", "x"] as const;
const LAST_DAY_OF_YEAR = "2027-12-31";
const DEFAULT_ORIGIN = "https://ksefuj.to";
const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const EXTRAS_ORDER: readonly (keyof ProfileExtras)[] = [
  "vatUe",
  "vat9m",
  "contributionHoliday",
  "malyZusPlus",
  "taxFormChange",
  "ikze",
  "ksefTokens",
];

const primaryButton =
  "inline-flex items-center justify-center rounded-xl bg-violet-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300";
const secondaryButton =
  "inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300";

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

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

function Segmented<T extends string>({
  id,
  title,
  options,
  value,
  onChange,
  children,
}: {
  id: string;
  title: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <p id={id} className="text-sm font-medium text-slate-700">
        {title}
      </p>
      <div role="radiogroup" aria-labelledby={id} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                "rounded-2xl border px-4 py-2 text-left text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-300",
                selected
                  ? "border-violet-500 bg-violet-50 text-violet-800"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300",
              )}
            >
              <span className="block font-medium">{option.label}</span>
              {option.hint && <span className="block text-xs text-slate-500">{option.hint}</span>}
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
}

export function TerminyCalendar({ postHref }: { postHref: string }) {
  const locale = useLocale();
  const tRaw = useTranslations("content.terminy");
  const t = tRaw as unknown as Translate;

  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [now, setNow] = useState<Date | null>(null);
  const [origin, setOrigin] = useState(DEFAULT_ORIGIN);
  const [showPast, setShowPast] = useState(false);
  const [copied, setCopied] = useState(false);

  // The URL wins over localStorage. Read after mount so the static HTML matches the first render.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = PROFILE_PARAMS.some((name) => params.has(name));
    setProfile(fromUrl ? parseProfile(params) : (readStoredProfile() ?? DEFAULT_PROFILE));
    setNow(new Date());
    setOrigin(window.location.origin);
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

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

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
    },
    [locale],
  );

  const reset = useCallback(() => {
    applyProfile(DEFAULT_PROFILE);
    writeStoredProfile(null);
  }, [applyProfile]);

  const today = now ? warsawDay(now) : null;

  const views = useMemo(
    () =>
      buildEvents(profile).map((event) => ({
        event,
        view: renderEvent(t, event, { url: "" }),
      })),
    [profile, t],
  );

  const upcoming = useMemo(
    () =>
      today
        ? views
            .filter(({ event }) => event.date >= today && event.date <= LAST_DAY_OF_YEAR)
            .slice(0, 3)
        : [],
    [views, today],
  );

  const feedQuery = `${encodeProfile(profile, { includeDefaults: true })}&lang=${locale}`;
  const feedUrl = `${origin}/terminy.ics?${feedQuery}`;
  const webcalUrl = feedUrl.replace(/^https?:/, "webcal:");
  const googleUrl = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`;
  const downloadUrl = `/terminy.ics?${feedQuery}&download=1`;

  const trackExport = (target: "subscribe" | "google" | "download" | "copy") =>
    amplitude.track("terminy_export_clicked", { locale, target });

  const handleCopy = async () => {
    trackExport("copy");
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
    } catch {
      // Clipboard API unavailable
    }
  };

  const hasPast = today !== null && views.some(({ event }) => event.date < today);

  const eventsByMonth = MONTHS.map((month) => ({
    month,
    items: views.filter(
      ({ event }) =>
        event.date.startsWith("2027-") &&
        Number(event.date.slice(5, 7)) === month &&
        (showPast || today === null || event.date >= today),
    ),
    total: views.filter(
      ({ event }) => event.date.startsWith("2027-") && Number(event.date.slice(5, 7)) === month,
    ).length,
  }));

  const renderItem = ({ event, view }: (typeof views)[number]) => {
    const status = today ? getMilestoneStatus(event, now ?? new Date()) : null;
    const isPast = status?.phase === "past";
    const isToday = status?.phase === "today";
    const isTomorrow = status?.phase === "upcoming" && status.days === 1;
    return (
      <li
        key={event.id}
        className={cn("grid gap-x-4 gap-y-1 sm:grid-cols-[7rem_1fr]", isPast && "opacity-60")}
      >
        <p className="text-sm font-semibold text-slate-700 sm:pt-0.5">
          {formatDateShort(t, event.date)}
        </p>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold leading-snug text-slate-900">{view.title}</p>
            {isToday && <Badge variant="info">{t("list.today")}</Badge>}
            {isTomorrow && <Badge variant="info">{t("list.tomorrow")}</Badge>}
            {isPast && <Badge>{t("list.passed")}</Badge>}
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
  };

  const nextYearItems = views.filter(({ event }) => event.date.startsWith("2028-"));

  const setVat = (vat: VatMode) => applyProfile({ ...profile, vat });
  const setAdvances = (advances: AdvanceMode) => applyProfile({ ...profile, advances });
  const setTaxForm = (taxForm: TaxForm) => applyProfile({ ...profile, taxForm });
  const toggleExtra = (key: keyof ProfileExtras) =>
    applyProfile({ ...profile, extras: { ...profile.extras, [key]: !profile.extras[key] } });

  const visibleExtras = EXTRAS_ORDER.filter((key) => key !== "vat9m" || profile.vat === "exempt");

  return (
    <div className="space-y-10">
      <section aria-labelledby="terminy-profile" className="space-y-6">
        <h2 id="terminy-profile" className="text-xl font-bold text-slate-900">
          {t("profile.title")}
        </h2>
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <Segmented
            id="terminy-vat"
            title={t("profile.vat.title")}
            value={profile.vat}
            onChange={setVat}
            options={[
              { value: "monthly", label: t("profile.vat.monthly") },
              { value: "quarterly", label: t("profile.vat.quarterly") },
              { value: "exempt", label: t("profile.vat.exempt") },
            ]}
          >
            {profile.vat === "exempt" && (
              <p className="text-xs text-slate-500">{t("profile.vat.exemptHint")}</p>
            )}
          </Segmented>

          <Segmented
            id="terminy-advances"
            title={t("profile.advances.title")}
            value={profile.advances}
            onChange={setAdvances}
            options={[
              { value: "monthly", label: t("profile.advances.monthly") },
              { value: "quarterly", label: t("profile.advances.quarterly") },
            ]}
          >
            <p className="text-xs text-slate-500">{t("profile.advances.hint")}</p>
          </Segmented>

          <Segmented
            id="terminy-form"
            title={t("profile.taxForm.title")}
            value={profile.taxForm}
            onChange={setTaxForm}
            options={[
              {
                value: "scale",
                label: t("profile.taxForm.scale"),
                hint: t("profile.taxForm.scaleHint"),
              },
              {
                value: "linear",
                label: t("profile.taxForm.linear"),
                hint: t("profile.taxForm.linearHint"),
              },
              {
                value: "lumpSum",
                label: t("profile.taxForm.lumpSum"),
                hint: t("profile.taxForm.lumpSumHint"),
              },
            ]}
          />

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-slate-700">
              {t("profile.extras.title")}
              <span className="ml-2 font-normal text-slate-500">{t("profile.extras.hint")}</span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {visibleExtras.map((key) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm hover:border-violet-300"
                >
                  <input
                    type="checkbox"
                    checked={profile.extras[key]}
                    onChange={() => toggleExtra(key)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-violet-600"
                  />
                  <span>
                    <span className="block font-medium text-slate-800">
                      {t(`profile.extras.${key}`)}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {t(`profile.extras.${key}Hint`)}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={reset}
            className="text-sm text-violet-600 underline transition-colors hover:text-violet-700"
          >
            {t("profile.reset")}
          </button>
        </div>
      </section>

      <section aria-labelledby="terminy-upcoming" className="space-y-4">
        <h2 id="terminy-upcoming" className="text-xl font-bold text-slate-900">
          {t("upcoming.title")}
        </h2>
        {now &&
          (upcoming.length === 0 ? (
            <p className="text-slate-600">{t("upcoming.empty")}</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-3">
              {upcoming.map(({ event, view }) => {
                const status = getMilestoneStatus(event, now);
                const days = status.phase === "upcoming" ? status.days : 0;
                return (
                  <li
                    key={event.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1"
                  >
                    <p className="text-sm font-semibold text-violet-700">
                      {t("upcoming.inDays", { days })}
                    </p>
                    <p className="font-bold leading-snug text-slate-900">{view.title}</p>
                    <p className="text-sm text-slate-500">{formatDate(t, event.date)}</p>
                  </li>
                );
              })}
            </ul>
          ))}
      </section>

      <section
        aria-labelledby="terminy-export"
        className="space-y-4 rounded-2xl border border-violet-200 bg-violet-50/40 p-6"
      >
        <div className="space-y-1">
          <h2 id="terminy-export" className="text-xl font-bold text-slate-900">
            {t("export.title")}
          </h2>
          <p className="text-slate-600">{t("export.text")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={webcalUrl} onClick={() => trackExport("subscribe")} className={primaryButton}>
            {t("export.subscribe")}
          </a>
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackExport("google")}
            className={secondaryButton}
          >
            {t("export.google")}
          </a>
          <a
            href={downloadUrl}
            download="terminy-2027.ics"
            onClick={() => trackExport("download")}
            className={secondaryButton}
          >
            {t("export.download")}
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            onClick={handleCopy}
            className="text-violet-600 underline transition-colors hover:text-violet-700"
          >
            {t("export.copyLink")}
          </button>
          <span role="status" className="text-emerald-600">
            {copied ? t("export.linkCopied") : ""}
          </span>
        </div>
        <details className="text-sm text-slate-600">
          <summary className="cursor-pointer font-medium text-slate-700">
            {t("export.helpTitle")}
          </summary>
          <div className="mt-2 space-y-2">
            <p>{t("export.helpSubscribe")}</p>
            <p>{t("export.helpDownload")}</p>
            <p>{t("export.helpGoogle")}</p>
          </div>
        </details>
        <p className="text-xs text-slate-500">
          {t("export.helpPrivacy")} {t("export.profileChanged")}
        </p>
      </section>

      <section aria-labelledby="terminy-list" className="space-y-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="terminy-list" className="text-xl font-bold text-slate-900">
            {t("list.title")}
          </h2>
          {hasPast && (
            <button
              type="button"
              onClick={() => setShowPast((value) => !value)}
              className="text-sm text-violet-600 underline transition-colors hover:text-violet-700"
            >
              {showPast ? t("list.hidePast") : t("list.showPast")}
            </button>
          )}
        </div>

        {eventsByMonth.map(({ month, items, total }) => {
          if (total > 0 && items.length === 0) {
            return null; // Only past deadlines, hidden for now.
          }
          return (
            <div key={month} className="space-y-3">
              <div className="flex items-baseline gap-3 border-b border-slate-200 pb-2">
                <h3 className="text-lg font-bold text-slate-900">{monthHeading(t, month, 2027)}</h3>
                {items.length > 0 && (
                  <span className="text-sm text-slate-500">
                    {t("list.monthCount", { count: items.length })}
                  </span>
                )}
              </div>
              {items.length === 0 ? (
                <p className="text-slate-500">
                  {t("list.emptyMonth", { monthLoc: t(`months.locative.${month}`) })}
                </p>
              ) : (
                <ul className="space-y-4">{items.map(renderItem)}</ul>
              )}
            </div>
          );
        })}

        <div className="space-y-2">
          <h3 className="border-b border-slate-200 pb-2 text-lg font-bold text-slate-900">
            {monthHeading(t, 1, 2028)}
          </h3>
          <p className="text-sm text-slate-600">{t("list.nextYearNote")}</p>
          {nextYearItems.length > 0 && (
            <ul className="space-y-4">{nextYearItems.map(renderItem)}</ul>
          )}
        </div>

        <p className="text-sm">
          <Link
            href={postHref}
            className="text-violet-600 underline transition-colors hover:text-violet-700"
          >
            {t("footer.readPost")}
          </Link>
        </p>
      </section>
    </div>
  );
}
