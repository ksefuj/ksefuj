import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { isHiddenDraft } from "./drafts";
import type { ContentTopic } from "./topics";

export { CONTENT_TOPICS, isContentTopic } from "./topics";
export type { ContentTopic } from "./topics";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface Frontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  section: "blog" | "docs" | "guides" | "faq" | "validator";
  locale: "pl" | "en" | "uk";
  slug: string;
  /** Tags stay in the files but are no longer rendered; `topic` replaces them in the UI. */
  tags?: string[];
  /** Required on blog posts and guides (enforced by `pnpm validate:seo`). One of `CONTENT_TOPICS`. */
  topic?: ContentTopic;
  /** Up to 3 `blog/<pl-slug>` or `guides/<pl-slug>` refs that override the automatic "Read next" picks. */
  related?: string[];
  /** Validator reference pages: the issue codes (e.g. `UNEXPECTED_ELEMENT`) this page explains. */
  codes?: string[];
  /**
   * Validator reference pages: issue kind key (see `ISSUE_ANCHOR_KEYS`) to the id of the heading in
   * this file that explains it. Ids are declared per file because headings are translated.
   */
  anchors?: Record<string, string>;
  /**
   * Blog posts and guides: the legal state the article reflects and what changed last. Rendered
   * as a quiet "As of {date}" line under the meta row. Absent means nothing is rendered.
   */
  status?: { date: string; change: string };
  /** Pins the item on the homepage. */
  featured?: boolean;
  /** Blog posts: slug of the author profile (`content/authors/<slug>.json`) credited for the post. */
  author?: string;
  /** Blog posts: the office's original article this post is a new, expanded version of. */
  basedOn?: { title: string; url: string };
  /** Only reachable by direct URL, and only when `draftsVisible()` (dev, Vercel preview). */
  draft?: boolean;
  sources?: Array<{ label: string; url: string }>;
  seo?: {
    canonical?: string;
    ogImage?: string;
  };
  /** Maps locale codes to the slug of the translated version of this content. */
  translations?: Partial<Record<"pl" | "en" | "uk", string>>;
}

export interface ContentItem {
  frontmatter: Frontmatter;
  content: string;
  readingTime: number;
}

export interface ContentItemWithLocale extends ContentItem {
  /** The actual language of the content returned (may differ from the requested locale). */
  contentLocale: string;
  /** Slug of the Polish source item, the stable identity shared by all translations. */
  plSlug: string;
}

/** Estimate reading time from word count (~180 wpm for Polish) */
export function estimateReadingTime(content: string): number {
  const trimmed = content.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(wordCount / 180));
}

function parseItem(filePath: string): ContentItem | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  // Drafts do not exist for the site unless `draftsVisible()`; every reader goes through here.
  if (isHiddenDraft(data.draft)) {
    return null;
  }
  return {
    frontmatter: data as Frontmatter,
    content,
    readingTime: estimateReadingTime(content),
  };
}

/** Whether a (non-hidden) MDX file exists for this locale/section/slug. */
export function contentExists(locale: string, section: string, slug: string): boolean {
  const filePath = path.join(CONTENT_DIR, locale, section, `${slug}.mdx`);
  return fs.existsSync(filePath) && parseItem(filePath) !== null;
}

/**
 * Read and parse a single MDX file.
 * Returns null if the file does not exist.
 */
export async function getContentItem(
  locale: string,
  section: string,
  slug: string,
): Promise<ContentItem | null> {
  const filePath = path.join(CONTENT_DIR, locale, section, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  return parseItem(filePath);
}

interface ListOptions {
  /**
   * Include drafts when `draftsVisible()`. Off by default so that no listing (homepage, blog, read
   * next) ever features one, not even on a preview; drafts are reached by their direct URL.
   */
  includeDrafts?: boolean;
}

/**
 * List all MDX files in a given locale/section directory, without drafts unless asked for.
 * Returns them sorted by date descending (newest first).
 */
export async function listContentItems(
  locale: string,
  section: string,
  { includeDrafts = false }: ListOptions = {},
): Promise<ContentItem[]> {
  const dirPath = path.join(CONTENT_DIR, locale, section);
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".mdx"));

  const items = files.flatMap((file) => {
    const item = parseItem(path.join(dirPath, file));
    return item && (includeDrafts || !item.frontmatter.draft) ? [item] : [];
  });

  return items.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
  );
}

/**
 * Unified blog feed driven by the PL canonical content directory.
 *
 * For every PL post:
 *  - If a translated slug is declared in `frontmatter.translations[locale]` and the
 *    corresponding file exists, that translated item is returned with `contentLocale: locale`.
 *  - Otherwise the PL item is returned with `contentLocale: "pl"`.
 *
 * Sort order follows the PL post dates (newest first) regardless of locale.
 */
export async function listContentItemsUnified(
  locale: string,
  section: string,
  { includeDrafts = false }: ListOptions = {},
): Promise<ContentItemWithLocale[]> {
  const plItems = await listContentItems("pl", section, { includeDrafts });

  const results: ContentItemWithLocale[] = await Promise.all(
    plItems.map(async (plItem): Promise<ContentItemWithLocale> => {
      if (locale === "pl") {
        return { ...plItem, contentLocale: "pl", plSlug: plItem.frontmatter.slug };
      }

      const translatedSlug = plItem.frontmatter.translations?.[locale as "pl" | "en" | "uk"];

      if (translatedSlug) {
        const translated = await getContentItem(locale, section, translatedSlug);
        if (translated && (includeDrafts || !translated.frontmatter.draft)) {
          return { ...translated, contentLocale: locale, plSlug: plItem.frontmatter.slug };
        }
      }

      return { ...plItem, contentLocale: "pl", plSlug: plItem.frontmatter.slug };
    }),
  );

  return results;
}

/**
 * Get all slugs for a given locale/section — used for generateStaticParams.
 */
export async function listSlugs(locale: string, section: string): Promise<string[]> {
  const dirPath = path.join(CONTENT_DIR, locale, section);
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".mdx") && parseItem(path.join(dirPath, f)) !== null)
    .map((f) => f.replace(/\.mdx$/, ""));
}

const ALL_LOCALES = ["pl", "en", "uk"] as const;

/**
 * Try to get content in the requested locale; fall back to any locale that has the slug.
 * Returns the item and the locale it was found in.
 */
export async function getContentItemWithFallback(
  locale: string,
  section: string,
  slug: string,
): Promise<{ item: ContentItem; contentLocale: string } | null> {
  const item = await getContentItem(locale, section, slug);
  if (item) {
    return { item, contentLocale: locale };
  }

  for (const fallback of ALL_LOCALES) {
    if (fallback === locale) {
      continue;
    }
    const fallbackItem = await getContentItem(fallback, section, slug);
    if (fallbackItem) {
      return { item: fallbackItem, contentLocale: fallback };
    }
  }

  return null;
}

/**
 * Build a locale-prefixed content URL path, e.g. `/blog/my-slug` (PL) or `/en/blog/my-slug`.
 */
export function buildContentPath(locale: string, section: string, slug: string): string {
  return locale === "pl" ? `/${section}/${slug}` : `/${locale}/${section}/${slug}`;
}

/**
 * Build hreflang alternates for Next.js Metadata from a content page's
 * frontmatter translations map. Only includes locales that have a translation.
 * Adds x-default pointing to the Polish (primary) version.
 */
export function buildHreflangAlternates(
  section: string,
  translations: Frontmatter["translations"],
): Record<string, string> {
  const alternates: Record<string, string> = {};

  if (translations?.pl) {
    alternates["pl"] = buildContentPath("pl", section, translations.pl);
  }
  if (translations?.en) {
    alternates["en"] = buildContentPath("en", section, translations.en);
  }
  if (translations?.uk) {
    alternates["uk"] = buildContentPath("uk", section, translations.uk);
  }

  if (alternates["pl"]) {
    alternates["x-default"] = alternates["pl"];
  }

  return alternates;
}

/**
 * Build locale → path map for the language picker on a content detail page.
 * Uses the frontmatter `translations` map to find the correct slug per locale.
 * Falls back to the current slug (which will render with a translation banner).
 */
export function buildContentLocalePaths(
  section: string,
  slug: string,
  translations: Frontmatter["translations"],
): Record<string, string> {
  return Object.fromEntries(
    ALL_LOCALES.map((loc) => {
      const targetSlug = translations?.[loc] ?? translations?.pl ?? slug;
      return [loc, `/${section}/${targetSlug}`];
    }),
  );
}

/**
 * Resolve the canonical URL for a content page, respecting localized slugs.
 * Falls back to the PL URL when no localized slug exists.
 */
export function buildLocalizedCanonical(
  locale: string,
  section: string,
  slug: string,
  frontmatter: Frontmatter,
): string {
  if (frontmatter.seo?.canonical) {
    return frontmatter.seo.canonical;
  }
  const localizedSlug = frontmatter.translations?.[locale as "pl" | "en" | "uk"];
  if (localizedSlug) {
    return buildContentPath(locale, section, localizedSlug);
  }
  return buildContentPath("pl", section, frontmatter.translations?.pl ?? slug);
}

/**
 * Return the redirect path when a content item was served under the wrong locale slug,
 * or null if no redirect is needed.
 */
export function resolveContentRedirect(
  locale: string,
  section: string,
  slug: string,
  contentLocale: string,
  frontmatter: Frontmatter,
): string | null {
  if (contentLocale === locale) {
    return null;
  }
  const correctSlug = frontmatter.translations?.[locale as "pl" | "en" | "uk"];
  if (correctSlug && correctSlug !== slug) {
    return buildContentPath(locale, section, correctSlug);
  }
  return null;
}

/** Normalize a heading text string to a URL-safe anchor id. */
export function slugifyHeading(text: string): string {
  // Decompose combined characters so diacritics can be stripped (e.g. "ą" → "a" + combining ogonek)
  const withoutDiacritics = text.normalize("NFD").replace(/\p{M}+/gu, "");
  const slug = withoutDiacritics
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "section";
}

/**
 * Extract headings from MDX content for table of contents.
 * Returns h2/h3 headings with their text and id.
 */
export function extractHeadings(
  content: string,
): Array<{ level: 2 | 3; text: string; id: string }> {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: Array<{ level: 2 | 3; text: string; id: string }> = [];
  let match: RegExpExecArray | null;

  const seen = new Map<string, number>();

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length as 2 | 3;
    const text = match[2].trim();
    const base = slugifyHeading(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;
    headings.push({ level, text, id });
  }

  return headings;
}
