import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ContentRow } from "@/components/content-row";
import type { ContentItemWithLocale } from "@/lib/content";

interface MoreFromColumnProps {
  locale: string;
  name: string;
  /** Page of the column in this locale. */
  path: string;
  /** Other texts from the column, never the current one. Hidden when empty. */
  items: ContentItemWithLocale[];
}

/** Under the author card: a few more texts from the column the author writes in. */
export async function MoreFromColumn({ locale, name, path, items }: MoreFromColumnProps) {
  if (items.length === 0) {
    return null;
  }
  const t = await getTranslations({ locale, namespace: "profiles" });
  return (
    <section
      aria-labelledby="more-from-column-heading"
      className="mt-10 border-t border-slate-200 pt-8"
    >
      <h2
        id="more-from-column-heading"
        className="mb-2 font-display text-xl font-bold tracking-tight text-slate-900"
      >
        {t("moreFromColumn", { name })}
      </h2>
      <ul className="divide-y divide-slate-200">
        {items.map((item) => (
          <li key={item.plSlug}>
            <ContentRow item={item} locale={locale} section="blog" headingLevel="h3" />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-semibold">
        <Link
          href={path}
          prefetch={false}
          className="text-violet-600 underline-offset-2 hover:text-violet-700 hover:underline"
        >
          {t("allFromColumn")}
        </Link>
      </p>
    </section>
  );
}
