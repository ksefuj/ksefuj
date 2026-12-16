import { getTranslations } from "next-intl/server";
import { getAuthorLine } from "@/lib/authors";
import { type BlogIndexEntry } from "@/lib/blog-index";
import { buildContentPath } from "@/lib/content";
import { toIsoDay } from "@/lib/content-dates";
import { isUpdate } from "@/lib/recent-activity";
import { type ContentTopic, isContentTopic } from "@/lib/topics";

/** Plain-data row for the filtered blog view (see `ListingRow`). Only what a row renders. */
export interface ListingRowData {
  key: string;
  href: string;
  title: string;
  description: string;
  isoDate: string;
  dateText: string;
  readingText: string;
  topic?: ContentTopic;
  topicLabel?: string;
  guideLabel?: string;
  badge?: string;
  translated: boolean;
  /** "Name, Office" for posts with a credited author. */
  authorLine?: string;
}

/** Row data for the whole blog index. Mirrors what `ContentRow` shows for a default row. */
export async function buildListingRows(
  locale: string,
  entries: readonly BlogIndexEntry[],
): Promise<ListingRowData[]> {
  const t = await getTranslations({ locale, namespace: "content" });
  return Promise.all(
    entries.map(async ({ entry, section }): Promise<ListingRowData> => {
      const { frontmatter } = entry;
      const topic = isContentTopic(frontmatter.topic) ? frontmatter.topic : undefined;
      const translated = entry.contentLocale === locale;
      const updated = isUpdate(frontmatter);
      const shownDate = updated ? (frontmatter.updated as string) : frontmatter.date;
      const dateFormatted = new Date(shownDate).toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
      return {
        key: `${section}:${entry.plSlug}`,
        href: buildContentPath(entry.contentLocale, section, frontmatter.slug),
        title: frontmatter.title,
        description: frontmatter.description,
        isoDate: toIsoDay(shownDate) ?? "",
        dateText: updated ? t("layout.updated", { date: dateFormatted }) : dateFormatted,
        readingText: t("blog.readingTime", { minutes: entry.readingTime }),
        topic,
        topicLabel: topic ? t(`topicsShort.${topic}`) : undefined,
        guideLabel: section === "guides" ? t("discovery.guide") : undefined,
        badge: translated ? undefined : t("blog.languageBadge"),
        translated,
        authorLine: (await getAuthorLine(frontmatter.author)) ?? undefined,
      };
    }),
  );
}
