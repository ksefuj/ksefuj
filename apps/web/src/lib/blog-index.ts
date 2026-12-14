import { type ContentItemWithLocale, listContentItemsUnified } from "@/lib/content";

/** Blog and guides share one date-sorted index; this many entries per page. */
export const BLOG_PAGE_SIZE = 15;

export interface BlogIndexEntry {
  entry: ContentItemWithLocale;
  section: "blog" | "guides";
}

/** Posts and guides of a locale, newest first (stable sort: ties keep posts first). */
export async function getBlogIndexEntries(locale: string): Promise<BlogIndexEntry[]> {
  const [posts, guides] = await Promise.all([
    listContentItemsUnified(locale, "blog"),
    listContentItemsUnified(locale, "guides"),
  ]);
  return [
    ...posts.map((entry) => ({ entry, section: "blog" as const })),
    ...guides.map((entry) => ({ entry, section: "guides" as const })),
  ].sort(
    (a, b) =>
      new Date(b.entry.frontmatter.date).getTime() - new Date(a.entry.frontmatter.date).getTime(),
  );
}

export function blogPageCount(total: number): number {
  return Math.max(1, Math.ceil(total / BLOG_PAGE_SIZE));
}

/** Entries of a 1-based page. */
export function blogPageSlice<T>(entries: readonly T[], page: number): T[] {
  return entries.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE);
}

/** Locale-prefixed listing URL: page 1 is the bare `/blog`. */
export function blogPagePath(locale: string, page: number): string {
  const base = locale === "pl" ? "/blog" : `/${locale}/blog`;
  return page <= 1 ? base : `${base}/page/${page}`;
}
