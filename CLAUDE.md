# CLAUDE.md

## Project Overview

**ksefuj** — open source toolkit for Polish KSeF (Krajowy System e-Faktur) e-invoicing.

- **Web app**: ksefuj.to (primary), ksefuj.pl (redirect)
- **npm package**: @ksefuj/validator
- **GitHub**: github.com/ksefuj/ksefuj
- **License**: Apache 2.0 — permissive open source
- **Content scope**: started as KSeF-only; since 2026-12-03 the blog and guides cover general
  accounting, tax, ZUS and business-formality topics for JDG/freelancers/small firms too. KSeF stays
  a core topic. Editorial rules: `apps/web/content/README.md`.

## What is KSeF

KSeF is Poland's mandatory e-invoicing system. VAT taxpayers (czynni and zwolnieni, art. 113
included) must issue structured XML invoices (schema FA(3)) through KSeF: since February 1, 2026 for
taxpayers whose 2024 sales exceeded 200 mln zł, since April 1, 2026 for everyone else. Excluded:
art. 106ga ust. 2 cases (e.g. consumer buyers, art. 113a EU SME scheme) and the regulation Dz.U.
2025 poz. 1740 §2. Until December 31, 2026 (art. 145m) a taxpayer may issue paper/electronic
invoices if monthly sales documented by them are at most 10 000 zł (incl. tax); cash-register
invoices (art. 145n) are also allowed until then. The financial penalty of art. 106ni (up to 100% of
tax, 18.7% of the total when no tax is shown; ust. 1–3 and 5–7) applies from January 1, 2028: the
act of 6 November 2026 (government bill UD477, Sejm druk 3245), published 2026-12-18 as Dz.U. 2026
poz. 1745 and in force from 2026-12-31, moved it from January 1, 2027 (MF had announced the deferral
on 2026-09-16). The same act extends the art. 145e domestic reverse charge (gas, electricity,
emission allowances) to June 30, 2030 and makes art. 106nh ust. 4 refer to art. 106nda ust. 3–15; it
does not change art. 145m/145n. Art. 106ni ust. 4 (no fiscal-criminal proceedings for breaching art.
106ga ust. 1 or the KSeF sending deadlines) is not deferred and already applies. Details:
`docs/knowledge-base/briefs/sankcje-ksef-ud477.md`. The XML schema is published by the Ministry of
Finance.

## Architecture

Monorepo with pnpm workspaces:

```
ksefuj/
├── packages/validator/     ← @ksefuj/validator (npm + CLI)
│   ├── src/validate.ts     ← main validate() function
│   ├── src/semantic.ts     ← business rule checks
│   ├── src/cli.ts          ← CLI entry point
│   └── src/schemas/fa3.xsd ← official MF schema
└── apps/web/               ← Next.js app (ksefuj.to)
    ├── src/app/
    │   └── [locale]/       ← i18n routing (PL/EN/UK)
    │       ├── page.tsx    ← localized landing page
    │       └── validator.tsx ← drag & drop validator
    └── src/i18n/           ← translations and config
```

## Package Manager

This project uses **pnpm**. Do not use npm or yarn.

```bash
pnpm install          # install deps
pnpm dev              # run dev server
pnpm build            # build all packages
pnpm --filter @ksefuj/validator build   # build single package
```

## License

**Apache 2.0** — A permissive open source license that allows commercial use, modification,
distribution, and private use. Contributors grant patent rights. The only requirements are
preserving copyright/license notices and stating changes. This maximizes adoption while maintaining
attribution.

## Core Principles

### Privacy-first

Everything runs client-side in the browser. No XML data is sent to any server. This is a key
differentiator and selling point — invoice data is sensitive. Use DOMParser (native browser API) for
XML parsing.

### Free forever

All features are free with no usage limits, no signup walls, no freemium tiers. KSeF is already a
mandatory burden on small businesses — the tools to deal with it shouldn't cost extra. This is the
core competitive advantage. Monetization comes from tasteful, non-intrusive sponsorships (Daring
Fireball / Carbon Ads style) once the tool has meaningful traffic. No ad tracking, no data selling,
no annoying popups.

**Analytics:** basic, anonymous product analytics only, via Amplitude (EU server zone, no cookies,
page views plus explicitly instrumented events; session replay and click autocapture off). Event
properties carry counts, locale, slugs and issue codes, never invoice content, file names or
personal data. New features may add events in the same style (`amplitude.track` in the component).
Any change here must be reflected in the privacy page (`privacy.*` in the locale messages).

**AI disclosure:** content pages are AI-written and say so (EU AI Act Art. 50(4)): a "Napisane przez
AI" note in the meta row links to the ContributeFooter box (`#ai-open-source`). Any new content
layout must render both. Posts with a credited human author (`author` frontmatter) replace the AI
note with "Redakcja z pomocą AI" (`profiles.aiNoteAuthored`) and their substance may not be changed
without the author's approval, including by automated routines.

### Public repo, private newsroom

This repo is public, and so are its branches, PRs and issues from the first push. Planning lives in
the private repo `ksefuj/newsroom` (local checkout: `~/Developer/ksefuj-newsroom`): the content
backlog, the SEO change log and the Search Console export. Never put these here, including in commit
messages, PR bodies and comments: Search Console or analytics numbers, upcoming topics, guest drafts
their author has not approved, contacts and correspondence, partner or sponsor talks.

### Freelancer-first, developer-friendly

The primary audience is Polish freelancers, JDG (sole traders), small businesses, and developers who
issue 1-5 invoices/month and don't want to buy Symfonia or Comarch. The tool should feel simple and
approachable for a non-technical freelancer, while also offering CLI, npm package, and API for
developers who want programmatic access.

### Multilingual (PL + EN + UK)

- **UI**: Polish is the default language. English and Ukrainian must be fully supported. Use i18n
  from the start — do not hardcode Polish strings in components. Ukrainian support reflects the
  large Ukrainian community in Poland, many of whom run sole proprietorships (JDG) and need KSeF
  tools.
- **Error messages from validator**: Available in PL, EN, UK. Polish is default.
- **Blog/SEO content** (prose rules: `apps/web/content/STYLE.md`): Polish-first (this is the SEO
  target), English and Ukrainian versions are nice-to-have.
- **Code**: Always in English. Variable names, function names, comments, commit messages — all
  English. The only exceptions are direct references to FA(3) XML element names that are inherently
  Polish (e.g., `Podmiot1`, `FaWiersz`, `Adnotacje`, `NrWierszaFa`). These should be used as-is
  since they match the XML schema.

## Design System

**Read `DESIGN_SYSTEM.md` before writing ANY UI code.** No exceptions — every component, page, style
change, or new feature must follow the design system.

Quick reference (the full doc has all tokens, classes, and component specs):

- **Theme**: Light, airy, Notion-inspired. Warm white backgrounds, pastel accents.
- **Colors**: Primary violet-500, success emerald-500, warning amber-500, error rose-500. Page bg is
  warm white (#FAFAF8), not pure white. Text is slate-900, not pure black.
- **Fonts**: Display font (Plus Jakarta Sans or chosen alternative) for headings. Inter/Geist for
  body. JetBrains Mono for logo + code ONLY. Never monospace on headings.
- **Logo**: `ksefuj●to` — unified word, violet dot, light ".to". Use `logo.tsx`, never recreate.
- **Components**: Use shared components from `src/components/` (logo, header, footer, section
  container, badge). Never re-implement these.
- **Copy**: Write for Ania (non-technical freelancer). No jargon above the fold. See the translation
  table in DESIGN_SYSTEM.md for exact rewrites.
- **No dark theme** except footer and code blocks.

## Tech Stack

- **Package manager**: pnpm (workspaces)
- **Web**: Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript
- **Validator**: Pure TypeScript, zero runtime dependencies for browser use
- **Deployment**: Vercel (free tier)

### Validator Reference Documents

The `packages/validator/CLAUDE.md` contains package-specific instructions. The canonical reference
for all FA(3) semantic rules is `packages/validator/docs/fa3-information-sheet.md` — a structured
conversion of the official 174-page MF information sheet. Always consult it before touching semantic
validation logic.

### Knowledge Base

Official MF documentation is extracted into `docs/knowledge-base/briefs/`. Key briefs:

- **`podrecznik-ksef-20-czesc-ii.md`** — Podręcznik KSeF 2.0 Part II: invoicing, receiving,
  correcting, QR codes, storage. The most comprehensive single source for operational KSeF rules.
  Consult it for corrective invoices, invoice types (ZAL/ROZ/KOR/UPR/marża), Podmiot3 roles,
  identification rules, and the 10,000 PLN threshold details.

Official sources (MF downloads listing, pages, ELI acts, CIRFMF/ksef-api files) are tracked in
`docs/knowledge-base/sources.json`. Run `pnpm check:sources` to see new or replaced editions,
changed pages, new legal acts and the repo files that cite outdated documents (`--update` accepts
the current state, `--offline` runs only the stale-citations scan). A daily GitHub Action opens an
issue when something changed.

## Validation Architecture

Three layers:

### 1. XSD Schema Validation

Full XML validation against the official FA(3) XSD schema from Ministry of Finance.

- **Client-side validation**: `libxml2-wasm` for XSD validation in the browser
- **Bundled schemas**: All schemas downloaded and bundled locally to avoid CORS issues
- **Offline capable**: No network requests needed - schemas embedded in package
- **Official compliance**: Uses exact schemas from `crd.gov.pl` (downloaded at build time)
- **High performance**: Singleton validator pattern with efficient resource reuse

### 2. MF Semantic Rules

Business logic checks that XSD cannot express, derived directly from the official FA(3) information
sheet (174-page MF document). Every rule in this layer cites a specific section (e.g. §6.1, §9.6,
Appendix D).

- **Constitution-based**: Rules trace directly to sections in the official FA(3) information sheet
- **Precise error reporting**: Each issue includes exact XPath location, error context, and fix
  suggestions
- **Test coverage**: 100+ test cases based on official MF examples

**Rule categories:**

1. **Podmiot Rules** (8 rules) - Entity validation, JST/GV requirements, NIP placement
2. **Fa Core Rules** (5 rules) - P_15 requirement, mutual exclusions, currency handling
3. **Adnotacje Rules** (11 rules) - Mandatory fields, selection logic for exemptions/margin/NST
4. **FaWiersz Rules** (4 rules) - Tax rate validation, GTU format, decimal precision
5. **Corrective Invoice Rules** (2 rules) - KSeF number consistency, reverse charge validation
6. **Payment & Transaction Rules** (7 rules) - Payment dates, bank accounts, currency pairs
7. **Format Rules** (2 rules) - Number formatting, separator validation

### 3. Extra Checks (beyond the spec)

Checks that go beyond what the FA(3) information sheet mandates — things KSeF itself won't catch but
that can cause real tax/accounting problems after a successful submission.

- **Tax calculation arithmetic** — P_14_x = P_13_x × rate, P_15 = sum of all bases and taxes
- **NBP currency rate** — `KursWaluty` matches the official NBP mid-rate from the last business day
  before the tax obligation arises (Art. 31a ust. 1 VAT Act), or before the issue date when the
  invoice precedes the tax point (ust. 2). The tax point is inferred from `P_6A`, `P_6`,
  `OkresFa/P_6_Do` or `ZaliczkaCzesciowa/P_6Z`, falling back to `P_1`. Advance rates (`KursWalutyZ`,
  `KursWalutyZW`) convert at the payment receipt date (Art. 19a ust. 8), or at `P_1` when the
  invoice was issued before the payment arrived — ust. 2 applies there too. KSeF enforces only the
  `TIlosci` format here (dot separator, max 6 decimals) — any well-formed value passes, however
  wrong.
- **Bank account format** — Polish NRB/IBAN format validation
- **Duplicate line numbers** — `NrWierszaFa` uniqueness within an invoice
- **Negative quantities** — only valid in corrective invoice context
- **Strict XML (KSeF API 2.4.0)** — raw-text check in `src/xml-strictness.ts`: XML processing
  instructions, W3C-discouraged Unicode characters (`[#x7F-#x84]`, `[#x86-#x9F]`, `[#xFDD0-#xFDEF]`,
  `[#xNFFFE-#xNFFFF]` for planes 1-16), leading BOM, non-UTF-8 declared encoding. The API team
  announced PROD rejection from 2026-10-19 (CIRFMF/ksef-api#718); the changelog still says
  16.07.2026 and nothing confirms enforcement as of 2026-10-26 (PROD returns `X-System-Warning`).
  Source: https://github.com/CIRFMF/ksef-api/blob/main/faktury/weryfikacja-faktury.md

## KSeF FA(3) Key Gotchas

Common validation errors now automatically detected by our validator:

### XSD Schema Issues (detected by libxml2-wasm)

1. **Wrong field order** - XSD uses xs:sequence, order is strict
2. **Typos in element names** - `NazwaBank` instead of `NazwaBanku`
3. **Missing required elements** - Each element has specific mandatory children

### Semantic Issues

1. **Missing mandatory Adnotacje fields** - P_16, P_17, P_18, P_18A, Zwolnienie,
   NoweSrodkiTransportu, P_23, PMarzy
2. **Incorrect JST/GV setup** - JST=1 requires Podmiot3 with Rola=8, GV=1 requires Podmiot3 with
   Rola=10
3. **Polish NIP in wrong field** - Should be in NIP field, not NrVatUE for proper KSeF access
4. **Wrong tax rates for foreign buyers** - Use 'np I'/'np II' for foreign entities, not 'oo'
5. **GTU format errors** - Should be `<GTU>GTU_12</GTU>`, not `<GTU_12>1</GTU_12>`
6. **Decimal precision violations** - Amounts >2 decimals, prices >8 decimals, quantities >6
   decimals
7. **Selection logic violations** - Zwolnienie, NoweSrodkiTransportu, PMarzy require exactly one
   selection
8. **Currency inconsistencies** - Foreign currency needs PLN tax conversions, WalutaUmowna cannot be
   PLN
9. **Number formatting** - No thousand separators, only dot as decimal separator

All these issues are now caught automatically with precise error locations and fix suggestions.

## Decimal Precision Requirements

Follow official FA(3) specification (§2.6) decimal precision limits:

- **General amounts** (P_11, P_13_x, P_15): up to 2 decimal places → `6000.00`, `1230.50`
- **Unit prices** (P_9A, P_9B): up to 8 decimal places → `75.12345678`
- **Quantities** (P_8B): up to 6 decimal places → `80.123456`
- **Exchange rates** (KursWaluty): up to 6 decimal places → `3.707500` (NBP precision)

## KSeF 2.0 Resources

- KSeF 1.0 (ksef.mf.gov.pl) is DEAD since Feb 1, 2026
- Aplikacja Podatnika KSeF 2.0 (production): https://ap.ksef.mf.gov.pl/
- Test environment (fake data, no legal effect): https://ap-test.ksef.mf.gov.pl/web/ (API docs:
  https://api-test.ksef.mf.gov.pl/docs/v2; demo: https://ap-demo.ksef.mf.gov.pl/). The old
  `web2te-ksef.mf.gov.pl` does not resolve. MF's second app, "Nowa Aplikacja Podatnika KSeF", has a
  test version at https://nowa-ap-test.ksef.mf.gov.pl since 2026-12-16 (demo since 2026-12-30 at
  https://nowa-ap-demo.ksef.mf.gov.pl, fictitious invoice data but real login data and permissions;
  production since 2027-01-01 at https://nowa-ap.ksef.mf.gov.pl); the current app keeps running, no
  end date announced. MF portal pages moved from `/aplikacja-podatnika-ksef-20/...` (404) to
  `/aplikacja-podatnika-ksef/...`.
- Official API spec and changelog: https://github.com/CIRFMF/ksef-api (docs merged from ksef-docs)
- KSeF tokens: Dz.U. 2026 poz. 1771 (published 2026-12-23) amends Dz.U. 2025 poz. 1815. From
  2026-12-31 (§13): old-type tokens authenticate until 2027-12-29; generated before 2027-01-01 valid
  until 2027-11-30; still generatable 2027-01-01 to 2027-09-30, valid 90 days. From 2027-01-01 the
  "token KSeF" is a permanent method (§6 ust. 1 pkt 5), validity chosen by its creator, max 365
  days, 90 by default (§6 ust. 2d); KSeF certificate valid 2 years (§6 ust. 2). The 24 h approval
  and 100-tokens-per-context limit are API rules only. API: `rev2` token endpoints on DEMO
  2026-12-30, PROD 2027-01-01; old token endpoints withdrawn 2027-09-30. See
  `docs/knowledge-base/briefs/rozporzadzenie-ksef-i-tokeny.md`
- Documentation portal: https://ksef.podatki.gov.pl/
- Schema namespace: `http://crd.gov.pl/wzor/2025/06/25/13775/`
- XSD URL: `https://crd.gov.pl/wzor/2025/06/25/13775/schemat.xsd`
- There is NO standalone XML validator in KSeF 2.0 — validation happens only on invoice submission.
  This is the gap we fill.

## Roadmap

See [README.md](./README.md#roadmap) for the current project roadmap.

### Architecture Principles

Everything should be client-side wherever possible:

- **Validation**: 100% client-side (DOMParser + semantic rules, libxml2-wasm for XSD)
- **Preview**: 100% client-side (XML parsing + HTML template rendering in browser)
- **PDF export**: client-side via browser print-to-PDF or jsPDF, NOT server-side Puppeteer
- **NBP rates**: client-side fetch to public api.nbp.pl (CORS-friendly, no proxy needed)
- **NIP lookup**: may need a thin proxy to GUS/VIES API (rate-limited, cacheable)
- **Static hosting**: Vercel free tier handles static/SSG pages well
- **No database**: localStorage for saved data, no user accounts unless absolutely needed
- **No auth**: no Clerk, no login walls. If accounts are ever added, they're optional convenience

## Claude Skills

The Claude skills (`ksef-invoice` for FA(3) XML generation, `ksef-correction` for corrective
invoices) live in [ksefuj/skills](https://github.com/ksefuj/skills). They bundle extracts of the
canonical sources in this repo (`packages/validator/docs/fa3-information-sheet.md`,
`docs/knowledge-base/briefs/podrecznik-ksef-20-czesc-ii.md`) and link back here, so moving or
renaming those files breaks links there.

## Development

```bash
pnpm install
pnpm dev              # Next.js dev server on localhost:3000
pnpm build            # Build validator + web app
pnpm update-schemas   # Update XSD schemas from government sources (manual)
```

## Schema Maintenance

The validator uses bundled XSD schemas from the Polish Ministry of Finance to ensure offline
functionality and avoid CORS issues.

### Updating Schemas

```bash
pnpm update-schemas   # Downloads latest schemas from crd.gov.pl
```

**When to run:**

- Monthly schema checks
- Before releases
- After official KSeF specification updates

**The script will:**

- Download all 4 XSD schemas from government servers
- Compare with existing schemas and show differences
- Update bundled `schemas-data.ts` file if changes detected
- Provide summary and next steps

**Always review changes before committing** - schema updates can affect validation behavior.

## Code Style

- TypeScript strict mode
- ESM (type: "module")
- All code in English (variables, functions, comments, commits)
- Exception: FA(3) XML element names stay as-is (Podmiot1, FaWiersz, etc.)
- Commits: conventional commits; commitlint allows only feat/fix/docs/style/refactor/perf/test/
  build/ci/chore/revert (`content` is a scope, not a type). Posts:
  `docs(content): add "<short title>" post` / `docs(content): update "<short title>" post`, header
  ≤72 chars
- User-facing strings via i18n (Polish default, English and Ukrainian supported)
