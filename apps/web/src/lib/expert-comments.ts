/**
 * Finding `<ExpertComment author="slug" date="YYYY-MM-DD">` in MDX source. Pure string work, so
 * the site (profile pages, sitemap) and `pnpm validate:seo` read comments the same way.
 */

export interface ExpertCommentRef {
  /** Value of the `author` attribute; undefined when missing or not a plain string. */
  author?: string;
  /** Value of the `date` attribute; undefined when missing or not a plain string. */
  date?: string;
}

// Opening tag: attribute values may contain ">" inside quotes.
const OPENING_TAG = /<ExpertComment\b((?:[^>"']|"[^"]*"|'[^']*')*)>/g;

function readAttribute(attributes: string, name: string): string | undefined {
  const match = attributes.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`));
  // Returned as written: the component gets the raw value too, so padding must fail validation.
  return match?.[1] ?? match?.[2];
}

/** Code samples show example tags, not real ones. */
function stripCode(source: string): string {
  return source.replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[^\n]*$/gm, "").replace(/`[^`\n]*`/g, "");
}

/** Every `<ExpertComment>` in the source, in document order. */
export function parseExpertComments(source: string): ExpertCommentRef[] {
  return [...stripCode(source).matchAll(OPENING_TAG)].map((match) => ({
    author: readAttribute(match[1], "author"),
    date: readAttribute(match[1], "date"),
  }));
}

/** Slugs of the authors who commented in this source (unique, empty values dropped). */
export function listCommentAuthors(source: string): string[] {
  const slugs = parseExpertComments(source).flatMap((comment) => comment.author || []);
  return [...new Set(slugs)];
}

/** `YYYY-MM-DD` naming a real calendar day (2026-02-31 is rejected). */
export function isValidIsoDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
