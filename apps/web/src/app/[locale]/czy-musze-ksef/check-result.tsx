"use client";

import { Badge } from "@/components/badge";
import {
  type BuyerRule,
  type CheckResult,
  KSEF_CHECK_LAW_AS_OF,
  NOTE_ARTICLES,
  VAT_ACT_URL,
  type Verdict,
} from "@/lib/ksef-check";
import { cn } from "@/lib/utils";
import { ArticleLink, type CheckArticle } from "./article-link";
import { useCheckT } from "./use-check-t";

const TONES = {
  violet: { card: "border-violet-200 bg-violet-50/60", eyebrow: "text-violet-700" },
  amber: { card: "border-amber-200 bg-amber-50/60", eyebrow: "text-amber-700" },
  emerald: { card: "border-emerald-200 bg-emerald-50/60", eyebrow: "text-emerald-700" },
} as const;

function toneFor(verdict: Verdict): (typeof TONES)[keyof typeof TONES] {
  if (verdict === "yes") {
    return TONES.violet;
  }
  return verdict === "onRequest" || verdict === "unsure" ? TONES.amber : TONES.emerald;
}

const RULE_BADGES: Record<BuyerRule, "info" | "warning" | "success"> = {
  always: "info",
  alwaysDespiteExemption: "info",
  partlyOnRequest: "info",
  onRequest: "warning",
  voluntary: "success",
};

interface CheckResultCardProps {
  locale: string;
  result: CheckResult | null;
  articles: Record<string, CheckArticle>;
  linkCopied: boolean;
  onCopyLink: () => void;
  onReset: () => void;
}

/**
 * The result card. The wrapper and the live region stay in the DOM while there is no result so that
 * screen readers announce the verdict when it appears; the rest of the card is not announced.
 */
export function CheckResultCard({
  locale,
  result,
  articles,
  linkCopied,
  onCopyLink,
  onReset,
}: CheckResultCardProps) {
  const t = useCheckT();
  const tone = result ? toneFor(result.verdict) : null;
  // English articles write dates as "15 December 2026".
  const lawDate = new Date(`${KSEF_CHECK_LAW_AS_OF}T12:00:00Z`).toLocaleDateString(
    locale === "en" ? "en-GB" : locale,
    { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" },
  );

  const noteSlugs = new Set(
    result?.notes.flatMap((note) => NOTE_ARTICLES[note]?.plSlug ?? []) ?? [],
  );
  const nextArticles = result?.articles.filter(({ plSlug }) => !noteSlugs.has(plSlug)) ?? [];

  const renderArticle = (plSlug: string) => {
    const article = articles[plSlug];
    return article ? <ArticleLink plSlug={plSlug} article={article} locale={locale} /> : null;
  };

  return (
    <div
      className={cn(
        result &&
          tone &&
          "space-y-6 rounded-2xl border p-6 animate-fade-in motion-reduce:animate-none md:p-8",
        tone?.card,
      )}
    >
      {result && tone && (
        <p className={cn("text-xs font-semibold uppercase tracking-widest", tone.eyebrow)}>
          {t("result.label")}
        </p>
      )}
      <div aria-live="polite" className="space-y-2">
        {result && (
          <>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {t(`result.verdicts.${result.verdict}.title`)}
            </h2>
            <p className="text-slate-700">{t(`result.verdicts.${result.verdict}.text`)}</p>
          </>
        )}
      </div>

      {result && (
        <>
          {result.rows.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">{t("result.rowsTitle")}</h3>
              <ul className="space-y-3">
                {result.rows.map(({ buyer, rule }) => (
                  <li
                    key={buyer}
                    className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-semibold text-slate-900">
                        {t(`questions.buyers.options.${buyer}.label`)}
                      </span>
                      <Badge variant={RULE_BADGES[rule]}>{t(`result.rules.${rule}.badge`)}</Badge>
                    </p>
                    <p className="text-sm text-slate-600">{t(`result.rules.${rule}.text`)}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {result.notes.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">{t("result.notesTitle")}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700 marker:text-slate-400">
                {result.notes.map((note) => {
                  const ref = NOTE_ARTICLES[note];
                  return (
                    <li key={note}>
                      {t(`result.notes.${note}`)}
                      {ref && <> {renderArticle(ref.plSlug)}</>}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {nextArticles.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">{t("result.nextTitle")}</h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 marker:text-slate-400">
                {nextArticles.map(({ plSlug }) => (
                  <li key={plSlug}>{renderArticle(plSlug)}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="space-y-1 border-t border-slate-200/70 pt-4 text-xs text-slate-500">
            <p>
              <span className="font-semibold">{t("result.legalTitle")}:</span>{" "}
              {result.legalBasis.join("; ")}.{" "}
              <a
                href={VAT_ACT_URL}
                target="_blank"
                rel="noopener"
                className="underline underline-offset-2 hover:text-violet-700"
              >
                {t("result.legalSource")}
              </a>
            </p>
            <p>{t("result.lawAsOf", { date: lawDate })}</p>
            <p>{t("result.disclaimer")}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={onCopyLink} className="btn-secondary">
              {t("result.copyLink")}
            </button>
            <button type="button" onClick={onReset} className="btn-ghost">
              {t("result.reset")}
            </button>
            <span aria-live="polite" className="text-sm text-emerald-700">
              {linkCopied ? t("result.linkCopied") : ""}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
