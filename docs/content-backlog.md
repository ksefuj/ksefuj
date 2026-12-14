# Content Backlog

The daily content routine takes the first unchecked item, writes it, ticks it here in the same PR.
Order is priority. Humans can reorder, add, or delete items freely.

**Rules for every routine (content, SEO, knowledge):**

- **WIP limit.** Before starting, run `gh pr list --state open`. If 3 or more PRs from routines are
  already open, do not write anything new: stop and say so. Unverified PRs piling up is the main
  bottleneck; a new one only adds to the queue. Draft PRs do not count: a draft is parked work
  (usually a brief blocked on a missing source), not a PR waiting for verification.
- **Two new posts a week.** Items marked **NEW** are new Polish posts. If no new post has merged in
  the last 3 days
  (`git log --since='3 days ago' --diff-filter=A --name-only -- apps/web/content/pl/blog apps/web/content/pl/guides`),
  the content routine takes the first unchecked **NEW** item whose „not before” date has passed,
  ahead of any **UPDATE** above it. Otherwise it takes the first unchecked item as usual. One
  exception: an **UPDATE** that fixes a legal status which is wrong on a live page always goes
  first.
- **Title changes are rationed.** The SEO routine changes at most two titles a week and never
  retitles a page that already has a title entry in `docs/seo/changes.md` from the last 28 days. A
  title change needs four weeks of data to judge, and several at once cannot be told apart.
  Descriptions and internal links are not capped. Do not retitle `guides/logowanie-ksef` to chase
  „ksef logowanie”: those searches want the government login page, not an article.
- **No reminders.** Do not schedule safety-net or re-check reminders for your PR. Open PRs are
  processed locally with the `ship-content-pr` skill (`.claude/skills/ship-content-pr/SKILL.md`),
  which runs the live source check that cloud runs cannot (MF, Sejm and GUS sites return 403 there).
- **Hand-off list.** End the PR body with a `## To verify locally` list: each claim you could not
  fetch live, with the URL to check. Keep it short; the local pass works from it.
- **Polish first.** New posts ship in PL only. Do not write EN/UK versions with a new post;
  translations are separate backlog items, added when a PL post earns traffic (see below).

## Publishing workflow

The pipeline runs on its own; nothing waits for the owner. One path for every post, whether it comes
from this backlog, a routine, or an ad-hoc source (a webinar, an accountant's email, a reader
question):

1. **Signals → backlog.** Three inputs feed „Next up”:
   - **Hot topics:** the weekly content scout (law changes, MF/ZUS news, deadlines in the next 1-8
     weeks).
   - **SEO performance:** the SEO routine reads `gsc/latest.md` (branch `gsc-data`): queries with
     impressions but no matching post, posts slipping in position, translation candidates (below).
   - **Useful info and guides:** evergreen how-tos for JDG, and ad-hoc sources (note the source in
     `notes`; never publish or quote third-party material, only facts verified against primary
     sources).
2. **Draft → PR.** The daily content routine (or a local session) writes the first unchecked item on
   a `content/*` branch. PR body ends with `## To verify locally`. Label `needs-verification` if
   that list has legal or tax facts.
3. **Verify and publish.** The local `ship-content-pr` pass runs daily on the owner's machine (live
   sources are blocked in the cloud): live fact check, `redaktor`, checks, then it merges once CI is
   green. New posts, updates, SEO changes and briefs all go the same way.
4. **Record.** Tick the backlog item in the same PR.

Stop and leave a PR open (with a comment saying why) only when sources contradict each other on a
legal fact, a post's premise turns out wrong, or the change touches code, CI or design.

**Translations (PL first, translate on traffic).** The SEO routine reads `gsc/latest.md` (branch
`gsc-data`) and adds a **UK/EN** item for any PL-only post with ≥50 clicks in the last 28 days.
Translations go through the same pipeline, written by the `localizer` agent.

**Scope.** KSeF plus general accounting, tax and business-formality topics for JDG, freelancers and
small firms (ZUS, PIT, IKE/IKZE, CEIDG, PKD). File non-KSeF posts under the topics `taxes`, `zus` or
`formalities` (see `apps/web/content/README.md`), not under the KSeF topics.

Item format: `slug-idea` — PL title (working) · target query · persona · deadline · sources · notes.
Persona: A = Ania (JDG), K = Pani Krystyna (accountant), M = Marek (developer). Source shorthand,
all under `https://ksef.podatki.gov.pl`: FAQ = `/ksef-news/najczestsze-pytania/`, 10K =
`/ponizej-10-000-zl/`, PRAWO = `/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/`,
APP = `/aplikacja-podatnika-ksef-20/`, KOM = `/komunikaty-techniczne/`, P2/P3 = Podręcznik KSeF 2.0
cz. II / cz. III (linked from the MF site).

Items marked **UPDATE** revise existing posts instead of creating a new one: keep the slug, set
`updated`, change only what's outdated, and mention the change in the PR description.

Facts flagged UNVERIFIED came from secondary sources during backlog research (2026-10-07). The
researcher must confirm them against Tier 1–3 sources before they go in a post, or the post must say
what is not yet settled.

## Next up

- [x] **UPDATE** validator page `podatek-w-pln-faktura-walutowa` (PL l. 39; EN
      `foreign-currency-invoice-vat-in-pln` l. 39, UK `podatok-v-pln-valyutnyy-rakhunok` l. 39):
      says art. 31a „ust. 1a” allows the rate from the business day before the issue date „pod
      pewnymi warunkami”. Ust. 1a never entered into force (Dz.U. 2025 poz. 1203 art. 2 pkt 1 lit. b
      repealed art. 1 pkt 3 of the 2023 KSeF act); drop the clause or replace it with art. 19a ust.
      5 (tax point at issuance) (source: https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf,
      art. 31a; brief `kurs-waluty-art-31a.md` correction note 2026-12-09)
- [x] **UPDATE** certyfikaty-vs-tokeny-ksef (PL l. 60, EN/UK twins): „Na 7 października 2026 r.
      rozporządzenia jeszcze nie zmieniono” is stale; since then a draft amendment (RCL 12416152,
      27.10.2026, not law) would keep pre-2027 tokens to 2027-11-30, and API 2.10.1 schedules `rev2`
      token endpoints on PROD from 2027-01-01. Re-date the status and qualify „Działa do
      unieważnienia” (source: https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md; brief
      `rozporzadzenie-ksef-i-tokeny.md`)
- [x] **UPDATE** zaw-fa-ksef (PL l. 3, 34, 40; EN/UK twins): „ZAW-FA składa firma, która nie jest
      osobą fizyczną i nie może zalogować się pieczęcią” reads as a complete rule; § 5 ust. 4
      excludes JST units, VAT-group members and branches, and an organ egzekucyjny files ZAW-FA
      regardless of a seal (§ 5 ust. 1 zd. 2). Add „zwykle” or the exceptions (source:
      https://api.sejm.gov.pl/eli/acts/DU/2025/1815/text.pdf, § 5; brief `zaw-fa-ksef.md` „Live
      check 2026-12-03”)
- [x] **UPDATE** faq/dostep-i-uprawnienia (PL l. 27-29, EN `access-and-authorizations` l. 29):
      „podpis lub pieczęć nie zawierają numeru NIP lub PESEL” is loose: a seal case exists (seal
      without the taxpayer's NIP, § 6 ust. 5), but the signature case needs neither NIP nor PESEL
      and covers the taxpayer's own signature or the person named in ZAW-FA; tighten the wording
      (source: https://api.sejm.gov.pl/eli/acts/DU/2025/1815/text.pdf, § 6 ust. 4-5 and ZAW-FA(3)
      footnotes 5, 13; Podręcznik KSeF 2.0 cz. I s. 32-34, 65-66)
- [x] **UPDATE** certyfikaty-vs-tokeny-ksef (PL, EN l. 95-97): the sentence does not say whose
      signature is meant (the accountant's fingerprint can be entered electronically, AP s. 139);
      „tylko odczyt, tylko wystawianie albo pełny dostęp” is not MF's scope model (wystawianie
      and/or przeglądanie, optionally with the right to pass on). The seal case itself is correct (§
      6 ust. 5) (source:
      https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf,
      s. 32-34, 57; Podręcznik Aplikacji Podatnika s. 139, 145)
- [x] **UPDATE** ksef-checklist-przygotowanie (PL l. 123, EN `ksef-preparation-checklist` l. 119):
      „lub twoja pieczęć nie zawiera NIP ani PESEL (pieczęć zawiera tylko NIP)” is muddled; the seal
      case is a seal whose certificate lacks the company's NIP (source:
      https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf,
      s. 33-34, 65-66)

- [x] **UPDATE (KB)** `docs/knowledge-base/briefs/kurs-waluty-art-31a.md`: treats art. 31a ust. 1a
      and a three-sentence ust. 2 as in force since 1.02.2026. They never entered into force (Dz.U.
      2025 poz. 1203 art. 2 pkt 1 lit. b repealed art. 1 pkt 3 of the 2023 KSeF act); Dz.U. 2026
      poz. 1263 has neither. Fix the brief and check `currency-date.ts` comments (source:
      https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf, art. 31a; brief
      `kurs-waluty-faktura-ksef.md` „Live verification”)
- [x] **UPDATE** UD477 status in posts saying the act „czeka na Senat” (kary-ksef-2027-2028,
      koniec-limitu-10000-zl, faktura-z-kasy-fiskalnej-ksef-2027, ksef-od-1-kwietnia-2026,
      ksef-ruszyl; EN/UK twins): the Senate made no amendments on 2026-11-26 and the act went to the
      President on 2026-11-27; not law as of 2026-12-03 (source:
      https://api.sejm.gov.pl/sejm/term10/processes/3245)
- [x] **NEW** `dzialalnosc-nierejestrowana-ksef` — Działalność nierejestrowana a KSeF od 2027 r.
      (working title; the title must state the verified answer) · „działalność nierejestrowana KSeF”
      · A · before 1 January 2027, when the 10 000 zł limit of art. 145m ends · FAQ, 10K, P2, VAT
      act art. 106ga, 106gb, 113, 145m; NIP for a seller without a firm as in `najem-lokalu-ksef` l.
      84 · reader question: „sprzedaję bez firmy; czy od stycznia muszę wystawiać faktury w KSeF?”.
      UNVERIFIED premise: whether and when a person running działalność nierejestrowana issues
      invoices at all, and whether KSeF then applies; if MF sources do not settle it, say what is
      unsettled. Extends the pattern that earns the most search clicks (one situation, one answer:
      `faktura-zagraniczna-ksef`, `najem-lokalu-ksef`, `ryczalt-ksef`). Link
      `faktura-dla-osoby-prywatnej-ksef`, `koniec-limitu-10000-zl`, `zwolniony-z-vat-ksef`
- [ ] **NEW** `podatki-2027-jdg-weto` — Podatki JDG w 2027: skala, ryczałt i limity po wecie
      (working title; the title must state the verified answer) · „zmiany podatkowe 2027 JDG” /
      „limit ryczałtu 2027” / „skala podatkowa 2027” · A, K · before 1 January 2027 · Sejm druk 3149
      and its process page (api.sejm.gov.pl/sejm/term10/processes), prezydent.pl decision of
      2026-11-27, legislacja.gov.pl UD116, Dz.U. (family-foundation tax, signed), podatki.gov.pl „co
      się zmienia” · UNVERIFIED (press only): the President vetoed the PIT/CIT/ryczałt amendment on
      2026-11-27, so the 12%/32% scale with the 120 000 zł threshold, the 2 mln euro ryczałt limit
      and the 19% CIT stay; a Sejm vote on overriding the veto is reported as planned. Press
      disagrees (podatki.biz reports changes to ulgi „zatwierdzone”), so check which act was signed
      and which was vetoed, and what the Sejm did since. One situation, one answer; say what is not
      settled if the override vote is pending. Signal: prawo.pl, pit.pl, infakt.pl, 2026-11-27 to
      2026-12-06. Link `ryczalt-ksef`, `ikze-na-ryczalcie`, `zmiana-formy-opodatkowania-2027`
- [ ] **NEW** `skladki-zus-2027` — Składki ZUS 2027: ile zapłaci JDG co miesiąc · „składki ZUS 2027”
      · A · not before 2026-12-21, and only once the 2027 amounts are official · zus.pl, the
      minimum-wage regulation, the forecast average wage for 2027 · every amount from a Tier 1–3
      source with the basis shown; say which amounts are not yet published instead of estimating ·
      link `wakacje-skladkowe-zus`
- [ ] **NEW** `skladka-zdrowotna-2027-jdg` — Składka zdrowotna JDG od lutego 2027: ile zapłacisz na
      skali, liniówce i ryczałcie · „składka zdrowotna 2027” · A · new contribution year starts 1
      February 2027; GUS announcement for ryczałt thresholds expected around 20 January 2027
      (UNVERIFIED) · ustawa o świadczeniach opieki zdrowotnej art. 81, zus.pl information on the
      2027 base, GUS obwieszczenie, the minimum-wage regulation · UNVERIFIED (press): minimum wage 4
      950 zł from 2027-01-01 (Dz.U. 2026 poz. 1213?), so the minimum on skala/liniowy would be 9% ×
      4 950 = 445,50 zł from February (432,54 zł for January); ryczałt amounts depend on the GUS
      figure and are not published. Do not estimate ryczałt amounts: say they are pending. Signal:
      ifirma.pl, bezprawnik.pl, 2026-12. Not before 2026-12-21; write only the amounts that are
      official. Distinct from `skladki-zus-2027` (social insurance): link both
- [ ] **NEW** `maly-zus-plus-2027` — Mały ZUS Plus w 2027: kto może i do kiedy się zgłosić · „mały
      ZUS plus 2027” · A · apply by 31 January 2027 (a Sunday, so 1 February: verify) with ZUS ZUA
      or ZZA, code 05 90 or 05 92 · ustawa o systemie ubezpieczeń społecznych art. 18c, zus.pl „Mały
      ZUS Plus: nowe zasady od 2026 r.” · UNVERIFIED: the new 36-of-60-months counting from 2026 and
      whether those who used up 36 months can start a new period in January 2027 (one press source);
      revenue limit test against 2026 income; the 2027 amounts (press: 469,85 zł without sickness
      insurance) wait for the official ZUS table. Gap: no post; `wakacje-skladkowe-zus` covers only
      the holiday. Signal: infor.pl, firmove.pl, 2026-12. Link `wakacje-skladkowe-zus`,
      `skladki-zus-2027`
- [ ] **NEW** `zmiana-formy-opodatkowania-2027` — Do kiedy zmienisz formę opodatkowania na 2027 r.?
      · „zmiana formy opodatkowania 2027” · A · not before 2026-12-28; deadline 20 February 2027
      (verify) · PIT act art. 9a, ryczałt act art. 9, podatki.gov.pl, biznes.gov.pl (CEIDG) · answer
      the deadline and the procedure only, not which form pays off (that is calculator territory) ·
      link `ryczalt-ksef`
- [x] **UPDATE** blog/tokeny-ksef-po-2026 (PL, EN, UK): the „what is still open” list says API
      2.10.0 runs only on TEST with no production date; the 2.10.1 changelog (2026-11-26) schedules
      the `rev2` token endpoints for DEMO on 30.12.2026 and PROD on 01.01.2027 (source:
      https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md)
- [x] **UPDATE** certyfikaty-vs-tokeny-ksef: the table row for an office serving many clients says
      „certyfikat typ 1 (lub token)”; a token works only in the one context it was generated in and
      the office cannot use a client's token, so „lub token” needs „jeden token na każdy kontekst
      klienta” (PL, EN, UK) (source:
      https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf,
      s. 36–38)
- [x] **UPDATE** blog/tokeny-ksef-po-2026 (PL, EN): the API team published draft token rules on
      2026-11-06: from 2027-01-01 new `rev2` endpoints, default validity 90 days (max 365), approval
      step for tokens requested after a token login, 100 tokens per context, tokens from the old
      endpoints valid 90 days, pre-2027 tokens valid to 2027-11-30, old endpoints withdrawn
      2027-09-30. Draft open to 2026-11-20, not law; update the „what is still open” list and the
      comparison table note (source: https://github.com/CIRFMF/ksef-api/issues/885) · brief
      `tokeny-ksef-po-2026.md` fact 15 · wait until after 2026-11-20 if the draft may change

Planned 2026-10-20 from Search Console (2026-09-19 to 2026-10-16) and a scan of what Polish tax
sites published in the last month. Trade-press items are topic signals only: every fact still needs
a Tier 1–3 source.

- [x] **UPDATE** `najczestsze-bledy-walidacji-fa3`: section 3 lists `Nazwa` as a required
      `Podmiot2/DaneIdentyfikacyjne` field, but the XSD has it in an optional sequence (art. 106e
      ust. 5 pkt 3 cases); `KodKraju` before `NrID` is optional too and `BrakID` is not mentioned.
      Same in EN (source: https://crd.gov.pl/wzor/2025/06/25/13775/schemat.xsd, `Podmiot2`)
- [x] **UPDATE** `faktura-zagraniczna-ksef`: the `P_18` = `1` table row says reverse charge applies
      to „usługi ze stawką `np I` lub `np II`”; the schema ties `P_18` to whether the buyer settles
      the tax, and `np I` also covers goods and supplies (e.g. art. 28e) where the buyer does not.
      Same over-generalisation in EN/UK and in `fa3-information-sheet.md` l. 702-704 (source:
      https://crd.gov.pl/wzor/2025/06/25/13775/schemat.xsd, P_18 and P_13_8 annotations)
- [x] **UPDATE** `usuniecie-faktury-ksef`: the sentence „Za wystawioną uznaje się ją w dniu
      przesłania do KSeF, a za otrzymaną w dniu nadania numeru” drops the condition that P_1 equals
      the send day (art. 106na ust. 1; otherwise offline24 dated P_1) and the art. 106gb ust. 4
      receipt exception (art. 106na ust. 4) (source:
      https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf,
      pkt 1.4 and 5.1)
- [x] **UPDATE** `faktura-zagraniczna-ksef`: the `P_18A` section says MPP „nie ma zastosowania w
      transakcjach zagranicznych” and calls `2` the „domyślna wartość”; no source supports the
      blanket rule. Replace it with the schema conditions (over 15 000 zł, Annex 15, supply „na
      rzecz podatnika”) and mark WDT/export/reverse-charge `2` as following from them (source:
      https://crd.gov.pl/wzor/2025/06/25/13775/schemat.xsd)
- [x] **UPDATE** `ksef-checklist-przygotowanie` — refresh as „KSeF: checklista na 1 stycznia 2027” ·
      date-driven · A, K · 2026-12-01 · brief `checklist-przygotowanie.md` (its penalty facts are
      stale), `sankcje-ksef-ud477.md` · End of art. 145m limit and 145n cash-register invoices,
      tokens, penalties deferred (MF 2026-09-16, UD477 not enacted). Link the existing posts on
      each.
- [ ] **UPDATE** `ksef-scisla-walidacja-xml-19-10` — rejection was announced for PROD from
      2026-10-19; once CIRFMF confirms it is live, switch the post from future to present tense and
      lead with „KSeF odrzuca…” · M, K · now · CIRFMF `faktury/weryfikacja-faktury.md`,
      `api-changelog.md` · Interim update 2026-10-24 (`content/ksef-scisla-walidacja-xml`): date
      passed, post now says the docs have not confirmed enforcement. Skip until 2026-11-07, then
      re-check the changelog and issue #718 before the present-tense switch. Re-checked 2026-11-08
      (`content/ksef-scisla-walidacja-xml-19-10`): changelog still 2.9.0, #718 no posts since 24.06;
      post dated „stan na 8 listopada”. Re-checked 2026-11-22: changelog 2.10.0 (TEST 16.11, no XML
      entry), #718 no posts since 24.06; post dated „stan na 22 listopada”. Re-checked 2026-12-13:
      changelog 2.10.1 (PROD 01.12) and 2.11.0 (PROD 10.12), no XML entry; #718 no posts since
      24.06; post dated „stan na 13 grudnia”. Skip until 2026-12-27, then re-check again.
- [x] **UPDATE** `najczestsze-bledy-walidacji-fa3` — open with a direct answer to „co znaczy błąd
      walidacji” in the first 100 words, then the list; mention the strict-XML rejections from 19.10
      and link that post · „błąd walidacji co to znaczy” · A · GSC ~74 impr at pos 7–14 · brief
      `bledy-walidacji-fa3.md`
- [x] `mpp-split-payment-ksef` — Split payment (MPP) na fakturze w KSeF · „MPP KSeF” / „split
      payment KSeF” · K, A · Broszura FA(3) `P_18A`, KIS interpretation
      0114-KDIP1-1.4012.566.2026.1.MM of 22.09.2026 (UNVERIFIED, via infor.pl 2026-10-17) · No
      coverage on our side; strong validator fit (Adnotacje rules).
- [x] **UPDATE** `tokeny-ksef-po-2026` — check the token decision for new details before 31.12:
      validity 1–365 days and renewal only with the owner's consent are reported by infor.pl
      (2026-10-07, citing interpelacja 19230) but UNVERIFIED; still no legal act · A, M · 2026-12-01
      · brief `rozporzadzenie-ksef-i-tokeny.md`
- [x] `wspolnota-mieszkaniowa-ksef` — Wspólnota mieszkaniowa i spółdzielnia a KSeF · „wspólnota
      mieszkaniowa KSeF” · K, A (zarządca) · FAQ, MF training PDF `/media/hb0mye13/` · Signal:
      infor.pl 2026-09-01; MF answer to interpelacja 17044 reportedly rules out an exclusion
      (UNVERIFIED). Cover VAT-exempt wspólnoty and the art. 145m limit.
- [x] `terminy-ksef-data-wystawienia` — Data wystawienia, przesłania i otrzymania faktury w KSeF ·
      „data wystawienia faktury KSeF” · A, K · P2, art. 106na ust. 3 · Signal: infor.pl 2026-10-13.
      Link `awaria-ksef-offline` and `jak-odebrac-fakture-ksef`.
- [x] `najem-lokalu-ksef` — Najem lokalu firmie a KSeF (bez działalności) · „najem KSeF” · A · FAQ,
      PRAWO · Signal: infor.pl 2026-09-11; dates for private landlords UNVERIFIED.
- [x] **UPDATE** `awaria-ksef-offline` — add the case where downloading invoices is unavailable but
      sending works (KOM notice of 2026-10-13 on the 16–17.10 outage) · A, K · KOM

## Evergreen

Ordered by Search Console demand (2026-10-20); the items from `faktura-zaliczkowa-ksef` down had no
matching queries.

- [x] `walidacja-xml-fa3` — Jak sprawdzić XML FA(3) przed wysyłką · „walidacja XML FA(3)” /
      „walidator KSeF” · M · `/ksef-na-okres-obligatoryjny/wsparcie-dla-integratorow` · Core product
      fit; developer voice allowed. ~20 impr of tool intent land on `/` and `/guides`. Also cover
      where the official XSD lives („ksef xml schema”, ~11 impr, no PL page).
- [x] `kody-bledow-ksef` — Kody błędów KSeF i co znaczą · „błąd 450 KSeF" · M · integrator docs ·
      Error codes UNVERIFIED.
- [x] `numer-ksef-gdzie-znalezc` — Numer KSeF: gdzie go znaleźć · „numer KSeF faktury" · A, M · FAQ
- [x] `aplikacja-mobilna-ksef` — Aplikacja mobilna KSeF · „aplikacja mobilna KSeF" · A ·
      `/mobilna-ksef-20/`, APP · infor.pl 2026-10-07 covers offline use in 2027 (UNVERIFIED).
- [x] `ryczalt-ksef` — Ryczałt a KSeF · „ryczałt KSeF" · A · P2
- [x] `faktura-zaliczkowa-ksef` — Faktura zaliczkowa w KSeF · „faktura zaliczkowa KSeF" · K, M · P2
- [x] `samofakturowanie-ksef` — Samofakturowanie w KSeF · „samofakturowanie KSeF" · K · FAQ, P3
- [x] `zalaczniki-ksef` — Załączniki do faktury w KSeF · „załącznik do faktury KSeF" · M, A · FAQ
- [x] `faktura-po-angielsku-ksef` — Faktura KSeF po angielsku · „faktura KSeF po angielsku" · A ·
      FAQ · Link `faktura-zagraniczna-ksef`.
- [x] `przechowywanie-faktur-ksef` — Jak długo KSeF przechowuje faktury · „jak długo faktury w KSeF"
      · K · FAQ
- [x] `kontekst-logowania-ksef` — Kontekst logowania w KSeF · „kontekst logowania KSeF" · A · FAQ
- [x] `faktura-vat-rr-ksef` — Faktura VAT RR w KSeF · „VAT RR KSeF" · A · APP
- [ ] `di-bfk-jpk-v7` — Oznaczenia DI i BFK w JPK_V7 · „JPK_V7 BFK DI" · K · FAQ
- [x] `kurs-waluty-faktura-ksef` — Kurs waluty na fakturze w KSeF · „faktura w walucie KSeF kurs" ·
      K · existing brief `docs/knowledge-base/briefs/kurs-waluty-art-31a.md` · The `/waluty` tool
      already gets this intent.
- [x] `zaw-fa-ksef` — ZAW-FA: kiedy jest potrzebny · „ZAW-FA KSeF" · A, K · P3

## Beyond KSeF: accounting, ZUS, formalities

Since 2026-12-03 the site covers general topics for the same readers (see
`apps/web/content/README.md`). The daily routine takes these after „Next up” is empty, or earlier
when a deadline makes one urgent. Items with a date are moved to „Next up” as **NEW** (ZUS 2027 and
the tax-form deadline went there on 2026-12-10). Ideas below are UNVERIFIED: the researcher confirms
every fact against Tier 1–3 sources (statute, ZUS, GUS, podatki.gov.pl, biznes.gov.pl) first.

- [ ] `limit-zwolnienia-vat-2027` — Limit zwolnienia z VAT w 2027 r. · „limit zwolnienia VAT 2027” ·
      A · before January · VAT act art. 113 · link `zwolniony-z-vat-ksef`
- [ ] `kalendarz-jdg-2027` — Kalendarz JDG 2027: terminy podatków, ZUS i CEIDG miesiąc po miesiącu ·
      „kalendarz podatkowy 2027 JDG” · A · before 1 January 2027 · ordynacja podatkowa art. 12, PIT
      act, VAT act art. 99, zus.pl, podatki.gov.pl · one table of recurring and one-off deadlines
      (JPK_V7, PIT-28/36/36L, ZUS on the 5th/10th/15th/20th by payer type, change of tax form by 20
      February, PIT annual deadlines); weekend shifts for 2027 computed from the calendar and shown.
      Evergreen with a seasonal peak. Link `zmiana-formy-opodatkowania-2027`, `skladki-zus-2027`
- [ ] **UK/EN** for `wakacje-skladkowe-zus` once its 2027 update lands (large Ukrainian JDG
      audience; PKD 2025 already has UK)

## Scheduled maintenance

Dated chores, not for the daily routine's "first unchecked item" pick.

- [ ] **2027-01-02:** remove `featured: true` from `koniec-limitu-10000-zl` and
      `kary-ksef-2027-2028` (pinned on the homepage for the run-up to 1 January 2027), and pin
      whatever matters most then.
- [x] **2026-12-01:** `wakacje-skladkowe-zus`: the description, opening paragraph and dates table
      still lead with the December 2026 window (apply by 30 November). Once it has closed, lead with
      January 2027 (apply 1 to 31 December 2026), drop the December 2026 row and refresh „Stan
      prawny". Brief `wakacje-skladkowe.md`.
- [ ] **2027-01-04:** `wakacje-skladkowe-zus`: recompute the PLN value of the EUR 2 mln revenue
      threshold for applications filed in 2027 (NBP mid-rate from the last working day of 2026),
      move the lead to „any month of 2027", and check whether ZUS has published the 2027
      contribution amounts.
- [ ] **2027-02-03:** `wakacje-skladkowe-zus`: replace the 2026 amounts table with the 2027 one from
      the ZUS contributions page (the 2026 table is dated 2 February 2026). If ZUS has not published
      it yet, move this date forward two weeks.

## Done

Merged items, newest first. One line each; the PR has the details.

- [x] `usuniecie-faktury-ksef` (#143)
- [x] **UPDATE** `kary-ksef-2027-2028`: Podręcznik cz. II pkt 1.7 deduction limit, UD477 status
      (#140)
- [x] **UPDATE** `fa2-vs-fa3-ksef`: `NrKSeF` for FA(2) corrections, 1.04.2026 scope (#137)
- [x] **UPDATE** `faktura-korygujaca-ksef`: `NrKSeFN` tied to the KSeF number, not the date (#135)
- [x] `nota-korygujaca-ksef` (#134)
- [x] `pusta-faktura-pdf-xml` (#133)
- [x] `faktura-poza-ksef-odliczenie-vat` (#131)
- [x] **UPDATE** FAQ `limity-i-wylaczenia`: below-limit schedule, foundations, B2C, rolnicy
      ryczałtowi (#129)
- [x] **UPDATE** `faktura-zagraniczna-ksef`: VAT-exempt taxpayers in scope (#128)
- [x] **UPDATE** `falszywe-faktury-ksef`: deduction period, reporting mechanics (#126)
- [x] `jak-odebrac-fakture-ksef` (#125)
- [x] **UPDATE** `ksef-dla-jdg` + `ksef-od-1-kwietnia-2026`: B2C exclusion citation (#123)
- [x] `faktura-dla-osoby-prywatnej-ksef` (#107)
- [x] `logowanie-ksef` (#94)
- [x] `aplikacja-podatnika-ksef-pierwsza-faktura` (#91)
- [x] `awaria-ksef-offline` (#90)
- [x] `uprawnienia-ksef-ksiegowa` (#89)
- [x] `ksef-scisla-walidacja-xml-19-10` (#88)
- [x] `kary-ksef-2027-2028` (#87)
- [x] `numer-ksef-w-przelewie` (#85)
- [x] `koniec-limitu-10000-zl` (#84)
- [x] `zwolniony-z-vat-ksef` (#83)
- [x] `faktura-z-kasy-fiskalnej-ksef-2027` (#82)
- [x] `tokeny-ksef-po-2026` (#81)
- [x] **UPDATE** penalties postponed to 2028, all existing posts (#80)

<!-- When merged, move the item here as one line: `- [x] slug (#PR)`, newest first. -->
