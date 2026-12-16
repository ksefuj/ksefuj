import {
  type Author,
  buildAuthorPath,
  buildOfficePath,
  type ColumnConfig,
  getOffice,
  listPostsByAuthor,
  listPostsByOffice,
  localize,
  type Office,
} from "./authors";
import type { ContentItemWithLocale } from "./content";

/**
 * An office, or an author without one, whose profile page is shown as a column (a small
 * publication with its own name) once it has at least this many visible articles.
 */
export const COLUMN_MIN_POSTS = 3;

/** Pure rule: a column is active when it is configured and has enough visible credited articles. */
export function isColumnActive(column: ColumnConfig | undefined, visiblePosts: number): boolean {
  return column !== undefined && visiblePosts >= COLUMN_MIN_POSTS;
}

export interface ActiveColumn {
  kind: "office" | "author";
  /** Slug of the office or the author the column belongs to. */
  slug: string;
  name: string;
  tagline: string;
  /** Public page of the column in the given locale. */
  path: string;
  /** Polish feed path, the only one served. */
  feedPath: string;
  /** Visible articles, newest first, in the locale's version when it exists. */
  posts: ContentItemWithLocale[];
}

export function buildFeedPath(kind: "office" | "author", slug: string): string {
  return `${kind === "office" ? "/biura" : "/autorzy"}/${slug}/feed.xml`;
}

/** Column of an office or an office-less author; null while inactive or not configured. */
export async function resolveColumn(
  locale: string,
  owner: { kind: "office"; office: Office } | { kind: "author"; author: Author },
): Promise<ActiveColumn | null> {
  const profile = owner.kind === "office" ? owner.office : owner.author;
  if (!profile.column) {
    return null;
  }
  const posts =
    owner.kind === "office"
      ? await listPostsByOffice(locale, owner.office.slug)
      : await listPostsByAuthor(locale, owner.author.slug);
  if (!isColumnActive(profile.column, posts.length)) {
    return null;
  }
  const path = owner.kind === "office" ? buildOfficePath : buildAuthorPath;
  return {
    kind: owner.kind,
    slug: profile.slug,
    name: localize(profile.column.name, locale),
    tagline: localize(profile.column.tagline, locale),
    path: path(locale, profile.slug),
    feedPath: buildFeedPath(owner.kind, profile.slug),
    posts,
  };
}

/** The active column an author writes in: the office's, or their own when they have no office. */
export async function getColumnForAuthor(
  locale: string,
  author: Author,
): Promise<ActiveColumn | null> {
  if (author.office) {
    const office = await getOffice(author.office);
    return office ? resolveColumn(locale, { kind: "office", office }) : null;
  }
  return resolveColumn(locale, { kind: "author", author });
}

/**
 * Other texts from the column for the article page, newest first, never the current one. Drafts
 * only appear when the current post is itself a draft.
 */
export function pickMoreFromColumn(
  posts: readonly ContentItemWithLocale[],
  current: { plSlug: string; draft: boolean },
  limit = 3,
): ContentItemWithLocale[] {
  return posts
    .filter((post) => post.plSlug !== current.plSlug)
    .filter((post) => current.draft || post.frontmatter.draft !== true)
    .slice(0, limit);
}

/** Plain Polish posts of a profile for its RSS feed, newest first. Empty when there are none. */
export async function listFeedPosts(kind: "office" | "author", slug: string) {
  return kind === "office" ? listPostsByOffice("pl", slug) : listPostsByAuthor("pl", slug);
}
