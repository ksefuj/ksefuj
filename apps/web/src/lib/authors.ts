import fs from "fs";
import path from "path";
import { isHiddenDraft } from "./drafts";
import { type ContentItemWithLocale, listContentItems, listContentItemsUnified } from "./content";
import { listCommentAuthors } from "./expert-comments";

export type ProfileLocale = "pl" | "en" | "uk";

/** A value with Polish as the source and optional translations. */
export interface Localized<T> {
  pl: T;
  en?: T;
  uk?: T;
}

/** A named, taglined presentation of a profile page, shown once enough articles exist. */
export interface ColumnConfig {
  name: Localized<string>;
  tagline: Localized<string>;
}

export interface Author {
  slug: string;
  name: string;
  role: Localized<string>;
  /** Slug of the office in `content/offices`. */
  office?: string;
  /** Public path, e.g. `/authors/anna.jpg`. Initials are shown when absent. */
  photo?: string;
  bio: Localized<string>;
  specializations: Localized<string[]>;
  languages: ProfileLocale[];
  links?: { website?: string; linkedin?: string };
  /** Only for authors without an office; offices carry their own. See `lib/columns.ts`. */
  column?: ColumnConfig;
  draft?: boolean;
}

export interface Office {
  slug: string;
  name: string;
  city: string;
  /** Public path. Initials are shown when absent. */
  logo?: string;
  description: Localized<string>;
  services: Localized<string[]>;
  website: string;
  email?: string;
  phone?: string;
  column?: ColumnConfig;
  draft?: boolean;
}

const AUTHORS_DIR = path.join(process.cwd(), "content", "authors");
const OFFICES_DIR = path.join(process.cwd(), "content", "offices");

/** Slugs become file names, so anything that could leave the directory is rejected. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** The text for a locale, falling back to Polish. */
export function localize<T>(value: Localized<T>, locale: string): T {
  if (locale === "en" || locale === "uk") {
    return value[locale] ?? value.pl;
  }
  return value.pl;
}

function readProfile<T extends { draft?: boolean }>(dir: string, slug: string): T | null {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }
  const filePath = path.join(dir, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const profile = JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  return isHiddenDraft(profile.draft) ? null : profile;
}

function listProfiles<T extends { draft?: boolean; name: string }>(dir: string): T[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) => {
      const profile = readProfile<T>(dir, file.replace(/\.json$/, ""));
      return profile ? [profile] : [];
    })
    .sort((a, b) => a.name.localeCompare(b.name, "pl"));
}

export async function getAuthor(slug: string): Promise<Author | null> {
  return readProfile<Author>(AUTHORS_DIR, slug);
}

export async function getOffice(slug: string): Promise<Office | null> {
  return readProfile<Office>(OFFICES_DIR, slug);
}

export async function listAuthors(): Promise<Author[]> {
  return listProfiles<Author>(AUTHORS_DIR);
}

export async function listOffices(): Promise<Office[]> {
  return listProfiles<Office>(OFFICES_DIR);
}

/** Visible authors who work at the office. */
export async function listOfficeTeam(officeSlug: string): Promise<Author[]> {
  return (await listAuthors()).filter((author) => author.office === officeSlug);
}

/**
 * Blog posts credited to the given authors, newest first, in the locale's version when it exists.
 * The author is read from the Polish source post, which every translation maps back to. Drafts are
 * included when visible, so an author can approve their profile together with the post.
 */
async function listPostsByAuthors(
  locale: string,
  authorSlugs: ReadonlySet<string>,
): Promise<ContentItemWithLocale[]> {
  if (authorSlugs.size === 0) {
    return [];
  }
  const plPosts = await listContentItems("pl", "blog", { includeDrafts: true });
  const plSlugs = new Set(
    plPosts
      .filter((post) => post.frontmatter.author && authorSlugs.has(post.frontmatter.author))
      .map((post) => post.frontmatter.slug),
  );
  const unified = await listContentItemsUnified(locale, "blog", { includeDrafts: true });
  return unified.filter((item) => plSlugs.has(item.plSlug));
}

export async function listPostsByAuthor(
  locale: string,
  authorSlug: string,
): Promise<ContentItemWithLocale[]> {
  return listPostsByAuthors(locale, new Set([authorSlug]));
}

export async function listPostsByOffice(
  locale: string,
  officeSlug: string,
): Promise<ContentItemWithLocale[]> {
  const team = await listOfficeTeam(officeSlug);
  return listPostsByAuthors(locale, new Set(team.map((author) => author.slug)));
}

/** A guide or post in which an author left an `<ExpertComment>`. */
export type CommentedItem = ContentItemWithLocale & { section: "blog" | "guides" };

/**
 * Guides and posts with an expert comment by one of the given authors, newest first, in the
 * locale's version when it exists. The comment is looked up in that version, so a listed page
 * always shows it. Like `listPostsByAuthors`, drafts are included when visible: only profile pages
 * use this.
 */
async function listItemsCommentedBy(
  locale: string,
  authorSlugs: ReadonlySet<string>,
): Promise<CommentedItem[]> {
  if (authorSlugs.size === 0) {
    return [];
  }
  const found: CommentedItem[] = [];
  for (const section of ["guides", "blog"] as const) {
    const items = await listContentItemsUnified(locale, section, { includeDrafts: true });
    found.push(
      ...items
        .filter((item) => listCommentAuthors(item.content).some((slug) => authorSlugs.has(slug)))
        .map((item) => ({ ...item, section })),
    );
  }
  return found.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
  );
}

export async function listCommentedByAuthor(
  locale: string,
  authorSlug: string,
): Promise<CommentedItem[]> {
  return listItemsCommentedBy(locale, new Set([authorSlug]));
}

export async function listCommentedByOffice(
  locale: string,
  officeSlug: string,
): Promise<CommentedItem[]> {
  const team = await listOfficeTeam(officeSlug);
  return listItemsCommentedBy(locale, new Set(team.map((author) => author.slug)));
}

/** "Anna Przykładowa, Biuro Rachunkowe Przykład" for list rows; null when there is no author. */
export async function getAuthorLine(authorSlug: string | undefined): Promise<string | null> {
  if (!authorSlug) {
    return null;
  }
  const author = await getAuthor(authorSlug);
  if (!author) {
    return null;
  }
  const office = author.office ? await getOffice(author.office) : null;
  return office ? `${author.name}, ${office.name}` : author.name;
}

function localePrefix(locale: string): string {
  return locale === "pl" ? "" : `/${locale}`;
}

/** Site-relative author page path: `/autorzy/<slug>` (PL) or `/en/autorzy/<slug>`. */
export function buildAuthorPath(locale: string, slug: string): string {
  return `${localePrefix(locale)}/autorzy/${slug}`;
}

/** Site-relative office page path: `/biura/<slug>` (PL) or `/en/biura/<slug>`. */
export function buildOfficePath(locale: string, slug: string): string {
  return `${localePrefix(locale)}/biura/${slug}`;
}

/** Up to two initials for the avatar fallback. */
export function getInitials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  const letters =
    words.length > 1 ? [words[0], words[words.length - 1]].map((w) => w[0]) : [words[0]?.[0]];
  return letters.join("").toLocaleUpperCase("pl");
}

/**
 * Authors and offices that have published at least one post or expert comment (the sitemap lists
 * only these).
 */
export async function listIndexableProfiles(): Promise<{ authors: Author[]; offices: Office[] }> {
  const [posts, guides] = await Promise.all([
    listContentItems("pl", "blog"),
    listContentItems("pl", "guides"),
  ]);
  const publishedAuthors = new Set([
    ...posts.flatMap((post) => post.frontmatter.author ?? []),
    ...[...posts, ...guides].flatMap((item) => listCommentAuthors(item.content)),
  ]);
  const authors = (await listAuthors()).filter(
    (author) => !author.draft && publishedAuthors.has(author.slug),
  );
  const officeSlugs = new Set(authors.flatMap((author) => author.office ?? []));
  const offices = (await listOffices()).filter(
    (office) => !office.draft && officeSlugs.has(office.slug),
  );
  return { authors, offices };
}

/** Meta description from running text: whole words, at most 160 characters. */
export function clipDescription(text: string, max = 160): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) {
    return flat;
  }
  const cut = flat.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, "")}…`;
}
