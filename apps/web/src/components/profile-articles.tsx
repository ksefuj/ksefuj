import { getTranslations } from "next-intl/server";
import { ContentRow } from "@/components/content-row";
import type { ContentItemWithLocale } from "@/lib/content";

interface ProfileArticlesProps {
  items: ContentItemWithLocale[];
  locale: string;
  /** Drop the "name, office" line: on an author page every row would repeat it. */
  hideAuthor?: boolean;
}

/** "Articles on ksefuj.to" list shared by author and office pages. Hidden when empty. */
export async function ProfileArticles({ items, locale, hideAuthor }: ProfileArticlesProps) {
  if (items.length === 0) {
    return null;
  }
  const t = await getTranslations({ locale, namespace: "profiles" });
  return (
    <section className="mt-16">
      <h2 className="font-display text-xl font-bold text-slate-900 md:text-2xl">{t("articles")}</h2>
      <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
        {items.map((item) => (
          <li key={item.plSlug}>
            <ContentRow
              item={item}
              locale={locale}
              section="blog"
              headingLevel="h3"
              hideAuthor={hideAuthor}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
