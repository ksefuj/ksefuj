# Research Brief: Spis z natury (remanent) na 31 grudnia 2026 r. w JDG

**Requested by:** Orchestrator (content planning, topic `taxes`) **Date:** 2026-12-29 **For
content:** PL blog post, slug `spis-z-natury-koniec-roku` (section blog). **Persona:** Ania, JDG
(also useful for księgowa / biuro rachunkowe).

**Freshness:** written in a cloud run without access to official hosts. One test fetch
(`api.sejm.gov.pl/eli/acts/DU/2019/2544`) was refused by the proxy (HTTP 403), so **no fact below
was fetched live in this run**. A grep of `docs/knowledge-base/` and `apps/web/content/` for „spis z
natury”, „remanent” and „2544” finds nothing: **the KB has no material on spis z natury, on the KPiR
regulation, on PIT art. 24 ust. 2 or on VAT art. 14.** Every fact about spis z natury below is
therefore marked `Live: no · UNVERIFIED (not in KB; verify locally)`. Where wording is given, it is
**wording from memory, not verbatim**; it must not be put in quotation marks in the post until it is
read in the official text. Paragraph numbers of the regulation (§ 27 ff.) are also from memory.
Facts reused from the KB give the source brief and that brief's own live-fetch date. Source IDs: [K]
= `kalendarz-jdg-2027.md`, [JST] = `jpk-st-zwolnienie-2026-2028.md`, [KR] =
`ksiegi-rachunkowe-limit-2027.md`, [ZF] = `zmiana-formy-opodatkowania-2027.md`.

## Local verification 2026-12-29 (supersedes the UNVERIFIED facts below)

Live-fetched 2026-12-29 (curl + pdftotext). Where this section and the facts below disagree, this
section wins.

- **V0. The 2019 regulation is no longer in force.** ELI `DU/2019/2544`: status „uznany za
  uchylony”, repealDate 2026-01-01 (from Dz.U. 2021 poz. 2105). The act in force is **Rozporządzenie
  Ministra Finansów i Gospodarki z dnia 6 września 2025 r. w sprawie prowadzenia podatkowej księgi
  przychodów i rozchodów, Dz.U. 2025 poz. 1299** (ELI `DU/2025/1299`, „obowiązujący”, in force
  1.01.2026, no amendments, no t.j.): https://api.sejm.gov.pl/eli/acts/DU/2025/1299/text.pdf. Spis
  rules are in **§ 19–22**, not § 27–29 (in the 2019 act they were § 24–26).
- **V1/V2/V3 (facts 1–3, 7).** § 20 ust. 1: spis „na dzień 1 stycznia, na koniec każdego roku
  podatkowego, na dzień rozpoczęcia działalności w ciągu roku podatkowego, a także w razie utraty w
  ciągu roku podatkowego prawa do opłacania podatku na podstawie ustawy [o ryczałcie], zmiany
  wspólnika, zmiany proporcji udziałów wspólników lub likwidacji działalności”. § 20 ust. 2: no 1
  January spis for whoever drew up the year-end spis; the 31 December spis is entered instead. § 19:
  the book is opened on 1 January or on the day business starts. A ryczałt → KPiR switch from
  1.01.2027 therefore needs a spis on 1.01.2027 (§ 20 ust. 1); confirmed.
- **V4 (facts 9–10).** § 21 ust. 1: spis „sporządzany w sposób staranny i trwały” (no form
  prescribed). § 21 ust. 2 minimum content matches the list in fact 9 **except item 11: only „podpis
  właściciela zakładu (wspólników)”**. The 2019 act (§ 25 ust. 2) also required „podpisy osób
  sporządzających spis”; the 2025 act dropped it. § 21 ust. 3: own goods outside the business and
  third-party goods inside it are included; third-party goods by quantity only, no valuation.
- **V5 (fact 11).** § 22 ust. 1: materiały and towary handlowe at purchase price, or market price on
  the day of the spis if lower; półwyroby, wyroby gotowe and **braki własnej produkcji** at koszt
  wytworzenia; **odpady użytkowe** at an estimated value for further use (not „braki i odpadki po
  cenie użytkowej”). § 22 ust. 3: produkcja niezakończona in services/construction at koszt
  wytworzenia, not below direct materials. § 22 ust. 8: when valuing below purchase price, the unit
  purchase price must be shown at the item.
- **V6 (facts 12, 16).** § 22 ust. 7: „Podatnik jest obowiązany dokonać wyceny najpóźniej w terminie
  14 dni od dnia zakończenia spisu z natury.” The 14 days run from the day the spis is finished and
  cover **valuation only**; § 22 ust. 6 (entry of the value into the book) sets no deadline. Spis
  finished 31.12.2026 → 14.01.2027 (Thursday).
- **V7 (fact 13). No „other date with notification” rule** exists in the 2025 act (nor in the 2019
  act; grep for „zawiadom”, „innym terminie” finds nothing). Do not state it.
- **V8 (fact 15).** The regulation says nothing about a taxpayer with no goods.
- **V9 (fact 14).** PIT art. 24 ust. 2 (t.j. Dz.U. 2026 poz. 592) confirmed: income = revenue minus
  costs, increased/decreased by the difference between closing and opening remanent.
- **V10 (fact 5).** Ryczałt act (t.j. Dz.U. 2025 poz. 843) contains no „spis z natury”; art. 15 ust.
  1 ewidencja confirmed. Karta podatkowa: art. 24 ust. 1 (no duty to keep books).
- **V11 (fact 8).** VAT art. 14 (t.j. Dz.U. 2026 poz. 1263): ust. 5 spis on the day of
  dissolution/cessation; ust. 4 only goods with input-VAT deduction right; **ust. 2: does not apply
  to taxpayers exempt under art. 113 ust. 1 and 9 or art. 113a ust. 1**; information on the spis
  filed no later than the return for the period of cessation.
- **V12 (fact 6).** UoR art. 26 ust. 1 (t.j. Dz.U. 2026 poz. 522) confirmed.
- **Fact 18.** PIT art. 24a ust. 1e pkt 1 exists only in the wording of Dz.U. 2026 poz. 779 (in
  force 1.07.2026); the t.j. poz. 592 has no pkt 1. MF JPK_PD page (updated 2.12.2026) confirms the
  groups (monthly JPK_VAT filers for years after 31.12.2025, the rest incl. quarterly after
  31.12.2026).

**Scope:** ONLY the PIT spis z natury of a JDG on PKPIR (skala or liniowy): who, what, valuation,
deadline, tax role. Pointers only (no detail): ryczałt, karta podatkowa, księgi rachunkowe
(inwentaryzacja under UoR), VAT art. 14 liquidation spis. No tax-saving advice. Tier 1 =
rozporządzenie MF z 23.12.2019 w sprawie prowadzenia podatkowej księgi przychodów i rozchodów (Dz.U.
2019 poz. 2544, as amended; **current t.j. and whether the act is still in force: unconfirmed**, see
V0), PIT act (t.j. Dz.U. 2026 poz. 592), ryczałt act (t.j. Dz.U. 2025 poz. 843), VAT act (t.j. Dz.U.
2026 poz. 1263, per [KR] fact 12), Ordynacja podatkowa (t.j. Dz.U. 2026 poz. 622).

**Target query:** „spis z natury JDG” / „remanent na koniec roku”

**Reader's question (Ania):** „Prowadzę JDG. Czy muszę zrobić spis z natury na 31 grudnia 2026 r.,
co ma się w nim znaleźć i do kiedy muszę go wycenić i wpisać do księgi?”

**Answer in two sentences (conditional, UNVERIFIED):** If Ania is taxed on the skala or liniowy and
keeps a PKPIR, the KPiR regulation (Dz.U. 2019 poz. 2544, § 27 by recollection, if still in force)
requires a spis z natury of her goods, materials, semi-finished and finished products, work in
progress and waste at the end of the tax year, i.e. on 31.12.2026, which then also serves as the
opening spis for 1.01.2027; on ryczałt or karta podatkowa this PKPIR rule does not apply. The spis
must list at least the items, quantities, unit prices and values and be signed, and it is valued at
purchase price (or lower market price) and entered in the PKPIR; if the recalled 14-day deadline is
confirmed, counting from 31.12.2026 it ends on **Thursday 14.01.2027** (date computed; the 14-day
rule and its starting point are not verified).

**What changes the answer:**

- **Form of taxation / records.** Skala or liniowy with PKPIR → spis z natury under the KPiR
  regulation (fact 1). Ryczałt (ewidencja przychodów) or karta podatkowa → no annual PKPIR spis
  (fact 5, UNVERIFIED). Księgi rachunkowe → inwentaryzacja under UoR art. 26 instead (fact 6,
  pointer, UNVERIFIED).
- **Switching ryczałt → skala/liniowy from 1.01.2027.** Opening spis on the day the PKPIR is started
  (fact 7, UNVERIFIED).
- **Event during the year.** Start of business, change of partner or of their shares, liquidation
  each trigger a spis (fact 1, UNVERIFIED).
- **Liquidation of the business (VAT).** Separate VAT spis under VAT art. 14, regardless of PIT form
  (fact 8, pointer, UNVERIFIED).
- **Spis on a different date.** Possible only under the regulation's notification rule (fact 13,
  UNVERIFIED).
- **No goods at all.** The regulation's position on a „zerowy” spis is not known to the KB (fact
  15).
- **Whether Dz.U. 2019 poz. 2544 still governs PKPIR in 2026** (e-księgi / JPK_PKPIR changes from
  2026 could have brought a new regulation): unconfirmed, check first (V0).

## Key Facts (ready to use only after local verification)

### A. Who must make the spis

1. **PKPIR taxpayers draw up a spis z natury on 1 January, at the end of each tax year, on a change
   of partner or of the partners' shares, and on liquidation of the business.** Items covered:
   towary handlowe, materiały (surowce) podstawowe i pomocnicze, półwyroby, produkcja w toku, wyroby
   gotowe, braki i odpadki. Wording from memory, not verbatim: podatnicy są obowiązani sporządzić i
   wpisać do księgi spis z natury [list of items] na dzień 1 stycznia, na koniec każdego roku
   podatkowego, w razie zmiany wspólnika, zmiany proporcji udziałów wspólników lub likwidacji
   działalności. — Rozporządzenie MF z 23.12.2019 w sprawie prowadzenia PKPIR, Dz.U. 2019 poz. 2544,
   § 27 ust. 1 (numbering from memory) · Tier 1 (regulation) · Confidence: MEDIUM (content), LOW
   (paragraph number) · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes
2. **Start of business during the year → spis on the day the business (the PKPIR) starts.** By
   recollection a separate ustęp of § 27 (or a neighbouring paragraph) covers taxpayers starting
   business in the course of the year. Exact wording and location not recalled with confidence. —
   Dz.U. 2019 poz. 2544, § 27 (ust. 2?) · Tier 1 · Confidence: LOW · **Live: no · UNVERIFIED (not in
   KB; verify locally)** · Ania: yes (new JDG)
3. **The year-end spis is also the 1 January spis of the next year.** By recollection the regulation
   says the spis on the end of the tax year is at the same time the spis on 1 January of the
   following year, so one spis as at 31.12.2026 covers both. — Dz.U. 2019 poz. 2544, § 27 (ustęp not
   recalled) · Tier 1 · Confidence: MEDIUM · **Live: no · UNVERIFIED (not in KB; verify locally)** ·
   Ania: yes
4. **Who: PIT taxpayers keeping a PKPIR (skala, art. 27 PIT; liniowy, art. 30c PIT).** The KB
   confirms the forms of taxation and that PKPIR is the record of PIT taxpayers outside księgi
   rachunkowe ([JST] fact 5: PIT art. 24a ust. 1e names taxpayers „prowadzące podatkową księgę
   przychodów i rozchodów, księgi rachunkowe lub ewidencję środków trwałych”; [ZF] fact 10: skala
   art. 27 ust. 1, liniowy art. 30c ust. 1). That the spis duty attaches to PKPIR keepers is from
   the KPiR regulation (fact 1, UNVERIFIED). — PIT t.j. Dz.U. 2026 poz. 592 · Tier 1 · Confidence:
   HIGH (KB parts), see fact 1 for the spis duty · Live: yes, 2026-12-17 ([JST]) / 2026-12-03 ([ZF]
   via [IKE]); not fetched in this run · Ania: yes

### B. Who need not (pointers)

5. **Ryczałt (ewidencja przychodów) and karta podatkowa: no annual PKPIR spis.** Ryczałt taxpayers
   keep an ewidencja przychodów (ryczałt act art. 15 ust. 1; [JST] fact 2 quotes ust. 1 only for the
   wykaz środków trwałych), not a PKPIR, so the KPiR regulation's § 27 does not reach them. By
   recollection the ryczałt rules contain a spis duty only on specific events (e.g. liquidation /
   resignation), not at each year end. No KB source covers this. — ryczałt act t.j. Dz.U. 2025 poz.
   843; regulation on ewidencja przychodów (act identifier not in KB) · Tier 1 · Confidence: MEDIUM
   (no annual spis), LOW (event-based duties) · **Live: no · UNVERIFIED (not in KB; verify
   locally)** · Ania: yes (one sentence)
6. **Księgi rachunkowe: inwentaryzacja under UoR art. 26, not the PKPIR spis.** Pointer only. The KB
   holds UoR t.j. Dz.U. 2026 poz. 522 for art. 2, 3 and 12 ([KR], live 2026-12-23) but **no text of
   art. 26**. · Tier 1 · Confidence: MEDIUM · **Live: no · UNVERIFIED (art. 26 not in KB; verify
   locally)** · Ania: no (accountants only)
7. **Ryczałt → skala/liniowy from 1.01.2027: opening spis when the PKPIR is started.** By
   recollection the KPiR regulation requires a taxpayer who starts keeping the book to draw up a
   spis as at the day the book is opened (same provision as fact 2 or a separate one). Whether a
   former ryczałt taxpayer can rely on the 1 January rule (fact 1) or the „start of keeping the
   book” rule is not known to the KB. The switch procedure itself is in [ZF] (statement by the 20th
   of the month after the first 2027 revenue; facts 1–3, HIGH, live 2026-12-19/28). — Dz.U. 2019
   poz. 2544 (§ not recalled) · Tier 1 · Confidence: LOW · **Live: no · UNVERIFIED (not in KB;
   verify locally)** · Ania: yes (if she switches)
8. **Separate topic: VAT spis z natury on liquidation (VAT act art. 14).** On ceasing taxable
   activity (likwidacja / wykreślenie) a VAT payer covers with a spis z natury the goods for which
   input VAT was deductible, and VAT is due on them; this is a VAT rule, independent of the PIT form
   (ryczałt included). Pointer only; detail (ust. numbers, notification to the tax office, deadline,
   VAT-exempt taxpayers) not in KB. The KB holds the VAT t.j. Dz.U. 2026 poz. 1263 only for art. 113
   ([KR] fact 12). — VAT act art. 14 · Tier 1 · Confidence: MEDIUM · **Live: no · UNVERIFIED (not in
   KB; verify locally)** · Ania: yes (one sentence, „don't confuse”)

### C. Content of the spis

9. **Minimum content (list from memory, not verbatim):** (1) imię i nazwisko właściciela zakładu /
   nazwa firmy; (2) data sporządzenia spisu; (3) numer kolejny pozycji arkusza spisu; (4)
   szczegółowe określenie towaru i innych składników; (5) jednostka miary; (6) ilość ustalona w
   czasie spisu; (7) cena w złotych i groszach za jednostkę miary; (8) wartość = ilość × cena
   jednostkowa; (9) łączna wartość spisu z natury; (10) klauzula „Spis zakończono na pozycji …”;
   (11) podpisy osób sporządzających spis i podpis właściciela zakładu (wspólników). — Dz.U. 2019
   poz. 2544, § 27–29 (exact paragraph not recalled) · Tier 1 · Confidence: MEDIUM (list), LOW
   (numbering) · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes
10. **Signatures and closing clause:** see items (10)–(11) of fact 9. Whether an electronic spis /
    electronic signature is accepted is not known to the KB (open question). · Tier 1 · Confidence:
    MEDIUM · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes

### D. Valuation and entry into the PKPIR

11. **Valuation rules (from memory, not verbatim):** towary handlowe, materiały, by ceny zakupu lub
    nabycia, or by ceny rynkowe on the day of the spis if lower; półwyroby, produkcja w toku and
    wyroby gotowe by koszt wytworzenia; braki i odpadki by cena użytkowa (estimated usable value). —
    Dz.U. 2019 poz. 2544, § 29 or neighbouring § (not recalled) · Tier 1 · Confidence: MEDIUM ·
    **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes (towary handlowe at purchase
    price is the practical case for her)
12. **Deadline to value and enter: 14 days (backlog claim, recalled, not verified).** Starting point
    unclear in memory: from the day „na który” the spis is drawn up or from the day it was drawn up.
    Also unclear: whether the 14 days cover only the valuation or also the entry into the PKPIR. —
    Dz.U. 2019 poz. 2544 (§ not recalled) · Tier 1 · Confidence: LOW · **Live: no · UNVERIFIED (not
    in KB; verify locally)** · Ania: yes
13. **Spis on another date than 31 December: only after notifying the tax office in advance
    (recalled: 14 days before; not verified).** Also not verified: whether a short window around
    year end is allowed without notification, and whether a spis made on another date must be
    adjusted to the 31.12 state. — Dz.U. 2019 poz. 2544, § 27 (ustęp not recalled) · Tier 1 ·
    Confidence: LOW · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes (one
    sentence; for a spis as at 31.12.2026 the notification deadline has passed on 2026-12-29 in any
    case, if it is 14 days)

### E. Tax role

14. **Mechanism (no advice): PIT art. 24 ust. 2.** For PKPIR taxpayers, income from business is the
    difference between revenue and costs, increased by the excess of the closing over the opening
    remanent, or decreased by the excess of the opening over the closing remanent (wording from
    memory, not verbatim). Effect: purchases booked as costs during the year are corrected for goods
    still in stock at year end. The KB holds PIT t.j. Dz.U. 2026 poz. 592 but no text of art. 24
    ust. 2 (grep finds no quote). — PIT act art. 24 ust. 2 · Tier 1 · Confidence: HIGH (mechanism),
    MEDIUM (exact wording) · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes

### F. „Zerowy” spis

15. **Not settled.** The recalled text of § 27 imposes the spis for the listed items; the KB does
    not know whether the regulation addresses a taxpayer with no goods at all (e.g. a service JDG).
    The post may not say a zero spis is a legal requirement, nor that it is not, until the text is
    read. If the text is silent, write that the regulation does not say, and that drawing up a spis
    with value 0 zł is practice, not a stated rule (and then cite no source for the practice). ·
    Tier 1 · Confidence: LOW · **Live: no · UNVERIFIED (not in KB; verify locally)** · Ania: yes
    (most freelancers have no stock)

### G. Dates if the post ships in January

16. **14 days from 31.12.2026 = Thursday 14.01.2027** (computed with `date`: 2026-12-31 Thursday +14
    days = 2027-01-14 Thursday). Counting method: the day of the event not counted, which is the
    Ordynacja art. 12 § 1 rule by recollection (not in KB; whether Ordynacja even applies to a
    regulation deadline on records is open). 14.01.2027 is not a Saturday or holiday, so the weekend
    shift question (Ordynacja art. 12 § 5, [K] fact 1, HIGH, live 2026-12-19) does not arise. 2027
    holidays in the window: 1.01 (Fri) and 6.01 (Wed) ([K] fact 4, HIGH, live 2026-12-19); they do
    not change a calendar-day count. · Confidence: HIGH (arithmetic), LOW (that the rule is 14 days
    from 31.12, fact 12) · Live: arithmetic computed 2026-12-29 · Ania: yes. **If the post ships
    after 31.12.2026:** the spis is as at 31.12.2026 regardless of when the article is read; the
    article must not imply that a spis made later „counts” for 31.12 without the adjustment rule
    (fact 13).

### H. Consequences of not doing it

17. **Left out (no Tier 1 source read).** Possible links (księga nierzetelna under Ordynacja art.
    193; Kodeks karny skarbowy) are not in the KB; the KB holds Ordynacja t.j. Dz.U. 2026 poz. 622
    only for art. 12 § 5. Do not state any consequence in the post. · **Live: no · UNVERIFIED (not
    in KB)** · listed as Open question 6

### I. JPK_PKPIR link

18. **PKPIR is sent as JPK_PKPIR by the annual-return deadline (30.04.2027 for 2026), for the groups
    covered.** PIT art. 24a ust. 1e pkt 1 (wording of Dz.U. 2026 poz. 779, from 1.07.2026): PKPIR
    sent „do dnia upływu terminu złożenia zeznania, o którym mowa w art. 45 ust. 1”. First year by
    group: art. 66 ust. 1 of the act of 29.10.2021 (Dz.U. 2021 poz. 2105): tax years starting after
    31.12.2025 (pkt 1) or after 31.12.2026 (pkt 2); MF page: pkt 1 = monthly JPK_VAT filers, pkt 2 =
    the rest incl. quarterly filers. Reading (MEDIUM): a JDG on JPK_V7M sends JPK_PKPIR for 2026 by
    30.04.2027. JPK_ST is exempt for 2026–2028 (Dz.U. 2026 poz. 1695 § 1); JPK_PKPIR is not. — [JST]
    facts 1, 5–7 (live 2026-12-17); [K] facts 9, 26–27 (live 2026-12-19) · Tier 1 (+ Tier 3 for
    groups) · Confidence: HIGH (deadline, exemption), MEDIUM (groups) · Live: yes (briefs); not
    fetched in this run · Ania: yes
19. **Whether spis z natury values appear in JPK_PKPIR: NOT IN KB.** By recollection the JPK_PKPIR
    structure has a section for spis z natury values (start/end of year), but the KB holds no
    JPK_PKPIR schema or MF description of it. Do not state it. · **Live: no · UNVERIFIED (not in KB;
    verify locally)** · Ania: yes (if confirmed)

## Open questions (the post must NOT answer these definitively)

1. Is Dz.U. 2019 poz. 2544 still the KPiR regulation in force for 2026, is there a tekst jednolity,
   and did the e-księgi changes (PIT art. 24a ust. 1e from 2026, JPK_PKPIR) bring amendments or a
   new regulation that renumbered or changed the spis rules?
2. Exact paragraph numbers and wording of: the duty (fact 1), start of business / start of the book
   (facts 2, 7), year-end = 1 January spis (fact 3), content (fact 9), valuation (fact 11), deadline
   (fact 12), other-date notification (fact 13).
3. 14-day deadline: starting point (day „na który” vs day drawn up), and whether it covers valuation
   only or also entry into the PKPIR (fact 12).
4. „Zerowy” spis (fact 15).
5. Electronic spis and electronic signatures (fact 10).
6. Consequences of no spis / wrong spis (Ordynacja art. 193, KKS): no Tier 1 text read (fact 17).
7. Ryczałt: event-based spis duties under the ryczałt act or the ewidencja regulation (liquidation,
   leaving ryczałt) (facts 5, 7).
8. VAT art. 14: which ustęp, notification deadline, applicability to VAT-exempt (art. 113) taxpayers
   (fact 8).
9. JPK_PKPIR: does the structure carry spis values (fact 19)?
10. Whether a JDG that does not sell goods (pure services) must draw up a spis at all — overlaps
    with question 4.

## To verify locally (before publishing)

| #   | Claim                                                                             | Act and provision                                                                         | Where to check                                                                                                                                                                                  |
| --- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| V0  | KPiR regulation in force for 2026, t.j., amendments, possible replacement         | Rozporządzenie MF z 23.12.2019 w sprawie prowadzenia PKPIR, Dz.U. 2019 poz. 2544          | **Unconfirmed address:** ELI `https://api.sejm.gov.pl/eli/acts/DU/2019/2544` (metadata: status, „references”/t.j. list) and `/text.pdf`; ISAP search „podatkowej księgi przychodów i rozchodów” |
| V1  | Who must, events, item list (fact 1)                                              | same, § 27 ust. 1 (?)                                                                     | text of the act / current t.j. found in V0                                                                                                                                                      |
| V2  | Start of business; start of keeping the book; ryczałt → PKPIR switch (facts 2, 7) | same, § 27 (?) and the paragraph on starting the book                                     | same                                                                                                                                                                                            |
| V3  | Year-end spis = 1 January spis (fact 3)                                           | same, § 27 (?)                                                                            | same                                                                                                                                                                                            |
| V4  | Minimum content, closing clause, signatures (facts 9, 10)                         | same, § 27–29 (?)                                                                         | same                                                                                                                                                                                            |
| V5  | Valuation rules (fact 11)                                                         | same, § 29 (?)                                                                            | same                                                                                                                                                                                            |
| V6  | 14-day deadline, starting point, valuation vs entry (facts 12, 16)                | same                                                                                      | same                                                                                                                                                                                            |
| V7  | Spis on another date, notification period (fact 13)                               | same, § 27 (?)                                                                            | same                                                                                                                                                                                            |
| V8  | „Zerowy” spis (fact 15)                                                           | same (look for any provision; silence = „rozporządzenie tego nie mówi”)                   | same; optionally podatki.gov.pl PKPIR guidance (Tier 3)                                                                                                                                         |
| V9  | Remanent mechanism, wording (fact 14)                                             | PIT act art. 24 ust. 2, t.j. Dz.U. 2026 poz. 592                                          | https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf (URL in KB, [ZF])                                                                                                                         |
| V10 | Ryczałt: no annual spis; event-based duties (fact 5)                              | ryczałt act t.j. Dz.U. 2025 poz. 843 (art. 15 ff.); regulation on ewidencja przychodów    | https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf (URL in KB, [ZF]); ewidencja regulation identifier: find in ISAP                                                                          |
| V11 | VAT liquidation spis (fact 8)                                                     | VAT act art. 14, t.j. Dz.U. 2026 poz. 1263                                                | ELI Dz.U. 2026 poz. 1263 text (t.j. cited in [KR] fact 12; URL not in KB, find via ELI)                                                                                                         |
| V12 | Inwentaryzacja pointer (fact 6)                                                   | UoR art. 26, t.j. Dz.U. 2026 poz. 522                                                     | https://api.sejm.gov.pl/eli/acts/DU/2026/522/text.pdf (URL in KB, [KR])                                                                                                                         |
| V13 | Day counting (fact 16)                                                            | Ordynacja art. 12 § 1, t.j. Dz.U. 2026 poz. 622 (and whether it applies to this deadline) | https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf (URL in KB, [K])                                                                                                                          |
| V14 | Consequences (fact 17)                                                            | Ordynacja art. 193; KKS                                                                   | Ordynacja URL above; KKS t.j. via ELI                                                                                                                                                           |
| V15 | Spis values in JPK_PKPIR (fact 19)                                                | JPK_PKPIR structure (MF)                                                                  | https://www.podatki.gov.pl/podatki-firmowe/jednolity-plik-kontrolny/jpk_pd/jpk_pd (URL in KB, [JST]) and the structure description linked there                                                 |

## Suggested Sources Section

For the „Źródła” footer (only after V0–V9 are confirmed; URLs below already appear in the KB):

- Rozporządzenie Ministra Finansów i Gospodarki z dnia 6 września 2025 r. w sprawie prowadzenia
  podatkowej księgi przychodów i rozchodów (Dz.U. 2025 poz. 1299), § 19–22:
  https://api.sejm.gov.pl/eli/acts/DU/2025/1299/text.pdf (the 2019 act, Dz.U. 2019 poz. 2544, is
  repealed from 1.01.2026; see Local verification)
- Ustawa o PIT, t.j. Dz.U. 2026 poz. 592, art. 24 ust. 2, art. 24a ust. 1e:
  https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf
- Ustawa o zryczałtowanym podatku dochodowym, t.j. Dz.U. 2025 poz. 843:
  https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf
- Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12:
  https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf
- MF, JPK_PD: https://www.podatki.gov.pl/podatki-firmowe/jednolity-plik-kontrolny/jpk_pd/jpk_pd

Internal links: `/blog/kalendarz-jdg-2027` (30.04 deadlines, JPK_PKPIR),
`/blog/zmiana-formy-opodatkowania-2027` (ryczałt → skala/liniowy),
`/blog/ksiegi-rachunkowe-limit-2027` (books instead of PKPIR).

## Warning: Common Misconceptions (to check, not to state as fact)

- **„Na ryczałcie też robisz remanent na koniec roku.”** By recollection not under the PKPIR rule
  (fact 5, UNVERIFIED).
- **Mixing the PIT spis with the VAT art. 14 spis on liquidation.** Different acts, different
  purposes (fact 8).
- **„Spis wysyłasz do urzędu skarbowego.”** Nothing in the KB supports a filing duty for the
  year-end spis; it is entered in the PKPIR (fact 1). Not verified either way.
- **„Spis wyceniasz po cenie sprzedaży.”** By recollection: purchase price or lower market price
  (fact 11, UNVERIFIED).
- **„JPK_ST zwolnione = e-księgi zwolnione.”** Only JPK_ST for 2026–2028; JPK_PKPIR stays ([JST],
  fact 18).

## Freshness Markers

- KPiR regulation status / t.j. (V0) → check before publication and at each JPK_PD change.
- 14-day deadline for the 31.12.2026 spis → content time-sensitive until 14.01.2027 (if confirmed).
- JPK_PKPIR first-year groups (art. 66 ust. 1 of Dz.U. 2021 poz. 2105) → see [JST], [K] fact 27.
