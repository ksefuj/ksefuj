import { getTranslations } from "next-intl/server";
import type { Frontmatter } from "@/lib/content";
import { toIsoDay } from "@/lib/content-dates";

/**
 * Quiet status line under an article's meta row: the legal state the text reflects and what
 * changed last ("As of 3 December 2026. <change>"). Renders nothing without `status` frontmatter.
 */
export async function ArticleStatus({
  status,
  locale,
}: {
  status: Frontmatter["status"];
  locale: string;
}) {
  const isoDay = status ? toIsoDay(status.date) : undefined;
  if (!status || !isoDay) {
    return null;
  }
  const t = await getTranslations({ locale, namespace: "content.layout" });
  const dateFormatted = new Date(isoDay).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    // `isoDay` parses as UTC midnight; format in UTC so the day never shifts with the host zone.
    timeZone: "UTC",
  });

  return (
    <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
      <time dateTime={isoDay} className="font-semibold text-slate-800">
        {t("statusAsOf", { date: dateFormatted })}
      </time>
      <span aria-hidden>{" · "}</span>
      <span>{status.change}</span>
    </p>
  );
}
