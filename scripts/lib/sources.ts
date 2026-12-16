/**
 * Pure logic for the official-source freshness check (scripts/check-sources.ts).
 *
 * Everything here is deterministic and free of network or filesystem access so
 * it can be unit tested: edition parsing, stem matching, HTML normalization,
 * link extraction and state diffing.
 */

// ---------------------------------------------------------------------------
// Types (shape of docs/knowledge-base/sources.json)
// ---------------------------------------------------------------------------

export interface DocumentState {
  url: string;
  text: string;
  edition: string | null;
  sha256: string;
  contentLength: number | null;
  lastModified: string | null;
  firstSeen: string;
  checkedAt: string;
}

export interface RetiredDocument {
  url: string;
  text: string;
  edition: string | null;
  retiredAt: string;
  replacedBy: string | null;
}

export interface ListingSource {
  id: string;
  kind: "listing";
  url: string;
  checkedAt?: string;
  documents?: Record<string, DocumentState>;
  retired?: Record<string, RetiredDocument>;
}

export interface PageSource {
  id: string;
  kind: "page";
  url: string;
  startMarker?: string;
  endMarker?: string;
  checkedAt?: string;
  hash?: string;
  textLength?: number;
  changedAt?: string;
}

export interface GithubSource {
  id: string;
  kind: "github";
  repo: string;
  path: string;
  ref?: string;
  checkedAt?: string;
  commitSha?: string;
  commitDate?: string;
  commitMessage?: string;
  heading?: string | null;
  version?: string | null;
}

export interface EliSource {
  id: string;
  kind: "eli";
  publisher: string;
  titlePattern?: string;
  checkedAt?: string;
  maxPos?: Record<string, number>;
}

export interface HashSource {
  id: string;
  kind: "hash";
  url: string;
  checkedAt?: string;
  sha256?: string;
  contentLength?: number | null;
  lastModified?: string | null;
}

export type Source = ListingSource | PageSource | GithubSource | EliSource | HashSource;

/** A deliberate citation of an outdated document (history logs, edition comparisons). */
export interface IgnoredCitation {
  /** Repo-relative path of the citing file. */
  file: string;
  /** Cited URL; omit to ignore every outdated citation in the file. */
  url?: string;
  reason: string;
}

export interface SourcesFile {
  version: 1;
  ignoreCitations?: IgnoredCitation[];
  sources: Source[];
}

/** Default title filter for newly published legal acts. */
export const DEFAULT_ELI_TITLE_PATTERN =
  "towarów i usług|VAT|KSeF|e-Faktur|faktur|ubezpieczeń społecznych|podatku dochodowym|ryczałt|działalności gospodarczej|CEIDG";

export const DOCUMENT_EXTENSIONS = [".pdf", ".xsd", ".xlsx", ".docx", ".zip"] as const;

// ---------------------------------------------------------------------------
// Edition and stem parsing
// ---------------------------------------------------------------------------

function fileNameOf(urlOrPath: string): string {
  let path = urlOrPath;
  try {
    path = new URL(urlOrPath, "https://placeholder.invalid/").pathname;
  } catch {
    // keep the raw value
  }
  const last = path.split("/").filter(Boolean).pop() ?? "";
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
}

function isValidDdMmYyyy(token: string): boolean {
  const day = Number(token.slice(0, 2));
  const month = Number(token.slice(2, 4));
  const year = Number(token.slice(4, 8));
  return day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 2000 && year <= 2100;
}

const DATE_TOKEN = /(?<![0-9])(\d{8})(?![0-9])/g;
// vNN, v1.1, v1-1 delimited by separators; deliberately not "v012026" (month + year).
const VERSION_TOKEN = /(?<=^|[-_ .])v(\d{1,3}(?:[.-]\d{1,2}(?=[-_.]|$))?)(?=[-_.]|$)/gi;

/**
 * Edition of a document parsed from its file name: an ISO date for a DDMMYYYY
 * token (06112026 -> 2026-11-06), a version for vNN / v1.1 tokens, both joined
 * with a space when both are present. Null when the name carries neither.
 */
export function parseEdition(urlOrName: string): string | null {
  const name = fileNameOf(urlOrName).replace(/\.[A-Za-z0-9]+$/, "");
  const parts: string[] = [];

  VERSION_TOKEN.lastIndex = 0;
  const version = VERSION_TOKEN.exec(name);
  if (version) {
    parts.push(`v${version[1].replace("-", ".")}`);
  }

  DATE_TOKEN.lastIndex = 0;
  for (const match of name.matchAll(DATE_TOKEN)) {
    if (isValidDdMmYyyy(match[1])) {
      const t = match[1];
      parts.push(`${t.slice(4, 8)}-${t.slice(2, 4)}-${t.slice(0, 2)}`);
      break;
    }
  }

  return parts.length > 0 ? parts.join(" ") : null;
}

/**
 * File-name stem with the date and version tokens removed, extension kept
 * (the same document in two editions has the same stem). Lowercased, with
 * underscores treated as hyphens.
 */
export function stemOf(urlOrName: string): string {
  const full = fileNameOf(urlOrName);
  const extMatch = /\.[A-Za-z0-9]+$/.exec(full);
  const ext = extMatch ? extMatch[0].toLowerCase() : "";
  let name = extMatch ? full.slice(0, -ext.length) : full;
  name = name.toLowerCase();
  name = name.replace(DATE_TOKEN, (token) => (isValidDdMmYyyy(token) ? "" : token));
  name = name.replace(VERSION_TOKEN, "");
  name = name
    .replace(/_/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${name}${ext}`;
}

// ---------------------------------------------------------------------------
// HTML handling
// ---------------------------------------------------------------------------

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  laquo: "«",
  raquo: "»",
  bdquo: "„",
  rdquo: "”",
  ldquo: "“",
  rsquo: "’",
  lsquo: "‘",
  oacute: "ó",
  sect: "§",
  deg: "°",
};

export function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-fA-F]+|#\d+|[A-Za-z][A-Za-z0-9]*);/g, (whole, body: string) => {
    if (body.startsWith("#x") || body.startsWith("#X")) {
      const code = parseInt(body.slice(2), 16);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    if (body.startsWith("#")) {
      const code = parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    }
    return NAMED_ENTITIES[body] ?? whole;
  });
}

const BLOCK_TAGS =
  "address|article|aside|blockquote|br|dd|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|header|hr|li|main|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul";

/** Strip script/style/nav/etc, tags and collapse whitespace; one text block per line. */
export function normalizeHtml(html: string): string {
  // Source line breaks are layout noise; only block tags separate lines.
  let text = html
    .replace(/\s+/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|nav|svg|template|iframe|select)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(new RegExp(`</?(?:${BLOCK_TAGS})\\b[^>]*>`, "gi"), "\n")
    .replace(/<[^>]+>/g, " ");
  text = decodeEntities(text).replace(/[\u00a0\u200b\ufeff]/g, " ");
  return text
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0)
    .join("\n");
}

export interface MarkerResult {
  text: string;
  warnings: string[];
}

/**
 * Cut normalized text to the main content. The start marker is kept out of the
 * result (content begins after it); the end marker is searched after the start.
 * A marker that is not found is reported as a warning and ignored.
 */
export function applyMarkers(text: string, startMarker?: string, endMarker?: string): MarkerResult {
  const warnings: string[] = [];
  let out = text;
  if (startMarker) {
    const index = out.indexOf(startMarker);
    if (index === -1) {
      warnings.push(`startMarker not found: ${JSON.stringify(startMarker)}`);
    } else {
      out = out.slice(index + startMarker.length);
    }
  }
  if (endMarker) {
    const index = out.indexOf(endMarker);
    if (index === -1) {
      warnings.push(`endMarker not found: ${JSON.stringify(endMarker)}`);
    } else {
      out = out.slice(0, index);
    }
  }
  return { text: out.replace(/^\n+|\n+$/g, ""), warnings };
}

export interface ExtractedLink {
  url: string;
  text: string;
}

export function hasDocumentExtension(url: string): boolean {
  try {
    const pathname = new URL(url).pathname.toLowerCase();
    return DOCUMENT_EXTENSIONS.some((ext) => pathname.endsWith(ext));
  } catch {
    return false;
  }
}

/** Linked documents of a listing page (absolute URLs, deduplicated, first non-empty text wins). */
export function extractDocumentLinks(html: string, baseUrl: string): ExtractedLink[] {
  const found = new Map<string, string>();
  const anchor = /<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a\s*>/gi;
  for (const match of html.matchAll(anchor)) {
    const href = decodeEntities((match[1] ?? match[2] ?? "").trim());
    if (!href) {
      continue;
    }
    let absolute: string;
    try {
      const resolved = new URL(href, baseUrl);
      resolved.hash = "";
      absolute = resolved.href;
    } catch {
      continue;
    }
    if (!hasDocumentExtension(absolute)) {
      continue;
    }
    // Drop the trailing "( PDF , 3,48 MB )" file info the portal appends to link texts.
    const text = normalizeHtml(match[3])
      .replace(/\n/g, " ")
      .replace(/\s*\(\s*[A-Za-z]{3,4}\s*,[^)]*\)\s*$/, "")
      .trim();
    if (!found.has(absolute) || (!found.get(absolute) && text)) {
      found.set(absolute, text);
    }
  }
  return [...found.entries()].map(([url, text]) => ({ url, text }));
}

// ---------------------------------------------------------------------------
// Listing diff
// ---------------------------------------------------------------------------

export interface ReplacedDocument {
  old: DocumentState;
  new: DocumentState;
}

export interface ChangedDocument {
  old: DocumentState;
  new: DocumentState;
}

export interface ListingDiff {
  added: DocumentState[];
  replaced: ReplacedDocument[];
  removed: DocumentState[];
  changed: ChangedDocument[];
}

/**
 * Compare stored and current documents of a listing. A removed document and an
 * added document sharing a stem (same name minus date/version) are paired as a
 * replacement; leftovers are plain additions or removals.
 */
export function diffListing(
  previous: Record<string, DocumentState>,
  current: Record<string, DocumentState>,
): ListingDiff {
  const added = Object.values(current).filter((doc) => !(doc.url in previous));
  const removed = Object.values(previous).filter((doc) => !(doc.url in current));
  const changed: ChangedDocument[] = [];
  for (const doc of Object.values(current)) {
    const old = previous[doc.url];
    if (old && old.sha256 !== doc.sha256) {
      changed.push({ old, new: doc });
    }
  }

  const replaced: ReplacedDocument[] = [];
  const unmatchedAdded: DocumentState[] = [];
  const pool = [...removed];
  for (const doc of added) {
    const stem = stemOf(doc.url);
    const index = pool.findIndex((candidate) => stemOf(candidate.url) === stem);
    if (index === -1) {
      unmatchedAdded.push(doc);
    } else {
      const [old] = pool.splice(index, 1);
      replaced.push({ old, new: doc });
    }
  }
  return { added: unmatchedAdded, replaced, removed: pool, changed };
}

export function listingHasChanges(diff: ListingDiff): boolean {
  return (
    diff.added.length > 0 ||
    diff.replaced.length > 0 ||
    diff.removed.length > 0 ||
    diff.changed.length > 0
  );
}

// ---------------------------------------------------------------------------
// Text diff
// ---------------------------------------------------------------------------

const MAX_DP_CELLS = 4_000_000;

type Op = { type: " " | "-" | "+"; line: string };

function lineOps(a: string[], b: string[]): Op[] | null {
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) {
    start++;
  }
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const midA = a.slice(start, endA);
  const midB = b.slice(start, endB);
  if (midA.length * midB.length > MAX_DP_CELLS) {
    return null;
  }

  const rows = midA.length + 1;
  const cols = midB.length + 1;
  const lcs = new Uint32Array(rows * cols);
  for (let i = midA.length - 1; i >= 0; i--) {
    for (let j = midB.length - 1; j >= 0; j--) {
      lcs[i * cols + j] =
        midA[i] === midB[j]
          ? lcs[(i + 1) * cols + j + 1] + 1
          : Math.max(lcs[(i + 1) * cols + j], lcs[i * cols + j + 1]);
    }
  }

  const ops: Op[] = a.slice(0, start).map((line) => ({ type: " ", line }));
  let i = 0;
  let j = 0;
  while (i < midA.length && j < midB.length) {
    if (midA[i] === midB[j]) {
      ops.push({ type: " ", line: midA[i] });
      i++;
      j++;
    } else if (lcs[(i + 1) * cols + j] >= lcs[i * cols + j + 1]) {
      ops.push({ type: "-", line: midA[i++] });
    } else {
      ops.push({ type: "+", line: midB[j++] });
    }
  }
  while (i < midA.length) {
    ops.push({ type: "-", line: midA[i++] });
  }
  while (j < midB.length) {
    ops.push({ type: "+", line: midB[j++] });
  }
  for (const line of a.slice(endA)) {
    ops.push({ type: " ", line });
  }
  return ops;
}

export interface DiffOptions {
  context?: number;
  maxLines?: number;
}

/**
 * Line-based unified diff (hunks with context, no file headers). Returns an
 * empty string when the texts are equal. Output is truncated to maxLines.
 */
export function unifiedDiff(oldText: string, newText: string, options: DiffOptions = {}): string {
  const context = options.context ?? 2;
  const maxLines = options.maxLines ?? 60;
  if (oldText === newText) {
    return "";
  }
  const a = oldText.split("\n");
  const b = newText.split("\n");
  const ops = lineOps(a, b);
  if (!ops) {
    return `(diff too large to compute: ${a.length} -> ${b.length} lines)`;
  }

  const keep = new Array<boolean>(ops.length).fill(false);
  ops.forEach((op, index) => {
    if (op.type === " ") {
      return;
    }
    for (
      let k = Math.max(0, index - context);
      k <= Math.min(ops.length - 1, index + context);
      k++
    ) {
      keep[k] = true;
    }
  });

  const out: string[] = [];
  let oldLine = 1;
  let newLine = 1;
  let index = 0;
  while (index < ops.length) {
    if (!keep[index]) {
      if (ops[index].type !== "+") {
        oldLine++;
      }
      if (ops[index].type !== "-") {
        newLine++;
      }
      index++;
      continue;
    }
    let end = index;
    while (end < ops.length && keep[end]) {
      end++;
    }
    const hunk = ops.slice(index, end);
    const oldCount = hunk.filter((op) => op.type !== "+").length;
    const newCount = hunk.filter((op) => op.type !== "-").length;
    out.push(`@@ -${oldLine},${oldCount} +${newLine},${newCount} @@`);
    for (const op of hunk) {
      out.push(`${op.type}${op.line}`);
    }
    oldLine += oldCount;
    newLine += newCount;
    index = end;
  }

  if (out.length > maxLines) {
    const hidden = out.length - maxLines;
    return [...out.slice(0, maxLines), `... (${hidden} more diff lines truncated)`].join("\n");
  }
  return out.join("\n");
}

// ---------------------------------------------------------------------------
// Citations
// ---------------------------------------------------------------------------

export const MEDIA_URL_PATTERN =
  /https?:\/\/ksef\.podatki\.gov\.pl\/media\/[A-Za-z0-9]+\/[^\s)"'<>\]\\`|]+/g;

export interface MediaCitation {
  url: string;
  line: number;
}

/** Canonical form used to compare cited and listed URLs. */
export function canonicalUrl(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.hash = "";
    parsed.search = "";
    return `${parsed.protocol}//${parsed.host.toLowerCase()}${decodeURI(parsed.pathname)}`;
  } catch {
    return url;
  }
}

/** All ksef.podatki.gov.pl/media/... URLs in a text, with 1-based line numbers. */
export function findMediaCitations(content: string): MediaCitation[] {
  const citations: MediaCitation[] = [];
  const lines = content.split("\n");
  lines.forEach((line, index) => {
    for (const match of line.matchAll(MEDIA_URL_PATTERN)) {
      const url = match[0].replace(/[.,;:!?*_]+$/, "");
      citations.push({ url, line: index + 1 });
    }
  });
  return citations;
}

/** Lowercased, decoded file name of a URL (last path segment). */
export function fileNameKey(url: string): string {
  return fileNameOf(url).toLowerCase();
}

/**
 * True when a line mentions a document by bare file name, i.e. the name occurs
 * outside any URL (URLs are handled by the URL scan).
 */
export function containsBareFileName(line: string, name: string): boolean {
  return line
    .toLowerCase()
    .replace(/https?:\/\/[^\s)"'<>\]]+/g, " ")
    .includes(name.toLowerCase());
}

/**
 * Follow the replacedBy chain of retired documents (A -> B -> C) until a
 * currently listed URL is reached; cycles end the walk. Falls back to the
 * listed document with the same stem. Returns the canonical URL of the
 * replacement as found in `listed`, or null.
 */
export function resolveReplacement<T>(
  url: string,
  retired: Map<string, { replacedBy: string | null }>,
  listed: Map<string, T>,
): T | null {
  const seen = new Set<string>();
  let key = canonicalUrl(url);
  while (!seen.has(key)) {
    seen.add(key);
    const next = retired.get(key)?.replacedBy;
    if (!next) {
      break;
    }
    key = canonicalUrl(next);
    const hit = listed.get(key);
    if (hit) {
      return hit;
    }
  }
  const stem = stemOf(url);
  for (const [listedUrl, value] of listed) {
    if (stemOf(listedUrl) === stem) {
      return value;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// GitHub and ELI helpers
// ---------------------------------------------------------------------------

export interface MarkdownHeadings {
  heading: string | null;
  version: string | null;
}

/** First `## ` heading and first version heading (`## Wersja 2.11.0`, `### Version 1.2`) of a Markdown file. */
export function extractMarkdownHeadings(markdown: string): MarkdownHeadings {
  let heading: string | null = null;
  let version: string | null = null;
  for (const raw of markdown.split("\n")) {
    const line = raw.trim();
    if (heading === null && /^##\s+\S/.test(line)) {
      heading = line.replace(/^##\s+/, "").trim();
    }
    if (version === null && /^#{2,4}\s+(wersja|version)\b/i.test(line)) {
      version = line.replace(/^#+\s+/, "").trim();
    }
    if (heading !== null && version !== null) {
      break;
    }
  }
  return { heading, version };
}

export interface EliAct {
  pos: number;
  year: number;
  title: string;
  announcementDate?: string;
  type?: string;
}

export function actsAbove(acts: EliAct[], maxPos: number): EliAct[] {
  return acts.filter((act) => act.pos > maxPos).sort((a, b) => a.pos - b.pos);
}

export function matchesEliTitle(
  title: string,
  pattern: string = DEFAULT_ELI_TITLE_PATTERN,
): boolean {
  return new RegExp(pattern, "i").test(title);
}

export function eliActUrl(publisher: string, year: number, pos: number): string {
  return `https://dziennikustaw.gov.pl/${publisher}/${year}/${pos}`;
}
