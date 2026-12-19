#!/usr/bin/env tsx

/**
 * SEO Validation Script
 *
 * Validates that all pages have proper SEO metadata:
 * - Canonical URLs with full domain
 * - Hreflang alternates for all language versions
 * - No hardcoded relative canonical URLs in content files
 * - Proper meta descriptions
 *
 * Run: pnpm validate:seo
 */

/* eslint-disable no-console */
import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { join, relative } from "path";
import matter from "gray-matter";
import { extractHeadings } from "../apps/web/src/lib/content";
import { isValidIsoDay, parseExpertComments } from "../apps/web/src/lib/expert-comments";
import { checkIssueAnchors } from "../apps/web/src/lib/issue-anchor";
import { CONTENT_TOPICS, isContentTopic } from "../apps/web/src/lib/topics";

interface ValidationError {
  file: string;
  errors: string[];
}

const errors: ValidationError[] = [];

function addError(file: string, error: string) {
  const existing = errors.find((e) => e.file === file);
  if (existing) {
    if (!existing.errors.includes(error)) {
      existing.errors.push(error);
    }
  } else {
    errors.push({ file, errors: [error] });
  }
}

// Get all files matching a pattern
function getFiles(dir: string, pattern: RegExp): string[] {
  const files: string[] = [];

  function walk(currentDir: string) {
    const entries = readdirSync(currentDir);
    for (const entry of entries) {
      const fullPath = join(currentDir, entry);
      const stat = statSync(fullPath);

      if (stat.isDirectory() && !entry.includes("node_modules") && !entry.startsWith(".")) {
        walk(fullPath);
      } else if (stat.isFile() && pattern.test(fullPath)) {
        files.push(fullPath);
      }
    }
  }

  walk(dir);
  return files;
}

// Parse frontmatter with a real YAML parser (same one the web app uses). Invalid YAML is
// reported as an error instead of crashing the script.
function parseFrontmatter(content: string, relPath: string): Record<string, unknown> {
  try {
    return matter(content).data;
  } catch (error) {
    addError(relPath, `Invalid frontmatter YAML: ${(error as Error).message.split("\n")[0]}`);
    return {};
  }
}

// Check MDX files for hardcoded canonical URLs
function validateContentFiles() {
  console.log("🔍 Checking content files for SEO issues...\n");

  const contentFiles = getFiles("apps/web/content", /\.mdx$/);

  for (const file of contentFiles) {
    const content = readFileSync(file, "utf-8");
    const relPath = relative(process.cwd(), file);
    const frontmatter = parseFrontmatter(content, relPath);

    // Check for hardcoded canonical URLs
    const seo = frontmatter.seo as Record<string, unknown> | undefined;
    if (seo?.canonical) {
      const canonical = seo.canonical as string;

      // Canonical should not be present (let system generate it)
      addError(
        relPath,
        `Hardcoded canonical URL found: "${canonical}". Remove it to let the system generate proper URLs.`,
      );

      // If it exists, check if it's a full URL
      if (!canonical.startsWith("http")) {
        addError(
          relPath,
          `Canonical URL is relative: "${canonical}". Should be removed or be a full URL.`,
        );
      }
    }

    // Check for missing translations mapping (all blog posts in all locales)
    if (file.includes("/blog/")) {
      if (!frontmatter.translations) {
        addError(relPath, "Blog post missing translations mapping for hreflang alternates");
      }
    }

    // Check for missing required frontmatter
    if (!frontmatter.title) {
      addError(relPath, "Missing title in frontmatter");
    }

    if (!frontmatter.description) {
      addError(relPath, "Missing description in frontmatter");
    }

    // Check description length (Google typically shows 150-160 chars)
    if (
      frontmatter.description &&
      typeof frontmatter.description === "string" &&
      frontmatter.description.length > 160
    ) {
      addError(
        relPath,
        `Description too long (${frontmatter.description.length} chars, recommended max 160)`,
      );
    }
  }
}

// Check that translation slugs declared in frontmatter actually exist on disk
function validateTranslationCrossReferences() {
  console.log("🔍 Checking translation cross-references...\n");

  const contentFiles = getFiles("apps/web/content", /\.mdx$/);

  for (const file of contentFiles) {
    const content = readFileSync(file, "utf-8");
    const relPath = relative(process.cwd(), file);
    const frontmatter = parseFrontmatter(content, relPath);

    const translations = frontmatter.translations as Record<string, string> | undefined;
    if (!translations) {
      continue;
    }

    // Detect section from path (blog, guides, docs, faq)
    const sectionMatch = file.match(/\/content\/\w+\/(\w+)\//);
    if (!sectionMatch) {
      continue;
    }
    const section = sectionMatch[1];

    for (const [locale, slug] of Object.entries(translations)) {
      const expectedPath = join("apps/web/content", locale, section, `${slug}.mdx`);
      try {
        statSync(expectedPath);
      } catch {
        addError(
          relPath,
          `translations.${locale}: "${slug}" — file not found: ${relative(process.cwd(), expectedPath)}`,
        );
      }
    }
  }
}

const RELATED_MAX = 3;
const STATUS_CHANGE_MAX = 200;
const RELATED_REF = /^(blog|guides)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/;

// Every blog post and guide needs exactly one topic from the closed list, translations must carry
// the same topic as their PL source and map to a PL source at all (topic and "Read next"
// self-exclusion are keyed by the PL slug), and `related` must point at existing PL items.
function validateDiscoveryFrontmatter() {
  console.log("🔍 Checking content topics and related links...\n");

  const contentFiles = getFiles("apps/web/content", /\.mdx$/);
  const plTopics = new Map<string, unknown>();
  const entries: Array<{
    relPath: string;
    locale: string;
    section: string;
    topic: unknown;
    plSlug?: string;
  }> = [];

  for (const file of contentFiles) {
    const match = file.match(/\/content\/(\w+)\/(blog|guides)\/([^/]+)\.mdx$/);
    if (!match) {
      continue;
    }
    const [, locale, section, slug] = match;
    const relPath = relative(process.cwd(), file);
    const frontmatter = parseFrontmatter(readFileSync(file, "utf-8"), relPath);
    const topic = frontmatter.topic;

    if (topic === undefined || topic === "") {
      addError(relPath, `Missing topic in frontmatter (one of: ${CONTENT_TOPICS.join(", ")})`);
    } else if (!isContentTopic(topic)) {
      addError(relPath, `Unknown topic "${String(topic)}" (allowed: ${CONTENT_TOPICS.join(", ")})`);
    }

    const translations = frontmatter.translations as Record<string, string> | undefined;
    const plSlug = locale === "pl" ? slug : translations?.pl;

    if (locale === "pl") {
      plTopics.set(`${section}/${slug}`, topic);
    } else if (!plSlug) {
      addError(
        relPath,
        "Missing translations.pl: blog posts and guides must map to their PL source",
      );
    }
    entries.push({ relPath, locale, section, topic, plSlug: locale === "pl" ? undefined : plSlug });

    if (frontmatter.status !== undefined) {
      validateStatus(relPath, frontmatter.status);
    }

    if (frontmatter.related !== undefined) {
      validateRelated(relPath, frontmatter.related, plSlug ? `${section}/${plSlug}` : undefined);
    }
  }

  for (const { relPath, locale, section, topic, plSlug } of entries) {
    if (locale === "pl" || !plSlug || topic === undefined) {
      continue;
    }
    const plTopic = plTopics.get(`${section}/${plSlug}`);
    if (plTopic !== undefined && plTopic !== topic) {
      addError(
        relPath,
        `Topic "${String(topic)}" differs from PL source topic "${String(plTopic)}"`,
      );
    }
  }
}

// `status` is `{ date: YYYY-MM-DD, change: "<one short sentence>" }`; unquoted YAML dates parse
// into `Date`s, so both forms are accepted. Quote the date to have an impossible day caught: an
// unquoted one is already rolled over by the YAML parser.
function validateStatus(relPath: string, status: unknown) {
  const shape = 'status must be { date: YYYY-MM-DD, change: "<one short sentence>" }';
  if (typeof status !== "object" || status === null || Array.isArray(status)) {
    addError(relPath, shape);
    return;
  }
  const { date, change, ...rest } = status as Record<string, unknown>;
  const day = date instanceof Date ? date.toISOString().slice(0, 10) : date;
  if (
    typeof day !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(day) ||
    // Round-trip so that rolled-over days such as 2026-02-31 are rejected.
    Number.isNaN(Date.parse(day)) ||
    new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10) !== day
  ) {
    addError(relPath, `status.date must be a valid YYYY-MM-DD date (got ${JSON.stringify(date)})`);
  }
  if (typeof change !== "string" || change.trim() === "") {
    addError(relPath, "status.change must be a non-empty sentence");
  } else if (change.length > STATUS_CHANGE_MAX) {
    addError(relPath, `status.change is ${change.length} characters (max ${STATUS_CHANGE_MAX})`);
  }
  if (Object.keys(rest).length > 0) {
    addError(relPath, `status has unknown keys: ${Object.keys(rest).join(", ")}`);
  }
}

// `related` entries are section-qualified PL refs (`blog/<slug>`, `guides/<slug>`): slugs are only
// unique within a section, so a bare slug would be ambiguous.
function validateRelated(relPath: string, related: unknown, selfRef: string | undefined) {
  if (!Array.isArray(related)) {
    addError(relPath, 'related must be a list of "blog/<pl-slug>" or "guides/<pl-slug>" refs');
    return;
  }
  if (related.length > RELATED_MAX) {
    addError(relPath, `related has ${related.length} entries (max ${RELATED_MAX})`);
  }
  const seen = new Set<string>();
  for (const ref of related) {
    const parsed = typeof ref === "string" ? ref.match(RELATED_REF) : null;
    if (!parsed) {
      addError(
        relPath,
        `related entry ${JSON.stringify(ref)} must look like "blog/<pl-slug>" or "guides/<pl-slug>"`,
      );
      continue;
    }
    if (seen.has(ref as string)) {
      addError(relPath, `related entry "${String(ref)}" is listed more than once`);
    }
    seen.add(ref as string);
    if (ref === selfRef) {
      addError(relPath, `related entry "${String(ref)}" points at the item itself`);
    }
    const [, section, slug] = parsed;
    if (!existsSync(join("apps/web/content/pl", section, `${slug}.mdx`))) {
      addError(relPath, `related entry "${String(ref)}" not found in apps/web/content/pl`);
    }
  }
}

const LOCALES = ["pl", "en", "uk"];
const PROFILE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isHttpUrl(value: unknown): value is string {
  return typeof value === "string" && /^https?:\/\/\S+$/.test(value);
}

// `{ pl: T, en?: T, uk?: T }`: Polish is required, the others are optional translations.
function checkLocalized(
  relPath: string,
  field: string,
  value: unknown,
  isValid: (v: unknown) => boolean,
  shape: string,
) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    addError(relPath, `${field} must be { pl, en?, uk? } (${shape})`);
    return;
  }
  const record = value as Record<string, unknown>;
  if (!isValid(record.pl)) {
    addError(relPath, `${field}.pl is required (${shape})`);
  }
  for (const [key, entry] of Object.entries(record)) {
    if (key === "pl") {
      continue;
    }
    if (!LOCALES.includes(key)) {
      addError(relPath, `${field} has unknown locale "${key}"`);
    } else if (!isValid(entry)) {
      addError(relPath, `${field}.${key} must be ${shape}`);
    }
  }
}

const isText = isNonEmptyString;
const isTextList = (v: unknown) => Array.isArray(v) && v.length > 0 && v.every(isNonEmptyString);

function readProfiles(dir: string): Map<string, Record<string, unknown>> {
  const profiles = new Map<string, Record<string, unknown>>();
  if (!existsSync(dir)) {
    return profiles;
  }
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const relPath = relative(process.cwd(), join(dir, file));
    try {
      const data = JSON.parse(readFileSync(join(dir, file), "utf-8")) as Record<string, unknown>;
      profiles.set(file.replace(/\.json$/, ""), data);
    } catch (error) {
      addError(relPath, `Invalid JSON: ${(error as Error).message}`);
    }
  }
  return profiles;
}

const COLUMN_NAME_MAX = 60;

// `column: { name, tagline }` on offices and on authors without an office (shown as a column once
// there are enough articles, see src/lib/columns.ts).
function checkColumn(relPath: string, column: unknown) {
  if (column === undefined) {
    return;
  }
  if (typeof column !== "object" || column === null || Array.isArray(column)) {
    addError(relPath, "column must be an object { name, tagline }");
    return;
  }
  const record = column as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (key !== "name" && key !== "tagline") {
      addError(relPath, `column has unknown field "${key}"`);
    }
  }
  checkLocalized(relPath, "column.name", record.name, isText, "a non-empty string");
  checkLocalized(relPath, "column.tagline", record.tagline, isText, "a non-empty string");
  if (record.name && typeof record.name === "object") {
    for (const [locale, value] of Object.entries(record.name as Record<string, unknown>)) {
      if (typeof value === "string" && value.length > COLUMN_NAME_MAX) {
        addError(relPath, `column.name.${locale} is longer than ${COLUMN_NAME_MAX} characters`);
      }
    }
  }
}

// Authors and offices live in content/authors and content/offices. A published (non-draft) post
// may only credit a published author, whose office must be published too.
function validateAuthorsAndOffices() {
  console.log("🔍 Checking authors, offices and post credits...\n");

  const authors = readProfiles("apps/web/content/authors");
  const offices = readProfiles("apps/web/content/offices");

  for (const [slug, office] of offices) {
    const relPath = `apps/web/content/offices/${slug}.json`;
    if (office.slug !== slug || !PROFILE_SLUG.test(slug)) {
      addError(relPath, `slug must be "${slug}" (matches the file name, lowercase with hyphens)`);
    }
    if (!isNonEmptyString(office.name)) {
      addError(relPath, "name is required");
    }
    if (!isNonEmptyString(office.city)) {
      addError(relPath, "city is required");
    }
    if (!isHttpUrl(office.website)) {
      addError(relPath, "website must be an http(s) URL");
    }
    if (office.email !== undefined && !isNonEmptyString(office.email)) {
      addError(relPath, "email must be a non-empty string when present");
    }
    if (office.phone !== undefined && !isNonEmptyString(office.phone)) {
      addError(relPath, "phone must be a non-empty string when present");
    }
    if (office.logo !== undefined && !/^\/\S+$/.test(String(office.logo))) {
      addError(relPath, "logo must be a public path starting with /");
    }
    checkLocalized(relPath, "description", office.description, isText, "a non-empty string");
    checkLocalized(relPath, "services", office.services, isTextList, "a non-empty list of strings");
    checkColumn(relPath, office.column);
    if (office.draft !== undefined && typeof office.draft !== "boolean") {
      addError(relPath, "draft must be true or false");
    }
  }

  for (const [slug, author] of authors) {
    const relPath = `apps/web/content/authors/${slug}.json`;
    if (author.slug !== slug || !PROFILE_SLUG.test(slug)) {
      addError(relPath, `slug must be "${slug}" (matches the file name, lowercase with hyphens)`);
    }
    if (!isNonEmptyString(author.name)) {
      addError(relPath, "name is required");
    }
    checkLocalized(relPath, "role", author.role, isText, "a non-empty string");
    checkLocalized(relPath, "bio", author.bio, isText, "a non-empty string");
    checkLocalized(
      relPath,
      "specializations",
      author.specializations,
      isTextList,
      "a non-empty list of strings",
    );
    if (
      !Array.isArray(author.languages) ||
      author.languages.length === 0 ||
      !author.languages.every((l) => LOCALES.includes(String(l)))
    ) {
      addError(relPath, 'languages must be a non-empty list of "pl", "en" or "uk"');
    }
    if (author.photo !== undefined && !/^\/\S+$/.test(String(author.photo))) {
      addError(relPath, "photo must be a public path starting with /");
    }
    if (author.links !== undefined) {
      const links = author.links as Record<string, unknown> | null;
      if (typeof links !== "object" || links === null || Array.isArray(links)) {
        addError(relPath, "links must be { website?, linkedin? }");
      } else {
        for (const [key, url] of Object.entries(links)) {
          if (key !== "website" && key !== "linkedin") {
            addError(relPath, `links has unknown key "${key}"`);
          } else if (!isHttpUrl(url)) {
            addError(relPath, `links.${key} must be an http(s) URL`);
          }
        }
      }
    }
    checkColumn(relPath, author.column);
    if (author.office !== undefined && author.column !== undefined) {
      addError(relPath, "an author with an office cannot define a column: the office's is used");
    }
    if (author.draft !== undefined && typeof author.draft !== "boolean") {
      addError(relPath, "draft must be true or false");
    }
    if (author.office !== undefined) {
      const office = typeof author.office === "string" ? offices.get(author.office) : undefined;
      if (!office) {
        addError(
          relPath,
          `office "${String(author.office)}" not found in apps/web/content/offices`,
        );
      } else if (office.draft === true && author.draft !== true) {
        addError(relPath, `office "${String(author.office)}" is a draft but this author is not`);
      }
    }
  }

  // A draft is a 404 in production, so a published post must not name one as its translation:
  // hreflang, the language picker and redirects all follow the `translations` map.
  const drafts = new Set<string>();

  // Post credits: PL posts carry the credit, translations must repeat it.
  const plAuthors = new Map<string, unknown>();
  const posts: Array<{ relPath: string; locale: string; fm: Record<string, unknown> }> = [];
  for (const file of getFiles("apps/web/content", /\.mdx$/)) {
    const match = file.match(/\/content\/(\w+)\/blog\/([^/]+)\.mdx$/);
    if (!match) {
      continue;
    }
    const relPath = relative(process.cwd(), file);
    const fm = parseFrontmatter(readFileSync(file, "utf-8"), relPath);
    posts.push({ relPath, locale: match[1], fm });
    if (match[1] === "pl") {
      plAuthors.set(match[2], fm.author);
    }
    if (fm.draft === true) {
      drafts.add(`${match[1]}/${match[2]}`);
    }
  }

  for (const { relPath, locale, fm } of posts) {
    if (fm.draft !== undefined && typeof fm.draft !== "boolean") {
      addError(relPath, "draft must be true or false");
    }
    if (fm.draft !== true) {
      for (const [target, slug] of Object.entries(fm.translations ?? {})) {
        if (drafts.has(`${target}/${String(slug)}`)) {
          addError(
            relPath,
            `translations.${target} "${String(slug)}" is a draft but this post is not`,
          );
        }
      }
    }
    if (fm.basedOn !== undefined) {
      const basedOn = fm.basedOn as Record<string, unknown> | null;
      if (
        typeof basedOn !== "object" ||
        basedOn === null ||
        Array.isArray(basedOn) ||
        !isNonEmptyString(basedOn.title) ||
        !isHttpUrl(basedOn.url) ||
        Object.keys(basedOn).length !== 2
      ) {
        addError(relPath, "basedOn must be { title: <text>, url: <http(s) URL> }");
      }
    }
    if (fm.author !== undefined) {
      const slug = fm.author;
      const author = typeof slug === "string" ? authors.get(slug) : undefined;
      if (!author) {
        addError(relPath, `author "${String(slug)}" not found in apps/web/content/authors`);
      } else if (author.draft === true && fm.draft !== true) {
        addError(relPath, `author "${String(slug)}" is a draft but this post is not`);
      }
    }
    if (locale !== "pl") {
      const translations = fm.translations as Record<string, string> | undefined;
      const plAuthor = translations?.pl ? plAuthors.get(translations.pl) : undefined;
      if (plAuthor !== fm.author) {
        addError(
          relPath,
          `author ${JSON.stringify(fm.author)} differs from the PL source (${JSON.stringify(plAuthor)})`,
        );
      }
    }
  }
}

// `<ExpertComment author="slug" date="YYYY-MM-DD">` must name an existing author and carry a real
// date. A published file may not use a draft author: the comment would render nothing in
// production. Every translation carries the same comments as its PL source, in the same order.
function validateExpertComments() {
  console.log("🔍 Checking expert comments...\n");

  const authors = readProfiles("apps/web/content/authors");

  const commentKeys = (path: string) =>
    parseExpertComments(matter(readFileSync(path, "utf-8")).content)
      .map(({ author, date }) => `${author} ${date}`)
      .join(", ");
  for (const file of getFiles("apps/web/content/pl", /\.mdx$/)) {
    const [, section] = file.match(/\/pl\/(blog|guides)\//) ?? [];
    if (!section) {
      continue;
    }
    const { translations } = parseFrontmatter(readFileSync(file, "utf-8"), file);
    for (const [locale, slug] of Object.entries((translations ?? {}) as Record<string, string>)) {
      const path = join("apps/web/content", locale, section, `${slug}.mdx`);
      // A missing translation file is reported by the translations check.
      if (locale !== "pl" && existsSync(path) && commentKeys(path) !== commentKeys(file)) {
        addError(path, "ExpertComments (author and date) differ from the PL source");
      }
    }
  }

  for (const file of getFiles("apps/web/content", /\.mdx$/)) {
    const relPath = relative(process.cwd(), file);
    const raw = readFileSync(file, "utf-8");
    if (!raw.includes("<ExpertComment")) {
      continue;
    }
    let isDraftFile = false;
    let body = raw;
    try {
      const parsed = matter(raw);
      isDraftFile = parsed.data.draft === true;
      body = parsed.content;
    } catch {
      // invalid frontmatter is reported elsewhere; check the whole file
    }

    for (const { author, date } of parseExpertComments(body)) {
      if (!author) {
        addError(relPath, 'ExpertComment needs author="<author slug>" (a plain string)');
      } else if (!authors.has(author)) {
        addError(relPath, `ExpertComment author "${author}" not found in apps/web/content/authors`);
      } else if (authors.get(author)?.draft === true && !isDraftFile) {
        addError(relPath, `ExpertComment author "${author}" is a draft but this file is not`);
      }
      if (!date || !isValidIsoDay(date)) {
        addError(
          relPath,
          `ExpertComment needs date="YYYY-MM-DD" naming a real day (got ${JSON.stringify(date)})`,
        );
      }
    }
  }
}

// Validator reference pages (one per issue code) have no topic and no locale fallback: each file
// must describe itself accurately, list the issue codes it explains and map to itself in
// `translations` so hreflang alternates include the page's own locale.
function validateValidatorPages() {
  console.log("🔍 Checking validator reference pages...\n");

  for (const file of getFiles("apps/web/content", /\.mdx$/)) {
    const match = file.match(/\/content\/(\w+)\/validator\/([^/]+)\.mdx$/);
    if (!match) {
      continue;
    }
    const [, locale, slug] = match;
    const relPath = relative(process.cwd(), file);
    const raw = readFileSync(file, "utf-8");
    const frontmatter = parseFrontmatter(raw, relPath);

    if (frontmatter.section !== "validator") {
      addError(relPath, 'section must be "validator"');
    }
    if (frontmatter.locale !== locale) {
      addError(relPath, `locale must be "${locale}" (matches the directory)`);
    }
    if (frontmatter.slug !== slug) {
      addError(relPath, `slug must be "${slug}" (matches the file name)`);
    }

    const codes = frontmatter.codes;
    if (
      !Array.isArray(codes) ||
      codes.length === 0 ||
      !codes.every((c) => typeof c === "string" && /^[A-Z0-9_]+$/.test(c))
    ) {
      addError(relPath, "codes must be a non-empty list of issue codes (e.g. UNEXPECTED_ELEMENT)");
    }

    // Anchors deep-link INVALID_ELEMENT_VALUE-style issues to a section; ids are per file because
    // headings are translated, so each must match a heading as the page renders it.
    // Malformed YAML was already reported by parseFrontmatter; skip the body then.
    let body = "";
    try {
      body = matter(raw).content;
    } catch {
      // reported above
    }
    const headingIds = extractHeadings(body).map((h) => h.id);
    const pageCodes = Array.isArray(codes) ? codes.filter((c) => typeof c === "string") : [];
    for (const problem of checkIssueAnchors(frontmatter.anchors, pageCodes, headingIds)) {
      addError(relPath, problem);
    }

    const translations = frontmatter.translations as Record<string, string> | undefined;
    if (!translations) {
      addError(relPath, "Validator page missing translations mapping for hreflang alternates");
    } else if (translations[locale] !== slug) {
      addError(relPath, `translations.${locale} must point at the page itself ("${slug}")`);
    }
  }
}

// Check page components for proper metadata generation
function validatePageComponents() {
  console.log("🔍 Checking page components for SEO metadata...\n");

  const pageFiles = getFiles("apps/web/src/app", /page\.tsx$/);

  for (const file of pageFiles) {
    const content = readFileSync(file, "utf-8");
    const relPath = relative(process.cwd(), file);

    // Check if generateMetadata function exists
    if (!content.includes("generateMetadata")) {
      // Some pages might not need it (like dynamic routes)
      // The [...rest] catch-all only calls notFound(), so it has no metadata to set.
      if (!file.includes("[slug]") && !file.includes("[...rest]")) {
        addError(relPath, "Missing generateMetadata function");
      }
      continue;
    }

    // Check for canonical URL implementation
    if (!content.includes("canonical")) {
      addError(relPath, "generateMetadata doesn't set canonical URL");
    }

    // Check for alternates/languages (hreflang)
    if (!content.includes("alternates") && !file.includes("[slug]")) {
      addError(relPath, "generateMetadata doesn't set hreflang alternates");
    }

    // Check that canonical URLs use proper locale logic
    if (content.includes("canonical:") && !content.includes('locale === "pl"')) {
      if (!file.includes("[slug]")) {
        addError(
          relPath,
          "Canonical URL doesn't properly handle locale prefix (Polish should have no prefix)",
        );
      }
    }
  }
}

// Check for SEO-related files
function checkSEOFiles() {
  console.log("🔍 Checking SEO-related files...\n");

  // Check for sitemap
  try {
    readFileSync("apps/web/src/app/sitemap.ts", "utf-8");
    console.log("✅ sitemap.ts found");
  } catch {
    addError("apps/web/src/app/sitemap.ts", "Missing sitemap.ts configuration");
  }

  // Check for robots.txt
  try {
    readFileSync("apps/web/src/app/robots.ts", "utf-8");
    console.log("✅ robots.ts found");
  } catch {
    addError("apps/web/src/app/robots.ts", "Missing robots.ts configuration");
  }
}

// Check internal links in MDX bodies: no /pl prefix, locale prefix matches the file, and
// blog/guides/docs/faq targets exist in that locale.
function validateInternalLinks() {
  console.log("🔍 Checking internal links in content...\n");

  const contentRoot = "apps/web/content";
  const profileLinks: Record<string, Map<string, Record<string, unknown>> | undefined> = {
    autorzy: readProfiles("apps/web/content/authors"),
    biura: readProfiles("apps/web/content/offices"),
  };
  const staticRoutes = new Set([
    "",
    "/validator",
    "/czy-musze-ksef",
    "/dla-ksiegowych",
    "/podglad",
    "/waluty",
    "/terminy",
    "/asystent-ai",
    "/privacy",
    "/terms",
  ]);
  const sections = ["blog", "guides", "docs", "faq", "validator"];
  const locales = ["pl", "en", "uk"];
  const slugsFor = (locale: string, section: string): Set<string> => {
    const dir = join(contentRoot, locale, section);
    return new Set(
      existsSync(dir)
        ? readdirSync(dir)
            .filter((f) => f.endsWith(".mdx"))
            .map((f) => f.replace(/\.mdx$/, ""))
        : [],
    );
  };

  for (const file of getFiles(contentRoot, /\.mdx$/)) {
    const relPath = relative(process.cwd(), file);
    const fileLocale = relPath.split("/")[3];
    // Ignore fenced code blocks and inline code: they show example links, not real ones.
    const parsed = matter(readFileSync(file, "utf-8"));
    const isDraftFile = parsed.data.draft === true;
    const body = parsed.content
      .replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[^\n]*$/gm, "")
      .replace(/`[^`\n]*`/g, "");
    const targets = [
      ...[...body.matchAll(/\]\((\/[^)\s]*)[^)]*\)/g)].map((m) => m[1]),
      ...[...body.matchAll(/^[ \t]{0,3}\[[^\]]+\]:[ \t]*(\/\S*)/gm)].map((m) => m[1]),
      ...[...body.matchAll(/href=["'](\/[^"']*)["']/g)].map((m) => m[1]),
    ];

    for (const target of targets) {
      const path = target.split(/[?#]/)[0].replace(/\/$/, "");
      const first = path.split("/")[1];
      if (first === "pl") {
        addError(relPath, `Internal link "${target}" uses a /pl prefix (Polish has no prefix)`);
        continue;
      }
      const linkLocale = locales.includes(first) ? first : "pl";
      const rest = locales.includes(first) ? path.slice(first.length + 1) : path;
      const [, section, slug, ...extra] = rest.split("/");

      const profiles = profileLinks[section];
      if (profiles) {
        // Profile pages exist in every locale, so only the slug and the locale can be wrong.
        const profile = slug ? profiles.get(slug) : undefined;
        if (!profile || extra.length > 0) {
          addError(relPath, `Internal link "${target}" points to a profile that does not exist`);
        } else if (profile.draft === true && !isDraftFile) {
          addError(relPath, `Internal link "${target}" points to a draft profile`);
        } else if (linkLocale !== fileLocale) {
          addError(
            relPath,
            `Internal link "${target}" points to the ${linkLocale} locale from a ${fileLocale} file`,
          );
        }
      } else if (sections.includes(section) && slug) {
        // Content link. Cross-locale links are fine only when deliberate: the file's own locale
        // lacks the slug (e.g. a UK article linking to a Polish-only article).
        const inLinkLocale = slugsFor(linkLocale, section).has(slug);
        if (extra.length > 0 || !inLinkLocale) {
          addError(
            relPath,
            `Internal link "${target}" points to a ${section} slug that does not exist in ${linkLocale}`,
          );
        } else if (linkLocale !== fileLocale && slugsFor(fileLocale, section).has(slug)) {
          addError(
            relPath,
            `Internal link "${target}" points to the ${linkLocale} locale from a ${fileLocale} file`,
          );
        }
      } else if (linkLocale !== fileLocale) {
        addError(
          relPath,
          `Internal link "${target}" points to the ${linkLocale} locale from a ${fileLocale} file`,
        );
      } else if (
        !staticRoutes.has(rest) &&
        !sections.includes(section) &&
        !rest.startsWith("/api") &&
        !/\.\w+$/.test(rest)
      ) {
        addError(relPath, `Internal link "${target}" does not match any known route`);
      }
    }
  }
}

// Main validation
function main() {
  console.log("🚀 Starting SEO validation...\n");
  console.log(`${"=".repeat(60)}\n`);

  validateContentFiles();
  validateTranslationCrossReferences();
  validateDiscoveryFrontmatter();
  validateAuthorsAndOffices();
  validateExpertComments();
  validateInternalLinks();
  validateValidatorPages();
  validatePageComponents();
  checkSEOFiles();

  // Report results
  console.log(`\n${"=".repeat(60)}`);

  if (errors.length === 0) {
    console.log("\n✅ All SEO checks passed!\n");
    process.exit(0);
  } else {
    console.log(`\n❌ Found ${errors.length} file(s) with SEO issues:\n`);

    for (const { file, errors: fileErrors } of errors) {
      console.log(`\n📄 ${file}:`);
      for (const error of fileErrors) {
        console.log(`   ⚠️  ${error}`);
      }
    }

    console.log("\n");
    console.log("💡 Tips:");
    console.log("   - Remove hardcoded canonical URLs from MDX frontmatter");
    console.log("   - Ensure all pages have generateMetadata with canonical and alternates");
    console.log("   - Use locale === 'pl' check for canonical URL generation");
    console.log("   - Keep meta descriptions under 160 characters");
    console.log(
      "   - Give every blog post and guide a topic from the list in apps/web/src/lib/topics.ts",
    );
    console.log("\n");

    process.exit(1);
  }
}

main();
