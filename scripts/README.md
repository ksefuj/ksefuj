# Scripts

This directory contains utility scripts for maintaining the KSeF validator.

## update-schemas.ts

Updates the XSD schemas from official Polish Ministry of Finance sources.

### Purpose

The KSeF validator uses bundled XSD schemas to avoid CORS issues and ensure offline functionality.
This script downloads the latest schemas from the government servers and updates our local bundle.

### Usage

```bash
# From project root
pnpm update-schemas

# Or directly
tsx scripts/update-schemas.ts
```

### What it does

1. **Downloads** all 4 XSD schemas from `crd.gov.pl`
2. **Compares** with existing schemas and shows change summary (size/line count)
3. **Updates** schema files if changes are detected
4. **Regenerates** `schemas-data.ts` with embedded schemas
5. **Reports** summary of changes and bundle size

### When to run

- **Monthly** - Check for schema updates from Ministry of Finance
- **Before releases** - Ensure latest compliance before publishing
- **When KSeF spec changes** - After official announcements about schema updates

### Output

The script will:

- ✅ Show download progress and file sizes
- 📊 Report whether each schema changed
- 📝 Regenerate the TypeScript bundle file
- 📋 Provide summary and next steps

### Example output

```
🔄 KSeF Schema Update Tool
==========================

📥 Downloading main schema...
   https://crd.gov.pl/wzor/2025/06/25/13775/schemat.xsd
   ✅ Downloaded 178KB
   📊 Modified (+1024 bytes, +15 lines)
   💾 Updated schemat.xsd

📋 Update Summary
=================
✅ Schemas updated successfully!

📌 Next steps:
   1. Review the changes with git diff
   2. Test the validator: cd packages/validator && pnpm build && pnpm test
   3. Commit the updated schemas if tests pass

📦 Total bundle size: 260KB
```

### Error handling

- **Network failures** - Falls back to existing files if download fails
- **Invalid content** - Validates that responses are proper XML
- **Missing dependencies** - Creates directories as needed

### Files updated

- `packages/validator/src/schemas/*.xsd` - Individual schema files (source of truth, not included in
  npm package)
- `packages/validator/src/schemas/schemas-data.ts` - TypeScript bundle (used at runtime, compiled to
  JS)

### Safety

- **No automatic commits** - Always requires manual review
- **Preserves existing files** - Falls back on download failures
- **Validates content** - Ensures downloaded files are valid XML
- **Reports changes** - Shows size and line count differences

### Schema Storage Architecture

**Development:**

- Individual `.xsd` files serve as the source of truth
- `schemas-data.ts` is generated from these files
- Both are kept in version control

**Runtime:**

- Only `schemas-data.js` (compiled from `.ts`) is used
- XSD files are NOT loaded or accessed by the validator
- Everything runs from the bundled TypeScript constants

**npm Package:**

- `.xsd` files are excluded to reduce package size (~442KB saved)
- Source `.ts` files are excluded (~318KB saved)
- Only compiled `.js` and `.d.ts` files are included
- Package size: ~100KB compressed (vs ~500KB+ with duplicates)

## capture-ksef-screenshots.ts

Captures the KSeF Aplikacja Podatnika screenshots used in the guide "Jak odebrać fakturę z KSeF".

### Purpose

The guide shows the official purchase-invoice screens. This script reproduces them so they can be
refreshed whenever MF changes the UI.

### Usage

```bash
# From project root (first run only: download the browser)
pnpm exec playwright install chromium

pnpm screenshots

# Watch the browser while debugging
pnpm screenshots -- --headed
```

### What it does

1. **Logs in** to the KSeF **test** environment (`ap-test.ksef.mf.gov.pl`) as a fake seller with a
   self-signed test certificate
2. **Issues** two fake FA(3) invoices to a fake buyer ("Wczytaj fakturę", then "Wystaw fakturę")
3. **Logs in as the buyer** and captures the menu, the "Faktury zakupowe (Podmiot2)" search, the
   list, the "Pobierz" dropdown and the invoice preview (1280x800 viewport, 2x scale)
4. **Writes** WebP files to `apps/web/public/screenshots/ksef-ap/` and merges the entries into
   `apps/web/src/data/screenshots.json` (width, height, capture date, app version)

### Notes

- **Test environment only, fake data only** - the NIPs and names in the script are fictional; the
  test environment is not isolated between users, so never use real data
- **Not run in CI** - run it manually and review the images before committing
- **When MF changes the UI** - rerun, and if a step times out fix the Polish label or selector in
  the script (they are `getByRole`/`getByText` lookups at the top of each step), then compare the
  new images with the old ones
- **Reruns** - an identical invoice on the same day is reported by KSeF as a duplicate and reused

## check-sources.ts

Checks the official sources the knowledge base is built from for new editions, changed pages and new
legal acts, and lists the repo files that cite outdated documents.

### Purpose

MF republishes documents under a new date in the file name (for example `...-06082026.pdf` ->
`...-06112026.pdf`) at a new `/media/<id>/` path, and the old URL keeps working for a while, so a
stale citation does not fail any link check. This script compares the current state of the sources
with `docs/knowledge-base/sources.json` and reports the difference.

### Usage

```bash
pnpm check:sources                      # fetch everything, print a Markdown report
pnpm check:sources --json report.json   # also write the report as JSON
pnpm check:sources --update             # accept the fetched state into sources.json
pnpm check:sources --offline            # stale-citations scan only, no network
pnpm check:sources --only <source-id>   # check a single source
```

Exit codes: `0` nothing changed, `2` changes or stale citations found, `1` script error. With
`--update` the changes are accepted, so only stale citations keep the exit code at `2`. Unreachable
sources are reported in the output and never fail the run. `GITHUB_TOKEN` (optional) raises the
GitHub API rate limit.

### Source kinds (`docs/knowledge-base/sources.json`)

| Kind      | What is tracked                                                                                                                                                                                             |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `listing` | Every linked `.pdf`, `.xsd`, `.xlsx`, `.docx`, `.zip` of a page: edition from the file name, sha256, content-length, last-modified. Replaced editions are paired by file-name stem.                         |
| `page`    | Hash of the normalized main text (scripts, styles and nav stripped, whitespace collapsed, cut with `startMarker`/`endMarker`). The text is kept in `sources-text/<id>.txt` so the next run can show a diff. |
| `github`  | Latest commit touching a file in a GitHub repo, plus its first `##` heading and version heading.                                                                                                            |
| `eli`     | Sejm ELI list of acts for the current (and next) year; reports new acts whose title matches the topic filter (VAT, KSeF, faktur, ZUS, PIT/CIT, ryczałt, CEIDG...).                                          |
| `hash`    | sha256 of a single file (the FA(3) XSD).                                                                                                                                                                    |

To add a page, append an entry to `sources.json` and run `pnpm check:sources --only <id> --update`.
Choose markers so the hash does not depend on page chrome (menus, cookie banners, footers): fetch
the page twice and make sure the second run reports no change.

### Stale citations

The report ends with the repo files (`apps/web/content`, `docs`, `packages/validator/docs`,
`.claude/skills`, `CLAUDE.md`) that cite a `ksef.podatki.gov.pl/media/...` URL which is not on the
current downloads listing, or the file name of a document that was replaced or removed. Check the
cited fact in the new edition before replacing the citation.

Citations that are outdated on purpose are skipped: `docs/knowledge-base/CHANGELOG.md` is never
scanned, and `ignoreCitations` in `sources.json` takes entries
`{ "file": "<repo path>", "url": "<url, omit for the whole file>", "reason": "..." }`. The report
shows only the number of ignored citations.

### Workflow

- `.github/workflows/source-check.yml` runs daily (05:15 UTC) and opens or updates one issue,
  "Official sources changed" (label `sources`), when the exit code is `2`. It never commits state.
  MF may block GitHub-hosted runner IPs; blocked sources show up under "Unreachable sources".
- The local daily pass processes the changes (briefs, posts, citations) and then runs
  `pnpm check:sources --update` and commits `sources.json` and `sources-text/`.

### Tests

The pure logic (edition parsing, stem matching, HTML normalization, diffs) lives in
`scripts/lib/sources.ts`; tests run with `pnpm exec vitest --run --project scripts`.
