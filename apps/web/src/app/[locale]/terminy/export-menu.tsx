"use client";

import { useEffect, useState } from "react";
import * as amplitude from "@amplitude/analytics-browser";
import { encodeProfile, type Profile } from "@/lib/tax-deadlines";
import type { Translate } from "@/lib/terminy-render";
import { Popover } from "./popover";

const itemClass =
  "flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-800 focus:outline-none focus:ring-2 focus:ring-violet-300";

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="14" height="12.5" rx="2.5" />
      <path d="M3 8.5h14M7 3v3M13 3v3" />
    </svg>
  );
}

/** "Dodaj do kalendarza": subscribe, Google, .ics download, copy link. */
export function ExportMenu({
  t,
  locale,
  profile,
  origin,
}: {
  t: Translate;
  locale: string;
  profile: Profile;
  origin: string;
}) {
  const [copied, setCopied] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const feedQuery = `${encodeProfile(profile, { includeDefaults: true })}&lang=${locale}`;
  const feedUrl = `${origin}/terminy.ics?${feedQuery}`;
  const webcalUrl = feedUrl.replace(/^https?:/, "webcal:");
  const googleUrl = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`;
  const downloadUrl = `/terminy.ics?${feedQuery}&download=1`;

  const track = (target: "subscribe" | "google" | "download" | "copy") =>
    amplitude.track("terminy_export_clicked", { locale, target });

  const handleCopy = async () => {
    track("copy");
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <Popover
      title={t("export.button")}
      closeLabel={t("calendar.close")}
      triggerClassName="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl md:w-auto bg-violet-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300"
      trigger={
        <>
          <CalendarIcon />
          {t("export.button")}
        </>
      }
      panelClassName="md:w-80"
    >
      {(close) => (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">{t("export.text")}</p>
          <div className="space-y-1">
            <a
              href={webcalUrl}
              onClick={() => {
                track("subscribe");
                close();
              }}
              className={itemClass}
            >
              {t("export.subscribe")}
            </a>
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                track("google");
                close();
              }}
              className={itemClass}
            >
              {t("export.google")}
            </a>
            <a
              href={downloadUrl}
              download="terminy-2027.ics"
              onClick={() => {
                track("download");
                close();
              }}
              className={itemClass}
            >
              {t("export.download")}
            </a>
            <button type="button" onClick={handleCopy} className={itemClass}>
              {t("export.copyLink")}
            </button>
            <p role="status" className="px-3 text-sm text-emerald-600">
              {copied ? t("export.linkCopied") : ""}
            </p>
          </div>
          <div className="border-t border-slate-100 pt-3 text-sm text-slate-600">
            <button
              type="button"
              aria-expanded={helpOpen}
              onClick={() => setHelpOpen((value) => !value)}
              className="font-medium text-violet-600 underline transition-colors hover:text-violet-700"
            >
              {t("export.helpTitle")}
            </button>
            {helpOpen && (
              <div className="mt-2 space-y-2 text-xs text-slate-500">
                <p>{t("export.helpSubscribe")}</p>
                <p>{t("export.helpDownload")}</p>
                <p>{t("export.helpGoogle")}</p>
                <p>
                  {t("export.helpPrivacy")} {t("export.profileChanged")}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </Popover>
  );
}
