# Content Guide

This directory holds all written content for ksefuj.to — blog posts, guides, technical docs, and
FAQ. Content is written in **MDX** (Markdown with optional React components).

> Prose rules (openings, em-dash budget, banned phrases, no summary sections) live in
> [`STYLE.md`](./STYLE.md). Read both files before writing.

---

## Editorial philosophy

**ksefuj.to is a knowledge portal for Polish sole traders (JDG), freelancers and small firms: KSeF,
invoicing, VAT and income tax, ZUS, and business formalities (CEIDG, PKD, deadlines). The validator
is a useful tool, not the editorial lens.**

KSeF remains a core topic, but it is not the boundary. Since 2026-12-03 the site also covers general
accounting and tax topics for the same audience (e.g. PKD 2025, wakacje składkowe, IKE/IKZE): wider
search demand, same readers. Pick a topic because Ania or Pani Krystyna has the question, not
because it touches KSeF, and never bend a non-KSeF topic toward KSeF or the validator.

Most readers arrive with a practical question, not a validator question. For KSeF they use
Fakturownia, wFirma, iFirma, Comarch, or another platform that handles the integration for them.
They are not building XML by hand.

Write every piece of content with this in mind:

- **Platform-agnostic.** Guides and blog posts should be useful regardless of which software the
  reader uses. Describe processes and concepts, not tool-specific UI flows.
- **Knowledge-first.** Explain how the system works (KSeF, CEIDG, ZUS, the tax office), why a rule
  exists, what happens next. Give readers a mental model, not just instructions.
- **Mention the validator only when genuinely useful.** The right moment: "your software returned a
  validation error and you want to diagnose it." Not: as a mandatory step in every guide, or as a
  CTA at the end of unrelated content. It's a niche developer/power-user tool.
- **Don't oversell.** ksefuj.to earns trust by being the most helpful resource for its readers — not
  by pushing its own product on every page. If the guide is excellent, readers will discover the
  validator naturally.
- **XML details are advanced content.** Sections explaining FA(3) XML structure (field names,
  element order, Adnotacje values) are useful for developers and accountants debugging errors — not
  for the average JDG user. Keep them in dedicated technical guides or clearly marked "dla
  developerów" callouts. Never build a general guide around XML construction.

---

## Directory structure

```
content/
├── pl/               ← Polish (default language)
│   ├── blog/
│   ├── guides/
│   ├── docs/
│   └── faq/
├── en/               ← English
│   ├── blog/
│   ├── guides/
│   ├── docs/
│   └── faq/
└── uk/               ← Ukrainian
    ├── blog/
    ├── guides/
    ├── docs/
    └── faq/
```

Each file is named `{slug}.mdx`. The slug becomes part of the URL.

**URL mapping:**

| File path                          | URL                             |
| ---------------------------------- | ------------------------------- |
| `pl/blog/wprowadzenie-do-ksef.mdx` | `/blog/wprowadzenie-do-ksef`    |
| `en/blog/introduction-to-ksef.mdx` | `/en/blog/introduction-to-ksef` |
| `uk/guides/perevirka-xml-ksef.mdx` | `/uk/guides/perevirka-xml-ksef` |

Polish is the default locale — its URLs have no locale prefix. English and Ukrainian URLs are
prefixed with `/en/` and `/uk/`.

---

## Sections

| Section  | Purpose                                        | Typical length       |
| -------- | ---------------------------------------------- | -------------------- |
| `blog`   | Articles, news, opinion — broader KSeF context | Follows the question |
| `guides` | Step-by-step how-tos for specific tasks        | Follows the question |
| `docs`   | Technical reference documentation              | Any length           |
| `faq`    | Q&A format, one file per locale                | Any length           |

---

## Frontmatter

Every MDX file starts with a frontmatter block between `---` markers. Here is a full example:

```yaml
---
title: "Czy KSeF dotyczy JDG? Terminy i wyjątki"
description:
  "KSeF obowiązuje JDG od 1 kwietnia 2026. Wyjątki: faktury dla osób prywatnych i sprzedaż do 10 000
  zł miesięcznie."
date: 2026-03-24
updated: 2026-04-01
section: blog
locale: pl
slug: "wprowadzenie-do-ksef"
topic: "invoicing"
tags: ["KSeF", "JDG", "Freelancer"]
translations:
  en: "introduction-to-ksef"
seo:
  canonical: "/blog/wprowadzenie-do-ksef"
  ogImage: "/og/wprowadzenie-do-ksef.png"
---
```

### Field reference

| Field           | Required           | Description                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`         | Yes                | Page title. Shown as the `<h1>` and in browser tab. Aim for 48 characters (58 max): the template appends " — ksefuj.to" when it fits (see `STYLE.md`).                                                                                                                                                                                                                                                                                                  |
| `description`   | Yes                | One-sentence summary. Used in search results and social previews. Under 160 characters; state the answer, not a table of contents (see `STYLE.md`).                                                                                                                                                                                                                                                                                                     |
| `date`          | Yes                | Publication date in `YYYY-MM-DD` format. Used for sorting and display.                                                                                                                                                                                                                                                                                                                                                                                  |
| `updated`       | No                 | Last significant update date. Shown in docs as "Last verified". Falls back to `date` if omitted.                                                                                                                                                                                                                                                                                                                                                        |
| `section`       | Yes                | Must be exactly one of: `blog`, `guides`, `docs`, `faq`. Must match the directory.                                                                                                                                                                                                                                                                                                                                                                      |
| `locale`        | Yes                | Must be exactly one of: `pl`, `en`, `uk`. Must match the directory.                                                                                                                                                                                                                                                                                                                                                                                     |
| `slug`          | Yes                | URL-safe identifier. Must match the filename (without `.mdx`). Use hyphens, no spaces, no Polish characters.                                                                                                                                                                                                                                                                                                                                            |
| `topic`         | Yes (blog, guides) | Exactly one subject key from the closed list below. Drives the topic badge, the blog filter chips and the "Read next" picks. `pnpm validate:seo` fails when it is missing or unknown.                                                                                                                                                                                                                                                                   |
| `status`        | No (blog, guides)  | `{ date: YYYY-MM-DD, change: "<one short sentence>" }`. The legal state the text reflects and what changed last; rendered as a quiet "Stan na {date}" line under the meta row. Update it whenever you re-verify the article. `change` is a single sentence of at most 200 characters, with no new legal claim that the body does not make. Omit the field when there is nothing to say; nothing is rendered then. `pnpm validate:seo` checks the shape. |
| `tags`          | No                 | List of keyword tags. Kept in the files but no longer rendered (the topic replaces them).                                                                                                                                                                                                                                                                                                                                                               |
| `related`       | No                 | Up to 3 section-qualified PL refs (`blog/<pl-slug>` or `guides/<pl-slug>`) that override the automatic "Read next" picks, in the listed order. Authored on the PL source; translations inherit it. `pnpm validate:seo` checks format, uniqueness, existence and that an item does not list itself.                                                                                                                                                      |
| `featured`      | No                 | `true` pins the item on the homepage "Latest from the blog" section (blog posts and guides; at most 3 cards, newest pins first). Authored on the PL source; translations inherit it. Unset by default: the section then shows the newest blog posts.                                                                                                                                                                                                    |
| `translations`  | No                 | Maps locale codes to the slug of the same content in that language. Enables the language switcher to link between translations. Required on EN/UK blog posts and guides, where `translations.pl` must name the PL source.                                                                                                                                                                                                                               |
| `seo.canonical` | No                 | Canonical URL path (without domain). Defaults to the natural URL if omitted.                                                                                                                                                                                                                                                                                                                                                                            |
| `seo.ogImage`   | No                 | Path to the Open Graph image for social sharing previews. Images are **not generated automatically** — you would need to place the file manually under `apps/web/public/og/`. Safe to omit for now.                                                                                                                                                                                                                                                     |

### Topics

Every blog post and guide has exactly one `topic`. Translations use the same topic as their PL
source. The list is closed: keys are English and stable, labels are i18n strings
(`content.topics.*`), and the single source of truth in code is `apps/web/src/lib/topics.ts`.

| Key           | PL label                        | When to use it                                                                     |
| ------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| `deadlines`   | Obowiązek, terminy i kary       | Who must use KSeF and when: dates, limits, penalties, exemptions, JDG              |
| `access`      | Logowanie i uprawnienia         | Login, tokens, certificates, permissions                                           |
| `invoicing`   | Wystawianie i odbieranie faktur | Issuing, receiving and correcting invoices, outages and offline, fraud             |
| `errors`      | Błędy i walidacja               | Validation errors, FA(3) schema and strict-XML rules                               |
| `taxes`       | Podatki                         | PIT, VAT, ryczałt, IKE/IKZE and other tax questions that are not about KSeF itself |
| `zus`         | ZUS i składki                   | ZUS contributions, reliefs and payment deadlines                                   |
| `formalities` | Formalności firmy               | CEIDG, PKD codes, e-Doręczenia and other official duties of running a business     |

Aligned with MF FAQ categories; add `korekty` or `offline` once either has 3+ posts. The last three
topics cover the non-KSeF scope (see Editorial philosophy); a topic with no posts in a locale is
simply not shown on the homepage.

Pick the subject the reader's question is about, not the first tag. A new topic needs a code change
(the list, labels in all three locales), so do not invent one in a post.

### Notes on specific fields

**`slug`** — must be URL-safe. Use only lowercase letters, numbers, and hyphens. No Polish/Ukrainian
diacritics (ą, ę, ó, etc.). Wrong: `pierwsza-faktura-kséf`. Right: `pierwsza-faktura-ksef`.

**`translations`** — only list locales where a translation actually exists. If a user visits a URL
that has no content in their locale, the site will show the content in whichever locale is
available, with a banner explaining it's a translation. Example:

```yaml
translations:
  en: "introduction-to-ksef"
  # uk not listed — no Ukrainian translation exists yet
```

**`updated`** — only used in `docs`. Shown as the "Last verified" badge. Update it whenever you make
a significant factual change to a doc.

**Reading time** is calculated automatically from word count. You don't set it.

---

## Authors, offices and drafts

Accounting offices contribute posts. A post credits a real person, who has a profile page, and their
office, which has its own page. Both pages exist in PL, EN and UK (`/autorzy/<slug>`,
`/biura/<slug>`, with the usual locale prefix) and are listed in the sitemap only once the author
has a published post.

**Data** lives in JSON next to the MDX content, one file per profile, the file name being the slug:

- `content/authors/<slug>.json`: `slug`, `name`, `role`, `office` (office slug, optional), `photo`
  (public path, optional; initials are shown without it), `bio`, `specializations` (list),
  `languages` (`pl`, `en`, `uk`), `links` (`{ website, linkedin }`, optional), `draft` (optional).
- `content/offices/<slug>.json`: `slug`, `name`, `city`, `logo` (optional), `description`,
  `services` (list), `website`, `email` and `phone` (optional), `draft` (optional).

Offices (and authors without an office) may add `column: { name, tagline }`, both localized: see
"Columns" below.

`role`, `bio`, `description`, `specializations` and `services` are localized:
`{ "pl": ..., "en": ..., "uk": ... }`. Polish is required; a missing locale falls back to Polish.

**Frontmatter** fields for blog posts:

| Field     | Description                                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `author`  | Slug of the author profile. Adds the byline, the author card and the authored footer. Repeat it on translations.                |
| `basedOn` | `{ title, url }` of the office's original article. Renders one quiet line under the meta row. The link is followed (see links). |
| `draft`   | `true` hides the post (see below).                                                                                              |

**Drafts.** A file with `draft: true` (post, author or office) does not exist for the site unless
`draftsVisible()` (`src/lib/drafts.ts`) is true: local development or a Vercel preview deployment,
never `VERCEL_ENV=production`. Visible drafts are `noindex`, show an amber notice at the top and are
reachable only by their direct URL: they never appear on the homepage, in the blog or any other
listing, in the sitemap or the RSS feed. The one exception is the author's and office's own profile
page, so both can be approved together. A non-draft post pointing at a missing or draft author is an
error in `pnpm validate:seo`, which also checks `basedOn` and the author-to-office references.

**Columns.** An office whose profile has `column` set and at least three visible credited articles
(`COLUMN_MIN_POSTS` in `src/lib/columns.ts`; expert comments do not count) is shown as a column, a
small read-only publication inside the site, at the same URL (`/biura/<slug>`). An author without an
office can do the same with `column` in their own JSON; an author with an office cannot (the
office's column is used, `pnpm validate:seo` errors otherwise). Below the threshold the page is the
plain profile. `column.name` (at most 60 characters) and `column.tagline` need Polish; draft posts
count only where drafts are visible, like everywhere else. Posts of an active column link to it
("From the column ...") and list up to three other texts under the author card.

**Feeds.** Every office and author with at least one visible article has a static Polish RSS feed at
`/biura/<slug>/feed.xml` or `/autorzy/<slug>/feed.xml` (404 otherwise); active columns advertise it
in the page head and in the sidebar. Unlike the site feed, these also list draft posts where drafts
are visible (preview), never in production.

**Homepage rule.** No post with an `author` appears anywhere on the homepage, published or not
(recent activity, featured, topic hubs and their counts, next deadline, calendar). It is
`isPartnerContent` / `excludePartnerContent` in `src/lib/homepage-content.ts`, with a test. Authored
posts stay on `/blog`, in the main RSS feed, in "read next", on topic pages and on profile pages.
Removing the rule is the owner's decision; do not change it without being asked.

**Approving a new guest text.** A guest draft never goes into this repo, not even in a branch or a
draft PR, until its author approves it: the repo, its branches and PRs are public from the first
push. Drafts are prepared privately, checked on a local unpushed branch, and sent to the author as
PDFs (`pnpm export:draft-pdf` with `pnpm dev` running: one desktop and one mobile file with the
post, both profiles and the translations). After written approval the final files come here in a
single PR without `draft: true`.

**Approval.** An authored post's substance (claims, numbers, recommendations) may not be changed
without the author's approval. That includes automated routines and source-freshness updates: open
the change as a suggestion for the author instead. Fixing typos and formatting is fine.

**Links to offices and authors.** The only followed external links are two (`follow` on
`TrackedAnchor`, which renders `rel="noopener"`, so the office sees visits from ksefuj.to in its own
statistics): one plain link to the office's website on its profile page, labelled neutrally (the
office name or "Strona biura"), and one link to the original article from `basedOn`. Never use
keyword anchors, never make a profile or its link conditional on a link back (the one link we
require: whoever republishes the text on their own site links to the ksefuj.to version), and follow
links only for offices we vetted ourselves. Everything else (author website and LinkedIn, links in
article text) stays `rel="nofollow noopener noreferrer"`. Links are not marked as sponsored: nothing
is paid for.

**Expert comments.** A guide or post can carry a short comment from a named expert:

```mdx
<ExpertComment author="jan-wzorcowy" date="2026-12-16">
  Dwa lub trzy zdania z praktyki, na przykład o błędzie, który klienci popełniają najczęściej.
</ExpertComment>
```

`author` is a profile slug, `date` the day the author approved the wording (`YYYY-MM-DD`). The card
shows the text with the author's photo, name (linked to their page), role and office. Keep it to 2
or 3 sentences, written by the human author, not by us or an AI. The author approves the final
wording, and the same approval rule as for posts applies: nobody changes it without them. Translate
the comment in every translation of the page, with the same author and date, and send the author the
translations before publishing, since their name is under them. The same goes for partner posts. If
the author is missing or a hidden draft, nothing is rendered. `pnpm validate:seo` fails on an
unknown author, a draft author in a published file and a missing or invalid `date`. A published
comment puts its author (and office) in the sitemap and lists the guide or post on their profile
pages. Comments never appear on the homepage or in any listing.

The sample author, office and post (`anna-przykladowa`, `jan-wzorcowy`, `biuro-przyklad`,
`przykladowy-artykul-partnera`) are drafts so the layout can be reviewed on previews. They never
appear in production.

---

## Writing in MDX

MDX is standard Markdown with support for custom components. All standard Markdown syntax works:
headings, bold, italic, lists, links, tables, code blocks.

### Available components

#### `<Info>` — informational note (violet)

```mdx
<Info>KSeF stał się obowiązkowy od 1 lutego 2026 roku dla dużych firm.</Info>
```

#### `<Warning>` — warning or important caveat (red)

```mdx
<Warning>
  Nie wysyłaj faktur do KSeF bez wcześniejszej walidacji — odrzucone faktury mogą wymagać korekty.
</Warning>
```

#### `<Tip>` — helpful tip or shortcut (green)

```mdx
<Tip>Możesz użyć walidatora ksefuj.to przed wysyłką, żeby sprawdzić plik XML bez rejestracji.</Tip>
```

#### `<Source>` — external citation link

Use inline, inside a sentence, to cite an official or external source.

```mdx
Schemat FA(3) jest publikowany przez Ministerstwo Finansów.

<Source href="https://ksef.podatki.gov.pl" label="ksef.podatki.gov.pl" />
```

#### `<XmlExample>` — XML code block with optional copy button

Wrap a fenced code block for consistent XML display styling. Add `copyable` to show a
copy-to-clipboard button.

````mdx
<XmlExample copyable>
  ```xml
  <Faktura xmlns="http://crd.gov.pl/wzor/2025/06/25/13775/">...</Faktura>
  ```
</XmlExample>
````

#### `<FieldTable>` and `<Field>` — structured field reference table

For docs pages that explain XML fields or API parameters.

```mdx
<FieldTable>
  <Field name="P_1" type="date" required>
    Data wystawienia faktury w formacie YYYY-MM-DD.
  </Field>
  <Field name="P_2A" type="string">
    Numer kolejny faktury.
  </Field>
</FieldTable>
```

### Headings

Use `##` (h2) and `###` (h3) only — these are picked up automatically for the Table of Contents
sidebar. Do not use `#` (h1) in the body; the title from frontmatter is the h1.

---

## Adding a new piece of content

1. Create the file: `content/{locale}/{section}/{slug}.mdx`
2. Fill in the frontmatter (all required fields)
3. Write the body in Markdown/MDX
4. If you're adding translations of the same piece, add a `translations` map pointing each locale's
   file to the other locale's slug

**Minimum viable frontmatter (blog post):**

```yaml
---
title: "Your title here"
description: "One sentence summary."
date: 2026-04-01
section: blog
locale: pl
slug: "your-slug-here"
topic: "invoicing" # blog and guides only: one key from the Topics table
# status:          # optional, blog and guides only: { date: YYYY-MM-DD, change: "..." }
---
```

---

## Translation workflow

Polish is the primary language and should always be written first. English and Ukrainian are
translated separately.

When a translation exists, link the files together via `translations`:

**`pl/blog/wprowadzenie-do-ksef.mdx`:**

```yaml
translations:
  en: "introduction-to-ksef"
```

**`en/blog/introduction-to-ksef.mdx`:**

```yaml
translations:
  pl: "wprowadzenie-do-ksef"
```

When a user visits the site in a language that has no translation for the requested content, the
site will display the content in whatever language is available and show a banner notifying the
user.
