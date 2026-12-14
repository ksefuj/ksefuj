#!/usr/bin/env tsx
/* eslint-disable no-console */
/**
 * Official source freshness check
 *
 * The knowledge base (docs/knowledge-base/briefs/, packages/validator/docs/) is extracted from
 * Ministry of Finance documents and pages. MF republishes documents under a new date in the file
 * name (and at a new /media/<id>/ path), so a cited edition can silently become outdated. This
 * script fetches the tracked official sources, compares them with the state committed in
 * docs/knowledge-base/sources.json and prints a Markdown report: new/replaced/removed/changed
 * documents, changed pages (with a diff), new legal acts, GitHub file updates, and the repo files
 * that still cite outdated documents.
 *
 * Usage:
 *   pnpm check:sources                     # fetch everything, print the report
 *   pnpm check:sources --json report.json  # also write the report as JSON
 *   pnpm check:sources --update            # accept the fetched state into sources.json
 *   pnpm check:sources --offline           # stale-citations scan against the stored state only
 *   pnpm check:sources --only <source-id>  # check one source (debugging)
 *
 * Exit codes: 0 nothing changed, 2 changes or stale citations found, 1 script error.
 * With --update the changes are accepted, so only stale citations keep the exit code at 2.
 *
 * Optional GITHUB_TOKEN env var raises the GitHub API rate limit.
 */

import { createHash } from "crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "fs";
import { dirname, join, relative } from "path";
import { fileURLToPath } from "url";
import {
  actsAbove,
  applyMarkers,
  canonicalUrl,
  containsBareFileName,
  DEFAULT_ELI_TITLE_PATTERN,
  diffListing,
  type DocumentState,
  type EliAct,
  eliActUrl,
  type EliSource,
  extractDocumentLinks,
  extractMarkdownHeadings,
  fileNameKey,
  findMediaCitations,
  type GithubSource,
  type HashSource,
  type IgnoredCitation,
  type ListingDiff,
  listingHasChanges,
  type ListingSource,
  matchesEliTitle,
  normalizeHtml,
  type PageSource,
  parseEdition,
  resolveReplacement,
  type RetiredDocument,
  type Source,
  type SourcesFile,
  unifiedDiff,
} from "./lib/sources";

const currentDirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(currentDirname, "..");
const sourcesPath = join(rootDir, "docs/knowledge-base/sources.json");
const textDir = join(rootDir, "docs/knowledge-base/sources-text");

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const TIMEOUT_MS = 30_000;
const RETRIES = 2;
const DELAY_MS = 400;
const DIFF_MAX_LINES = 60;

/** Directories and files scanned for citations of official documents (relative to the repo root). */
const CITATION_ROOTS = [
  "apps/web/content",
  "docs",
  "packages/validator/docs",
  ".claude/skills",
  "CLAUDE.md",
];
const CITATION_EXTENSIONS = new Set([
  ".md",
  ".mdx",
  ".txt",
  ".json",
  ".yml",
  ".yaml",
  ".ts",
  ".tsx",
]);
/** State files contain every tracked URL by design; they are not citations. */
const CITATION_EXCLUDES = [
  "docs/knowledge-base/sources.json",
  "docs/knowledge-base/sources-text/",
  // History log: cites old editions on purpose.
  "docs/knowledge-base/CHANGELOG.md",
];

// ---------------------------------------------------------------------------
// Report types
// ---------------------------------------------------------------------------

interface NewAct {
  year: number;
  pos: number;
  title: string;
  url: string;
}

interface SourceReport {
  id: string;
  kind: Source["kind"];
  url: string;
  changed: boolean;
  /** No stored baseline yet: the fetched state is new. */
  baseline: boolean;
  error: string | null;
  warnings: string[];
  listing?: ListingDiff;
  page?: { diff: string; oldLength: number | null; newLength: number };
  github?: {
    oldCommit: string | null;
    newCommit: string;
    oldHeading: string | null;
    newHeading: string | null;
    newVersion: string | null;
    commitMessage: string;
    commitUrl: string;
  };
  eli?: { newActs: NewAct[]; otherNewCount: number };
  hash?: { oldSha: string | null; newSha: string };
}

interface CitationFile {
  file: string;
  lines: number[];
}

interface StaleCitation {
  url: string;
  reason: "replaced" | "removed" | "unlisted";
  edition: string | null;
  replacedBy: { url: string; edition: string | null } | null;
  files: CitationFile[];
}

interface Report {
  generatedAt: string;
  offline: boolean;
  changed: boolean;
  sources: SourceReport[];
  staleCitations: StaleCitation[];
  /** Outdated citations skipped through `ignoreCitations` in sources.json (count only). */
  ignoredCitations: number;
}

interface CheckOutcome {
  report: SourceReport;
  /** Source with the fetched state merged in (equal to the input when unreachable). */
  next: Source;
  /** Normalized page text to persist with --update. */
  pageText?: string;
}

// ---------------------------------------------------------------------------
// HTTP
// ---------------------------------------------------------------------------

type FetchInit = NonNullable<Parameters<typeof fetch>[1]>;

let lastRequestAt = 0;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(url: string, init: FetchInit = {}): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    const wait = lastRequestAt + DELAY_MS - Date.now();
    if (wait > 0) {
      await sleep(wait);
    }
    if (attempt > 0) {
      await sleep(1500 * attempt);
    }
    try {
      const response = await fetch(url, {
        ...init,
        headers: { "User-Agent": USER_AGENT, "Accept-Language": "pl,en;q=0.8", ...init.headers },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        redirect: "follow",
      });
      lastRequestAt = Date.now();
      if (response.status >= 500 || response.status === 429) {
        lastError = new Error(`HTTP ${response.status}`);
        continue;
      }
      return response;
    } catch (error) {
      lastRequestAt = Date.now();
      lastError = error;
    }
  }
  throw new Error(`${describeError(lastError)} (${url})`);
}

function describeError(error: unknown): string {
  if (error instanceof Error) {
    const cause = (error as Error & { cause?: unknown }).cause;
    return cause instanceof Error ? `${error.message}: ${cause.message}` : error.message;
  }
  return String(error);
}

async function getText(url: string, init: FetchInit = {}): Promise<string> {
  const response = await request(url, init);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} (${url})`);
  }
  return response.text();
}

function sha256(data: Uint8Array | string): string {
  return createHash("sha256").update(data).digest("hex");
}

// ---------------------------------------------------------------------------
// Per-kind checks
// ---------------------------------------------------------------------------

function emptyReport(source: Source, url: string): SourceReport {
  return {
    id: source.id,
    kind: source.kind,
    url,
    changed: false,
    baseline: false,
    error: null,
    warnings: [],
  };
}

function failed(source: Source, url: string, error: unknown): CheckOutcome {
  return { report: { ...emptyReport(source, url), error: describeError(error) }, next: source };
}

async function checkListing(source: ListingSource, now: string): Promise<CheckOutcome> {
  const report = emptyReport(source, source.url);
  let html: string;
  try {
    html = await getText(source.url);
  } catch (error) {
    return failed(source, source.url, error);
  }

  const previous = source.documents ?? {};
  const links = extractDocumentLinks(html, source.url);
  if (links.length === 0) {
    return failed(
      source,
      source.url,
      "no document links found on the page (layout change or block page?)",
    );
  }

  const current: Record<string, DocumentState> = {};
  for (const link of links) {
    const old = previous[link.url];
    try {
      current[link.url] = await checkDocument(link.url, link.text, old, now);
    } catch (error) {
      report.warnings.push(`could not fetch ${link.url}: ${describeError(error)}`);
      if (old) {
        current[link.url] = old;
      }
    }
  }

  const diff = diffListing(previous, current);
  report.listing = diff;
  report.baseline = source.documents === undefined;
  report.changed = report.baseline || listingHasChanges(diff);

  const retired: Record<string, RetiredDocument> = { ...(source.retired ?? {}) };
  for (const { old, new: replacement } of diff.replaced) {
    retired[old.url] = retire(old, replacement.url, now);
  }
  for (const old of diff.removed) {
    retired[old.url] = retire(old, null, now);
  }
  for (const url of Object.keys(current)) {
    delete retired[url];
  }

  const next: ListingSource = {
    ...source,
    checkedAt: now,
    documents: sortRecord(current),
    retired: sortRecord(retired),
  };
  return { report, next };
}

function retire(doc: DocumentState, replacedBy: string | null, now: string): RetiredDocument {
  return {
    url: doc.url,
    text: doc.text,
    edition: doc.edition,
    retiredAt: now,
    replacedBy,
  };
}

function sortRecord<T>(record: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(record).sort(([a], [b]) => a.localeCompare(b)));
}

async function checkDocument(
  url: string,
  text: string,
  old: DocumentState | undefined,
  now: string,
): Promise<DocumentState> {
  const base = {
    url,
    text: text || old?.text || "",
    edition: parseEdition(url),
    firstSeen: old?.firstSeen ?? now,
    checkedAt: now,
  };

  // Cheap path: unchanged validators on a HEAD request mean an unchanged file.
  if (old?.lastModified && old.contentLength !== null) {
    try {
      const head = await request(url, { method: "HEAD" });
      const lastModified = head.headers.get("last-modified");
      const length = numberOrNull(head.headers.get("content-length"));
      if (head.ok && lastModified === old.lastModified && length === old.contentLength) {
        return { ...base, sha256: old.sha256, contentLength: old.contentLength, lastModified };
      }
    } catch {
      // fall through to a full download
    }
  }

  const response = await request(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const body = new Uint8Array(await response.arrayBuffer());
  return {
    ...base,
    sha256: sha256(body),
    contentLength: numberOrNull(response.headers.get("content-length")) ?? body.byteLength,
    lastModified: response.headers.get("last-modified"),
  };
}

function numberOrNull(value: string | null): number | null {
  if (value === null || value === "") {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

async function checkPage(source: PageSource, now: string): Promise<CheckOutcome> {
  const report = emptyReport(source, source.url);
  let html: string;
  try {
    html = await getText(source.url);
  } catch (error) {
    return failed(source, source.url, error);
  }

  const { text, warnings } = applyMarkers(
    normalizeHtml(html),
    source.startMarker,
    source.endMarker,
  );
  report.warnings.push(...warnings);
  const hash = sha256(text);
  const oldText = readStoredText(source.id);
  report.baseline = source.hash === undefined;
  report.changed = report.baseline || source.hash !== hash || warnings.length > 0;
  report.page = {
    diff:
      !report.baseline && oldText !== null
        ? unifiedDiff(oldText, text, { maxLines: DIFF_MAX_LINES })
        : "",
    oldLength: oldText?.length ?? null,
    newLength: text.length,
  };

  const next: PageSource = {
    ...source,
    checkedAt: now,
    hash,
    textLength: text.length,
    changedAt: source.hash === hash ? source.changedAt : now,
  };
  if (next.changedAt === undefined) {
    delete next.changedAt;
  }
  return { report, next, pageText: text };
}

function storedTextPath(id: string): string {
  return join(textDir, `${id}.txt`);
}

function readStoredText(id: string): string | null {
  const path = storedTextPath(id);
  return existsSync(path) ? readFileSync(path, "utf8").replace(/\n$/, "") : null;
}

async function checkGithub(source: GithubSource, now: string): Promise<CheckOutcome> {
  const apiUrl = `https://api.github.com/repos/${source.repo}/commits?path=${encodeURIComponent(
    source.path,
  )}&per_page=1`;
  const fileUrl = `https://github.com/${source.repo}/blob/${source.ref ?? "main"}/${source.path}`;
  const report = emptyReport(source, fileUrl);

  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const commits = JSON.parse(await getText(apiUrl, { headers })) as Array<{
      sha: string;
      commit: { message: string; committer?: { date?: string } };
    }>;
    const latest = commits[0];
    if (!latest) {
      throw new Error(`no commits found for ${source.path}`);
    }

    const sameCommit = source.commitSha === latest.sha;
    let heading = source.heading ?? null;
    let version = source.version ?? null;
    if (!sameCommit || source.heading === undefined) {
      const raw = await getText(
        `https://raw.githubusercontent.com/${source.repo}/${latest.sha}/${source.path}`,
      );
      ({ heading, version } = extractMarkdownHeadings(raw));
    }

    const message = latest.commit.message.split("\n")[0];
    report.baseline = source.commitSha === undefined;
    report.changed = report.baseline || !sameCommit;
    report.github = {
      oldCommit: source.commitSha ?? null,
      newCommit: latest.sha,
      oldHeading: source.heading ?? null,
      newHeading: heading,
      newVersion: version,
      commitMessage: message,
      commitUrl: `https://github.com/${source.repo}/commit/${latest.sha}`,
    };
    const next: GithubSource = {
      ...source,
      checkedAt: now,
      commitSha: latest.sha,
      commitDate: latest.commit.committer?.date ?? undefined,
      commitMessage: message,
      heading,
      version,
    };
    if (next.commitDate === undefined) {
      delete next.commitDate;
    }
    return { report, next };
  } catch (error) {
    return failed(source, fileUrl, error);
  }
}

async function checkEli(source: EliSource, now: string): Promise<CheckOutcome> {
  const listUrl = `https://api.sejm.gov.pl/eli/acts/${source.publisher}`;
  const report = emptyReport(source, listUrl);
  const pattern = source.titlePattern ?? DEFAULT_ELI_TITLE_PATTERN;
  const stored = source.maxPos ?? {};
  const firstRun = source.maxPos === undefined;
  const thisYear = new Date().getUTCFullYear();
  const years = [thisYear - 1, thisYear, thisYear + 1].filter(
    (year) => year >= thisYear || String(year) in stored,
  );

  const maxPos: Record<string, number> = { ...stored };
  const matching: NewAct[] = [];
  let otherNewCount = 0;

  try {
    for (const year of years) {
      const response = await request(`${listUrl}/${year}`, {
        headers: { Accept: "application/json" },
      });
      if (response.status === 404) {
        continue;
      }
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} (${listUrl}/${year})`);
      }
      const body = (await response.json()) as { items?: EliAct[] };
      const items = body.items ?? [];
      if (items.length === 0) {
        continue;
      }

      const top = Math.max(...items.map((act) => act.pos));
      // First run: silent baseline. Later, a year without stored state starts from zero.
      const known = firstRun ? top : (stored[String(year)] ?? 0);
      for (const act of actsAbove(items, known)) {
        if (matchesEliTitle(act.title, pattern)) {
          matching.push({
            year,
            pos: act.pos,
            title: act.title,
            url: eliActUrl(source.publisher, year, act.pos),
          });
        } else {
          otherNewCount++;
        }
      }
      maxPos[String(year)] = Math.max(top, stored[String(year)] ?? 0);
    }
  } catch (error) {
    return failed(source, listUrl, error);
  }

  report.baseline = firstRun;
  report.changed = matching.length > 0;
  report.eli = { newActs: matching, otherNewCount };
  return { report, next: { ...source, checkedAt: now, maxPos: sortRecord(maxPos) } };
}

async function checkHash(source: HashSource, now: string): Promise<CheckOutcome> {
  const report = emptyReport(source, source.url);
  try {
    const response = await request(source.url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} (${source.url})`);
    }
    const body = new Uint8Array(await response.arrayBuffer());
    const hash = sha256(body);
    report.baseline = source.sha256 === undefined;
    report.changed = report.baseline || source.sha256 !== hash;
    report.hash = { oldSha: source.sha256 ?? null, newSha: hash };
    return {
      report,
      next: {
        ...source,
        checkedAt: now,
        sha256: hash,
        contentLength: numberOrNull(response.headers.get("content-length")) ?? body.byteLength,
        lastModified: response.headers.get("last-modified"),
      },
    };
  } catch (error) {
    return failed(source, source.url, error);
  }
}

async function checkSource(source: Source, now: string): Promise<CheckOutcome> {
  switch (source.kind) {
    case "listing":
      return checkListing(source, now);
    case "page":
      return checkPage(source, now);
    case "github":
      return checkGithub(source, now);
    case "eli":
      return checkEli(source, now);
    case "hash":
      return checkHash(source, now);
  }
}

// ---------------------------------------------------------------------------
// Stale citations
// ---------------------------------------------------------------------------

function* walk(path: string): Generator<string> {
  const stats = statSync(path);
  if (stats.isFile()) {
    yield path;
    return;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".git")) {
      continue;
    }
    yield* walk(join(path, entry.name));
  }
}

function isScannable(relPath: string): boolean {
  if (CITATION_EXCLUDES.some((excluded) => relPath === excluded || relPath.startsWith(excluded))) {
    return false;
  }
  const dot = relPath.lastIndexOf(".");
  return dot !== -1 && CITATION_EXTENSIONS.has(relPath.slice(dot).toLowerCase());
}

function findStaleCitations(
  sources: Source[],
  ignore: IgnoredCitation[],
): { citations: StaleCitation[]; ignored: number } {
  let ignored = 0;
  const isIgnored = (file: string, url: string): boolean =>
    ignore.some(
      (entry) =>
        entry.file === file &&
        (entry.url === undefined || canonicalUrl(entry.url) === canonicalUrl(url)),
    );
  const listed = new Map<string, DocumentState>();
  const retired = new Map<string, RetiredDocument>();
  for (const source of sources) {
    if (source.kind !== "listing") {
      continue;
    }
    for (const doc of Object.values(source.documents ?? {})) {
      listed.set(canonicalUrl(doc.url), doc);
    }
    for (const doc of Object.values(source.retired ?? {})) {
      retired.set(canonicalUrl(doc.url), doc);
    }
  }
  const listedNames = new Set([...listed.values()].map((doc) => fileNameKey(doc.url)));

  const stale = new Map<string, StaleCitation>();
  const ensure = (url: string): StaleCitation => {
    const key = canonicalUrl(url);
    let entry = stale.get(key);
    if (!entry) {
      const retiredDoc = retired.get(key);
      const replacement = resolveReplacement(url, retired, listed);
      let reason: StaleCitation["reason"] = "unlisted";
      if (retiredDoc) {
        reason = retiredDoc.replacedBy ? "replaced" : "removed";
      }
      entry = {
        url,
        reason,
        edition: retiredDoc?.edition ?? parseEdition(url),
        replacedBy: replacement ? { url: replacement.url, edition: replacement.edition } : null,
        files: [],
      };
      stale.set(key, entry);
    }
    return entry;
  };
  const addFile = (entry: StaleCitation, file: string, line: number) => {
    if (isIgnored(file, entry.url)) {
      ignored++;
      return;
    }
    let record = entry.files.find((f) => f.file === file);
    if (!record) {
      record = { file, lines: [] };
      entry.files.push(record);
    }
    if (!record.lines.includes(line)) {
      record.lines.push(line);
    }
  };

  // A retired name that equals a current document's name would match its URL or mentions.
  const retiredNames = [...retired.values()]
    .map((doc) => ({ doc, name: fileNameKey(doc.url) }))
    .filter(({ name }) => name.length >= 8 && !listedNames.has(name));

  for (const root of CITATION_ROOTS) {
    const absolute = join(rootDir, root);
    if (!existsSync(absolute)) {
      continue;
    }
    for (const path of walk(absolute)) {
      const relPath = relative(rootDir, path).split("\\").join("/");
      if (!isScannable(relPath) || statSync(path).size > 5_000_000) {
        continue;
      }
      const content = readFileSync(path, "utf8");

      for (const citation of findMediaCitations(content)) {
        if (!listed.has(canonicalUrl(citation.url))) {
          addFile(ensure(citation.url), relPath, citation.line);
        }
      }
      // Bare file-name mentions of documents that were retired (no URL around them).
      const contentLines = content.split("\n");
      for (const { doc, name } of retiredNames) {
        contentLines.forEach((line, index) => {
          if (containsBareFileName(line, name)) {
            addFile(ensure(doc.url), relPath, index + 1);
          }
        });
      }
    }
  }

  const citations = [...stale.values()]
    .filter((entry) => entry.files.length > 0)
    .sort((a, b) => a.url.localeCompare(b.url));
  return { citations, ignored };
}

// ---------------------------------------------------------------------------
// Markdown rendering
// ---------------------------------------------------------------------------

function docLine(doc: DocumentState): string {
  const edition = doc.edition ? ` (edition ${doc.edition})` : "";
  const label = doc.text ? `${doc.text} - ` : "";
  return `${label}${doc.url}${edition}`;
}

function renderSource(r: SourceReport): string[] {
  const lines: string[] = [];
  lines.push(`### ${r.id} (${r.kind})`, "", r.url, "");
  if (r.baseline) {
    lines.push("No stored baseline yet (recorded by `--update`).", "");
  }
  for (const warning of r.warnings) {
    lines.push(`- Warning: ${warning}`);
  }
  if (r.warnings.length > 0) {
    lines.push("");
  }

  if (r.listing) {
    const { added, replaced, removed, changed } = r.listing;
    if (r.baseline) {
      lines.push(`${added.length + replaced.length} documents found.`, "");
    } else {
      if (added.length > 0) {
        lines.push("**NEW documents**", ...added.map((doc) => `- ${docLine(doc)}`), "");
      }
      if (replaced.length > 0) {
        lines.push(
          "**REPLACED documents**",
          ...replaced.map(
            ({ old, new: next }) =>
              `- ${next.text || old.text}: ${old.edition ?? "no edition"} -> ${next.edition ?? "no edition"}\n  - old: ${old.url}\n  - new: ${next.url}`,
          ),
          "",
        );
      }
      if (removed.length > 0) {
        lines.push("**REMOVED documents**", ...removed.map((doc) => `- ${docLine(doc)}`), "");
      }
      if (changed.length > 0) {
        lines.push(
          "**CHANGED documents** (same URL, different content)",
          ...changed.map(
            ({ old, new: next }) =>
              `- ${docLine(next)}\n  - sha256 ${old.sha256.slice(0, 12)} -> ${next.sha256.slice(0, 12)}, last-modified ${old.lastModified ?? "?"} -> ${next.lastModified ?? "?"}`,
          ),
          "",
        );
      }
    }
  }

  if (r.page && !r.baseline) {
    lines.push(`Page text changed (${r.page.oldLength ?? "?"} -> ${r.page.newLength} chars).`, "");
    if (r.page.diff) {
      lines.push("```diff", r.page.diff, "```", "");
    } else {
      lines.push("No stored text to diff against (run `--update` to store it).", "");
    }
  } else if (r.page) {
    lines.push(`Normalized text: ${r.page.newLength} chars.`, "");
  }

  if (r.github) {
    const g = r.github;
    lines.push(
      `- Latest commit: [${g.newCommit.slice(0, 10)}](${g.commitUrl}) "${g.commitMessage}"${
        g.oldCommit ? ` (was ${g.oldCommit.slice(0, 10)})` : ""
      }`,
      `- First \`##\` heading: ${g.newHeading ?? "none"}${
        g.oldHeading !== null && g.oldHeading !== g.newHeading ? ` (was: ${g.oldHeading})` : ""
      }`,
      `- Latest version heading: ${g.newVersion ?? "none"}`,
      "",
    );
  }

  if (r.eli) {
    if (r.baseline) {
      lines.push(
        "Baseline recorded for the current year(s); new acts are reported from the next run.",
        "",
      );
    } else {
      for (const act of r.eli.newActs) {
        lines.push(`- Dz.U. ${act.year} poz. ${act.pos}: ${act.title} (${act.url})`);
      }
      if (r.eli.newActs.length > 0) {
        lines.push("");
      }
      if (r.eli.otherNewCount > 0) {
        lines.push(`${r.eli.otherNewCount} other new acts did not match the topic filter.`, "");
      }
    }
  }

  if (r.hash) {
    lines.push(
      r.hash.oldSha
        ? `sha256 ${r.hash.oldSha.slice(0, 12)} -> ${r.hash.newSha.slice(0, 12)}`
        : `sha256 ${r.hash.newSha.slice(0, 12)} (baseline)`,
      "",
    );
  }
  return lines;
}

function renderMarkdown(report: Report): string {
  const lines: string[] = ["# Official sources report", ""];
  lines.push(
    `Generated ${report.generatedAt}${report.offline ? " (offline: stale-citations scan only)" : ""}.`,
    "",
  );

  const changed = report.sources.filter((s) => s.changed && !s.error);
  const unreachable = report.sources.filter((s) => s.error);
  const quiet = report.sources.filter((s) => !s.changed && !s.error);

  if (!report.offline) {
    lines.push("## Changes", "");
    if (changed.length === 0) {
      lines.push("No changes in the tracked sources.", "");
    }
    for (const r of changed) {
      lines.push(...renderSource(r));
    }

    if (unreachable.length > 0) {
      lines.push("## Unreachable sources", "");
      for (const r of unreachable) {
        lines.push(`- ${r.id}: ${r.error} (${r.url})`);
      }
      lines.push("");
    }
    const warned = quiet.filter((s) => s.warnings.length > 0);
    for (const r of warned) {
      for (const warning of r.warnings) {
        lines.push(`- Warning (${r.id}): ${warning}`);
      }
    }
    if (warned.length > 0) {
      lines.push("");
    }
    if (quiet.length > 0) {
      lines.push(`Unchanged: ${quiet.map((s) => s.id).join(", ")}.`, "");
    }
  }

  lines.push("## Stale citations", "");
  if (report.staleCitations.length === 0) {
    lines.push(
      "No repo file cites a ksef.podatki.gov.pl/media document outside the current listing.",
      "",
    );
  } else {
    lines.push(
      "Files citing documents that are not on the current downloads listing. Re-check each cited fact in the new edition before replacing the citation.",
      "",
    );
    for (const c of report.staleCitations) {
      lines.push(`- ${c.url}`);
      lines.push(
        `  - ${c.reason}${c.edition ? `, edition ${c.edition}` : ""}${
          c.replacedBy
            ? `; current: ${c.replacedBy.url}${c.replacedBy.edition ? ` (edition ${c.replacedBy.edition})` : ""}`
            : "; no current edition found by file name"
        }`,
      );
      for (const f of c.files) {
        lines.push(`  - ${f.file}:${f.lines.sort((a, b) => a - b).join(",")}`);
      }
    }
    lines.push("");
  }
  if (report.ignoredCitations > 0) {
    lines.push(
      `${report.ignoredCitations} outdated citations ignored (\`ignoreCitations\` in sources.json).`,
      "",
    );
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

interface Args {
  json: string | null;
  update: boolean;
  offline: boolean;
  only: string | null;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { json: null, update: false, offline: false, only: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--json") {
      args.json = argv[++i] ?? fail("--json needs a path");
    } else if (arg === "--only") {
      args.only = argv[++i] ?? fail("--only needs a source id");
    } else if (arg === "--update") {
      args.update = true;
    } else if (arg === "--offline") {
      args.offline = true;
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }
  if (args.update && args.offline) {
    fail("--update and --offline cannot be combined");
  }
  return args;
}

function fail(message: string): never {
  throw new Error(message);
}

function loadSources(): SourcesFile {
  if (!existsSync(sourcesPath)) {
    fail(`missing ${relative(rootDir, sourcesPath)}`);
  }
  const parsed = JSON.parse(readFileSync(sourcesPath, "utf8")) as SourcesFile;
  if (parsed.version !== 1 || !Array.isArray(parsed.sources)) {
    fail("unsupported sources.json format");
  }
  return parsed;
}

async function main(): Promise<number> {
  const args = parseArgs(process.argv.slice(2));
  const file = loadSources();
  const now = new Date().toISOString();

  const outcomes: CheckOutcome[] = [];
  if (!args.offline) {
    for (const source of file.sources) {
      if (args.only && source.id !== args.only) {
        continue;
      }
      console.error(`Checking ${source.id} (${source.kind})...`);
      outcomes.push(await checkSource(source, now));
    }
  }

  const nextSources = file.sources.map(
    (source) => outcomes.find((o) => o.next.id === source.id)?.next ?? source,
  );
  const stale = findStaleCitations(nextSources, file.ignoreCitations ?? []);
  const report: Report = {
    generatedAt: now,
    offline: args.offline,
    changed: outcomes.some((o) => o.report.changed && !o.report.error),
    sources: outcomes.map((o) => o.report),
    staleCitations: stale.citations,
    ignoredCitations: stale.ignored,
  };

  if (args.update) {
    for (const outcome of outcomes) {
      if (outcome.pageText !== undefined && !outcome.report.error) {
        mkdirSync(textDir, { recursive: true });
        writeFileSync(storedTextPath(outcome.next.id), `${outcome.pageText}\n`);
      }
    }
    writeFileSync(sourcesPath, `${JSON.stringify({ ...file, sources: nextSources }, null, 2)}\n`);
    console.error(`Updated ${relative(rootDir, sourcesPath)}`);
  }

  if (args.json) {
    writeFileSync(args.json, `${JSON.stringify(report, null, 2)}\n`);
  }
  console.log(renderMarkdown(report));

  const pending = report.changed && !args.update;
  return pending || report.staleCitations.length > 0 ? 2 : 0;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error) => {
    console.error(`check-sources failed: ${describeError(error)}`);
    process.exit(1);
  },
);
