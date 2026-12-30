# Research Brief: Zamknięcie JDG a VAT-Z od 2027 r.

**Requested by:** Orchestrator (content planning) **Date:** 2026-12-30 **For content:** PL blog post
(working title „Zamykam JDG: VAT-Z czy samo wykreślenie z CEIDG?”), persona Ania (JDG, czynny
podatnik VAT, closing her firm).

**Reader's question:** „Zamykam JDG. Czy od 2027 r. muszę jeszcze składać VAT-Z, czy wystarczy
wykreślenie z CEIDG?”

**Target query:** „vat-z 2027”, „zamknięcie jdg vat-z”, „wykreślenie z ceidg a vat-z”, „likwidacja
działalności czynny podatnik vat”

**Answer in two sentences:** The knowledge base cannot confirm that from 1.01.2027 removal from
CEIDG replaces VAT-Z: the only KB reading of Dz.U. 2026 poz. 1270 (live, 2026-12-14) records its
art. 113 / 113a changes and nothing about art. 96, while the current art. 96 ust. 6 (from statute
knowledge, not read in this run, verify) obliges a registered VAT taxpayer who stops taxable
activity to notify the tax office (VAT-Z) within 7 days. Whatever the VAT-Z answer turns out to be,
a czynny taxpayer closing the firm still files the last JPK_V7 by the 25th (art. 99, HIGH), covers
goods with an input-VAT deduction right with a spis z natury on the day of cessation and reports it
no later than in the return for that period (art. 14 ust. 4–5, read locally 2026-12-29), and from
1.01.2027 issues any B2B invoice for the final sales through KSeF (art. 145m ends 31.12.2026).

**What changes the answer:**

- **The actual text of poz. 1270 on art. 96.** The lead (press only) says the act changes art. 96
  (ust. 6 / VAT-Z) so that a CEIDG deletion application is enough. NOT IN KB. If confirmed, the
  post's headline answer flips for JDGs in CEIDG; companies (KRS) and taxpayers outside CEIDG would
  need checking separately. Facts 1–3.
- **Entry-into-force and transitional rules of poz. 1270** for an art. 96 change (poz. 1270 art. 9:
  in force 1.01.2027 with exceptions; KB knows only that art. 113 changes are not among the
  exceptions). A cessation in late December 2026 whose 7-day window runs into January 2027 may fall
  under either rule. Fact 3; Unsettled.
- **VAT status:** czynny vs zwolniony (art. 113). The art. 14 spis does not apply to art. 113 / 113a
  exempt taxpayers (art. 14 ust. 2, fact 8). Whether VAT-Z applies to a „podatnik VAT zwolniony”
  registered under art. 96: NOT IN KB.
- **Ceasing taxable activity vs ceasing only some of it / suspension (zawieszenie):** VAT-Z under
  the current art. 96 ust. 6 is tied to ceasing taxable activity (statute knowledge, verify);
  suspension is a different CEIDG entry. Not covered by the KB.
- **Goods / fixed assets on hand at closing:** only then does the art. 14 spis and VAT on them arise
  (fact 8).
- **Buyers of the final sales:** B2B invoices go through KSeF from 1.01.2027; consumer invoices are
  outside KSeF (art. 106ga ust. 2 pkt 4). Fact 10.

**Provenance:** written in a cloud run. Official hosts return proxy 403 from this environment (one
test fetch of `https://api.sejm.gov.pl/eli/acts/DU/2026/1270` on 2026-12-30: proxy 403,
`connect_rejected`). **No fact was fetched live in this run.** „Live” below gives the date on which
another KB brief recorded a live reading of the same text, or „no”. Facts marked **STATUTE
KNOWLEDGE** are recalled from the statute, were not read in this run and are not in the KB: they
must not be quoted or stated in the post until a human reads the provision. No press, blog or
adviser material is used; the press lead is recorded only as a lead.

## Key Facts (ready to use)

### A. Does poz. 1270 change VAT-Z? (lead)

1. **Dz.U. 2026 poz. 1270 exists: ustawa z 4.09.2026 amending the VAT Act, mostly in force
   1.01.2027.** KB summary: „not KSeF (adds art. 113 ust. 1a, admin relief)”. The phrase „admin
   relief” is not explained anywhere in the KB.
   - Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1270 (KB: `CHANGELOG.md`, catch-up run
     2026-04-01 → 2026-10-07; `WATCHLIST.md` baseline lists it as an amending act of t.j. Dz.U. 2026
     poz. 1263).
   - Tier 1. Confidence: HIGH (existence, date). Live: yes, 2026-12-14 (Judge, per
     `limit-zwolnienia-vat-2027.md` „Live verification”). Ania: yes (source footer).

2. **What the KB actually read in poz. 1270: art. 1 pkt 29–30 (art. 113 ust. 1a, art. 113a), art. 5
   (2026 sales under old rules), art. 9 (in force 1.01.2027; pkt 29 and 30 not among exceptions).**
   Verbatim, art. 1 pkt 29 (new art. 113 ust. 1a): „Do wartości sprzedaży, o której mowa w ust. 1,
   wlicza się również czynności, o których mowa w art. 13 ust. 3, dokonywane przez podatnika, u
   którego sprzedaż jest zwolniona od podatku na podstawie ust. 1 lub 9.” Other KB briefs record
   that poz. 1270 also changes cross-references in art. 96b ust. 2 („ust. 3 pkt 1–3” → „ust. 3 pkt
   1, 2 i 3”, `biala-lista-vat-przelew-15000-zl.md`) and art. 106b ust. 3 pkt 2 („art. 117 pkt 1” →
   „art. 117 ust. 1 pkt 1”, `dzialalnosc-nierejestrowana-ksef.md`).
   - Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1270 (`limit-zwolnienia-vat-2027.md` „Live
     verification (2026-12-14)”).
   - Tier 1. Confidence: HIGH (for what is quoted). Live: yes, 2026-12-14. Ania: no (context).
   - Those two checks (live 2026-10-26 and 2026-11-02) were scoped to art. 96b and art. 106b
     respectively; their „only” refers to changes within those articles.
   - The Judge's note „No other change to art. 113” concerns art. 113 only. It is **not** a
     statement that poz. 1270 leaves art. 96 untouched.

3. **Poz. 1270 and art. 96 ust. 6 (VAT-Z): NOT IN KB / UNVERIFIED.** No KB brief, extract or
   changelog entry quotes, summarises or rules out any change to art. 96 by poz. 1270. The lead
   (press only, article numbers in the press reportedly differ from the act) is that a taxpayer who
   files a CEIDG deletion application no longer files VAT-Z separately. Unknown: whether the change
   exists, which art. 1 pkt makes it, its wording, whether it covers only CEIDG entrepreneurs,
   whether CEIDG data then counts as the zgłoszenie, its entry-into-force date and any transitional
   rule.
   - Source to read: https://api.sejm.gov.pl/eli/acts/DU/2026/1270 (art. 1, all points amending art.
     96; art. 9). Consolidated text: https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf (art. 96
     before the change).
   - Tier 1. Confidence: LOW (lead only). Live: no. Ania: yes (this is the headline). **Do not
     publish the headline answer until verified.**

### B. VAT-Z and the VAT register today (art. 96)

4. **Current art. 96 ust. 6: registered taxpayer who ceases taxable activity notifies the naczelnik
   urzędu skarbowego (form VAT-Z) within 7 days of ceasing; the naczelnik then removes the taxpayer
   from the VAT register.** STATUTE KNOWLEDGE, not read in this run, verify. Exact wording, whether
   the removal is „z urzędu” on the basis of the notification, and the treatment of a podatnik VAT
   zwolniony are NOT IN KB.
   - Source to read: Dz.U. 2026 poz. 1263, art. 96 ust. 6 (and ust. 7–8 if they deal with the same
     notification): https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
   - Tier 1. Confidence: MEDIUM (statute knowledge). Live: no. KB: no. Ania: yes.

5. **Ex officio removal from the VAT register (art. 96 ust. 9 and 9a).** STATUTE KNOWLEDGE, not read
   in this run, verify: the naczelnik removes a taxpayer from the register without notifying it in
   listed cases (ust. 9) and may remove it in others (ust. 9a); the lists include situations such as
   a taxpayer who does not exist, cannot be contacted, or has not performed taxable activity.
   Whether a CEIDG deletion is itself one of the listed grounds today: NOT IN KB. Do not list the
   grounds in the post from this brief.
   - Source to read: Dz.U. 2026 poz. 1263, art. 96 ust. 9, 9a (and any related ust. 9h–9j on
     restoration): https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
   - Tier 1. Confidence: LOW (detail of the lists). Live: no. KB: no. Ania: partly (one sentence:
     the office can also remove you itself).

6. **Wykaz podatników VAT (biała lista) shows removed taxpayers without bank accounts.** Art. 96b
   ust. 4 pkt 1 (KB paraphrase): for unregistered and removed („wykreślonych”) entities the wykaz
   does not contain account numbers; the wykaz can be checked „na wybrany dzień, przypadający nie
   wcześniej niż w okresie 5 lat poprzedzających rok, w którym podmiot jest sprawdzany”.
   - Source: Dz.U. 2026 poz. 1263, art. 96b ust. 1–4, 8:
     https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf (`biala-lista-vat-przelew-15000-zl.md`
     fact 16).
   - Tier 1. Confidence: HIGH. Live: yes, 2026-10-26 (that brief). Ania: optional (why buyers'
     payments to her account may be refused after removal; practical note, ours).

### C. What CEIDG passes to the tax office

7. **On deletion, CEIDG sends the information to the tax office, GUS, ZUS and KRUS by the next
   working day.** Art. 35 of the CEIDG act: the minister passes „informacji o wykreśleniu
   przedsiębiorcy z CEIDG” electronically by the next working day to the tax office, GUS, ZUS and
   KRUS (KB quote fragment; art. 35 is split into ust. 1 only from 1.11.2028 by Dz.U. 2026 poz. 507
   art. 31 pkt 4). No KB source says that this transfer replaces VAT-Z or removes the taxpayer from
   the VAT register; the KB also found no source saying ZUS deregisters the person automatically
   after a deletion.
   - Source: Ustawa o CEIDG i Punkcie Informacji dla Przedsiębiorcy, t.j. Dz.U. 2026 poz. 30, art.
     35: https://api.sejm.gov.pl/eli/acts/DU/2026/30/text.pdf ; amending act Dz.U. 2026 poz. 507:
     https://api.sejm.gov.pl/eli/acts/DU/2026/507/text.pdf (`pkd-2025.md` fact 27).
   - Tier 1. Confidence: HIGH (transfer exists); NOT IN KB (effect on VAT-Z). Live: yes, 2026-12-03
     (that brief). Ania: yes.
   - **Art. 15 of the CEIDG act (named in the request): NOT IN KB.** The KB cites art. 21a, 22, 32
     and 35 only. Whether art. 15 concerns data passed to the tax office on deletion is unverified;
     the provision the KB holds for deletion is art. 35. Also: per `pkd-2025.md` fact 14, Dz.U. 2026
     poz. 507 rewrote art. 22 ust. 1 (data transfer to CRP KEP, GUS, ZUS, KRUS) from 14.10.2026; the
     new list was read only for PKD, not for VAT-related data.
   - biznes.gov.pl (Tier 3, `pkd-2025.md` fact 3): a deletion application does not require updating
     PKD codes („a deletion application or «informacji o niepodjęciu działalności» does not require
     updating PKD”, KB paraphrase of [S10] https://www.biznes.gov.pl/pl/portal/00119). Live: yes,
     2026-12-03. Ania: optional.

### D. What stays regardless of VAT-Z

8. **VAT spis z natury on cessation (art. 14).** Art. 14 ust. 5: spis on the day of dissolution /
   cessation; ust. 4: covers only goods for which the taxpayer had an input-VAT deduction right;
   ust. 2: does not apply to taxpayers exempt under art. 113 ust. 1 and 9 or art. 113a ust. 1;
   information on the spis is filed no later than the return for the period of cessation (KB
   paraphrase, no verbatim in KB). This is a VAT rule independent of the PIT form (ryczałt
   included). Tax base and rate on those goods, and the treatment of fixed assets: NOT IN KB.
   - Source: Dz.U. 2026 poz. 1263, art. 14: https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
     (`spis-z-natury-koniec-roku.md` „Local verification 2026-12-29”, V11; fact 8 there is
     superseded by V11).
   - Tier 1. Confidence: HIGH (ust. 2, 4, 5 and the reporting deadline as paraphrased); verbatim NOT
     IN KB. Live: yes, 2026-12-29 (local verification recorded in that brief). Ania: yes.
   - Do not confuse with the PIT/PKPIR spis on liquidation (§ 20 ust. 1 of Dz.U. 2025 poz. 1299:
     spis „w razie … likwidacji działalności”; live 2026-12-29, same brief, V1–V3).

9. **Last JPK_V7 and VAT payment by the 25th.** Art. 99 ust. 1: „w terminie do 25. dnia miesiąca
   następującego po każdym kolejnym miesiącu”; ust. 2–3 quarterly. Art. 103 ust. 1–2: payment by the
   25th (monthly / after the quarter). For quarterly filers, art. 109 ust. 3c: the ewidencja for the
   first two months of a quarter is sent monthly. Whether any provision brings the last return
   forward on cessation: NOT IN KB (STATUTE KNOWLEDGE: none recalled for a natural person; verify).
   - Source: Dz.U. 2026 poz. 1263, art. 99, 103, 109 ust. 3c:
     https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf (`kalendarz-jdg-2027.md` facts 13–14).
   - Tier 1. Confidence: HIGH (general deadlines); NOT IN KB (cessation-specific rule). Live: yes,
     2026-10-26 (art. 99) and 2026-12-19 (art. 103, 109 ust. 3c). Ania: yes.

10. **Final B2B invoices from 1.01.2027 go through KSeF.** Art. 145m (paper/electronic invoices up
    to 10 000 zł a month) applies only until 31.12.2026; invoices for consumers are outside KSeF
    (art. 106ga ust. 2 pkt 4). A JDG selling off equipment or stock to a business in January 2027
    issues a structured invoice.
    - Source: Dz.U. 2026 poz. 1263, art. 106ga, 145m:
      https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf (`limit-zwolnienia-vat-2027.md` „Live
      verification”: art. 145m and art. 106ga ust. 2 pkt 4, 6 confirmed; root `CLAUDE.md` KSeF
      summary).
    - Tier 1. Confidence: HIGH. Live: yes, 2026-12-14. Ania: yes.

11. **Access to KSeF invoices after closing the JDG: NOT IN KB.** No MF document in the KB says
    whether a former taxpayer can still log in to KSeF after deletion from CEIDG or removal from the
    VAT register. Our published post `blog/przechowywanie-faktur-ksef` already says MF has not
    explained this and recommends downloading invoices before closing (our advice, labelled as
    such).
    - Source: `przechowywanie-faktur-ksef.md` fact 16.
    - Tier: n/a (gap). Confidence: n/a. Live: no. Ania: yes (one line, as our advice).

12. **CEIDG ex officio deletion over PKD (after 31.01.2027) is a different mechanism.** Art. 12 ust.
    2 of Dz.U. 2025 poz. 1792: entries whose PKD 2007 codes cannot be converted are struck off „z
    urzędu”. Whether such a deletion affects VAT registration: NOT IN KB.
    - Source: https://api.sejm.gov.pl/eli/acts/DU/2025/1792/text.pdf (`pkd-2025.md` facts 23–24).
    - Tier 1. Confidence: HIGH (deletion rule); NOT IN KB (VAT effect). Live: yes, 2026-12-03. Ania:
      no (only if her entry has no PKD code).

## Unsettled Questions (do not answer definitively)

- Does poz. 1270 amend art. 96 ust. 6 (or add a new ust.) so that a CEIDG deletion application
  replaces VAT-Z? Which art. 1 pkt, exact wording, from when (art. 9 exceptions), and any
  transitional rule for cessations before 1.01.2027 (fact 3).
- If it does: does it cover only CEIDG entrepreneurs, or also companies/partnerships in KRS and
  taxpayers outside any register? Does the CEIDG application then need a VAT-specific field (date of
  ceasing taxable activity)?
- If it does: is the 7-day deadline kept, moved to the CEIDG application, or dropped? Does removal
  from the VAT register then happen on the basis of the CEIDG data (art. 35 transfer, fact 7)?
- Current art. 96 ust. 6 wording, and whether VAT-Z also applies to a podatnik VAT zwolniony (fact
  4).
- Current art. 96 ust. 9 / 9a grounds; whether CEIDG deletion is one of them (fact 5).
- CEIDG act art. 15: content (fact 7). The KB knows only art. 35 for deletion data transfer.
- Art. 14: tax base and rate for goods in the liquidation spis; fixed assets; the form in which the
  „information on the spis” is filed (JPK_V7 field or separate) (fact 8).
- Any special deadline for the last JPK_V7 on cessation (fact 9).
- KSeF access after deletion (fact 11).
- ZUS deregistration (ZUS ZWUA) after CEIDG deletion: out of scope; KB says only that CEIDG notifies
  ZUS (fact 7).

## To verify locally (human, before publishing)

- **Dz.U. 2026 poz. 1270** (https://api.sejm.gov.pl/eli/acts/DU/2026/1270 ; text via the ELI pattern
  used for other acts in the KB: https://api.sejm.gov.pl/eli/acts/DU/2026/1270/text.pdf):
  - art. 1: every point amending **art. 96** (ust. 6 and any new ust. on CEIDG deletion), and any
    point amending art. 14;
  - **art. 9** (entry into force and exceptions) and any transitional article covering cessations or
    VAT-Z filed before 1.01.2027;
  - confirm whether „admin relief” in `CHANGELOG.md` refers to the art. 96 change.
- **VAT Act t.j. Dz.U. 2026 poz. 1263** (https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ;
  ISAP https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001263):
  - art. 96 ust. 6 (VAT-Z, 7 days), ust. 7–8 if related, ust. 9 and 9a (ex officio removal), ust.
    9h–9j (restoration) if present;
  - art. 14 ust. 1–6 (verbatim for ust. 2, 4, 5 and the reporting rule; tax base and rate);
  - art. 99 ust. 1–3 (any cessation-specific deadline).
- **CEIDG act t.j. Dz.U. 2026 poz. 30** (https://api.sejm.gov.pl/eli/acts/DU/2026/30/text.pdf) and
  amending act Dz.U. 2026 poz. 507 (https://api.sejm.gov.pl/eli/acts/DU/2026/507/text.pdf): art. 15
  (content), art. 22 ust. 1 (after 14.10.2026), art. 35 (deletion data to the tax office); whether
  poz. 1270 amends the CEIDG act too.
- **Regulation on VAT-R / VAT-Z forms** (wzór zgłoszenia VAT-Z): not in KB; locate on ISAP and check
  whether a new wzór applies from 1.01.2027.
- **biznes.gov.pl page on closing a JDG (wykreślenie z CEIDG)** and **podatki.gov.pl page on
  VAT-Z**: no URLs in the KB. Locate them and check whether they already describe the 2027 rule.
- MF KSeF materials (Podręcznik cz. I, FAQ https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/
  ): any statement on KSeF access after closing the business.

## Existing posts to link

- `blog/spis-z-natury-koniec-roku`, paragraph „Nie myl tego spisu ze spisem z art. 14 ustawy o VAT”
  (section „Kto musi zrobić spis na koniec 2026 r.?”).
- `blog/przechowywanie-faktur-ksef`, section „Czego MF nie wyjaśniło” (access after closing).
- `blog/kalendarz-jdg-2027` (JPK_V7 deadlines).
- `blog/zwolniony-z-vat-ksef` or `blog/limit-zwolnienia-vat-2027` (if the post covers a zwolniony
  reader).
- `blog/biala-lista-vat-przelew-15000-zl` (optional, wykaz status after removal).

## Suggested Sources Section

- Ustawa o VAT, t.j. Dz.U. 2026 poz. 1263, art. 14, 96, 96b, 99, 103, 145m:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
- Ustawa z 4 września 2026 r. o zmianie ustawy o VAT, Dz.U. 2026 poz. 1270 (only after fact 3 is
  verified): https://api.sejm.gov.pl/eli/acts/DU/2026/1270
- Ustawa o CEIDG i Punkcie Informacji dla Przedsiębiorcy, t.j. Dz.U. 2026 poz. 30, art. 35:
  https://api.sejm.gov.pl/eli/acts/DU/2026/30/text.pdf
- Rozporządzenie MFiG z 6.09.2025 w sprawie prowadzenia PKPiR, Dz.U. 2025 poz. 1299, § 20 (only if
  the PIT spis is mentioned): https://api.sejm.gov.pl/eli/acts/DU/2025/1299/text.pdf

## Warning: Common Misconceptions

- **„Od 2027 r. VAT-Z zniknął / wystarczy CEIDG.”** Press lead only (fact 3). Not confirmed in the
  KB. Do not state it until poz. 1270 is read.
- **„Wykreślenie z CEIDG automatycznie wyrejestrowuje z VAT.”** The KB confirms only that CEIDG
  sends deletion data to the tax office (fact 7); the VAT-register effect is not in the KB under the
  current rules.
- **„Remanent likwidacyjny to tylko PIT.”** A czynny VAT payer also has the art. 14 VAT spis on
  goods with a deduction right (fact 8); an art. 113 exempt taxpayer does not (art. 14 ust. 2).
- **„Po zamknięciu firmy w styczniu 2027 r. mogę wystawić ostatnią fakturę na papierze.”** Not to a
  business: art. 145m ends 31.12.2026 (fact 10).
