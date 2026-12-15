"use client";

import { TrackedLink } from "@/components/tracked-link";
import { useCheckT } from "./use-check-t";

export interface CheckArticle {
  href: string;
  title: string;
  contentLocale: string;
}

interface ArticleLinkProps {
  plSlug: string;
  article: CheckArticle;
  locale: string;
}

/** Link to an article, flagged when it is only available in another language than the page. */
export function ArticleLink({ plSlug, article, locale }: ArticleLinkProps) {
  const t = useCheckT();
  const foreign = article.contentLocale !== locale;

  return (
    <>
      <TrackedLink
        prefetch={false}
        href={article.href}
        hrefLang={foreign ? article.contentLocale : undefined}
        lang={foreign ? article.contentLocale : undefined}
        className="text-violet-700 underline underline-offset-4 decoration-violet-300 hover:text-violet-800 hover:decoration-violet-700"
        event="ksef_check_article_clicked"
        eventProps={{ locale, slug: plSlug }}
      >
        {article.title}
      </TrackedLink>
      {foreign && <span className="ml-2 text-xs text-slate-400">{t("result.inPolish")}</span>}
    </>
  );
}
