# Research Brief: Limit zwolnienia z VAT w 2027 r.

**Requested by:** human (content backlog item `limit-zwolnienia-vat-2027`) **Date:** 2026-12-14
**For content:** Blog post (PL) „Limit zwolnienia z VAT w 2027 r.", persona Ania (JDG, zwolniona
podmiotowo, 1–5 faktur/miesiąc). Must link `blog/zwolniony-z-vat-ksef`.

**Target query:** „limit zwolnienia VAT 2027"

**Answer in two sentences:** The KB contains no act or draft that changes the art. 113 ust. 1 amount
for 2027, so the limit stays at 240 000 zł of sales (excl. VAT), in force since 1.01.2026 (VAT Act,
Dz.U. 2026 poz. 1263, art. 113 ust. 1, footnote 29: ustawa z 24.06.2025, Dz.U. poz. 896; Dziennik
Ustaw checked up to 2026-12-10). What does change on 1.01.2027 is (a) a new art. 113 ust. 1a added
by Dz.U. 2026 poz. 1270, which brings art. 13 ust. 3 supplies into the limit (2026 sales still
counted under the old rules, art. 5 of that act), and (b) the end of art. 145m, so invoices an
exempt seller issues to businesses must go through KSeF.

**What changes the answer:**

- **Start of business during the year:** the limit is applied proportionally (art. 113 ust. 9; the
  KB confirms the provision exists, but its text is not in the KB). Fact 5.
- **Crossing 240 000 zł:** exemption is lost from the transaction that crosses it (art. 113 ust. 5).
  Fact 4.
- **Excluded activities (art. 113 ust. 13):** e.g. legal services, consulting, jewellery, debt
  collection, goods in załącznik nr 12: no exemption, whatever the amount. Fact 7.
- **Supplies not counted (art. 113 ust. 2):** only pkt 1 is in the KB (intra-EU distance sales taxed
  outside Poland). Fact 6.
- **Art. 13 ust. 3 supplies from 2027 (new ust. 1a):** counted into the limit. Fact 3.
- **Seller seated in another EU state:** art. 113a (EU SME scheme), not art. 113. Fact 10.
- **Pending legislation:** none in the KB on the amount. Recheck Dz.U. after 2026-12-10. Fact 12.

All facts below: **Live: no** (built from the repo KB on 2026-12-14; official hosts return proxy 403
from this environment; one check of api.sejm.gov.pl on 2026-12-14 got 403). Where a KB brief records
a live verification, that is noted.

## Key Facts (ready to use)

### A. Kwota limitu

1. **Consolidated VAT Act = Dz.U. 2026 poz. 1263** (obwieszczenie Marszałka Sejmu, 1.09.2026). All
   article references below are to it unless stated.
   - Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf (ISAP:
     https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001263). KB:
     `zwolniony-z-vat-ksef.md` fact 1.
   - Tier 1. Confidence: HIGH. Live: no. Ania: yes (source footer).

2. **Art. 113 ust. 1: 240 000 zł, from 1.01.2026.** The KB records the verbatim fragment „kwoty 240
   000 zł" and paraphrases the condition as sales (excl. VAT) that did not exceed the amount in
   either the previous or the current tax year. Footnote 29: amount applies from 1.01.2026 (ustawa z
   24 czerwca 2025 r., Dz.U. poz. 896).
   - Source: Dz.U. 2026 poz. 1263, art. 113 ust. 1 (KB: `zwolniony-z-vat-ksef.md` fact 2;
     `procedura-sme-zwolnienie-vat-ue.md` fact 28, S1 p. 156). Live check recorded in
     `dzialalnosc-nierejestrowana-ksef.md` „Live verification (2026-12-11)": art. 113 ust. 1
     confirmed.
   - **Full verbatim text of ust. 1 is NOT IN KB.** That includes the „bez kwoty podatku" wording.
     „Excl. VAT" / „netto" is the KB's paraphrase (and our ryczałt post's), not a quoted sentence.
     The previous/current-year wording is a paraphrase too.
   - MF Tier 2 restatement (Podręcznik KSeF 2.0 cz. II, pkt 1.2.1, p. 8, verbatim, live 2026-12-14):
     „Zgodnie bowiem z art. 113 ust. 1 i 9 ustawy, podatnicy, u których wartość sprzedaży, z
     wyłączeniem podatku, nie przekroczyła w poprzednim ani bieżącym roku podatkowym kwoty 240 000
     zł mogą korzystać z tzw. zwolnienia podmiotowego z VAT.” (The wording „nie mają obowiązku
     rejestracji jako VAT czynny, jeśli…” in `podrecznik-ksef-20-czesc-ii.md` is a paraphrase, not a
     quote.)
     https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
   - Tier 1 (amount), Tier 2 (MF restatement). Confidence: HIGH for the amount and start date;
     MEDIUM for the net/gross basis and the two-year test (paraphrase only). Live: no. Ania: yes.

3. **New art. 113 ust. 1a from 1.01.2027 (Dz.U. 2026 poz. 1270, act of 4.09.2026).** KB summary:
   adds art. 113 ust. 1a, under which art. 13 ust. 3 supplies are counted into the limit; per art. 5
   of the amending act, 2026 sales are assessed under the old rules.
   - Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1270 (KB: CHANGELOG.md catch-up run
     2026-10-07: „not KSeF (adds art. 113 ust. 1a, admin relief)";
     `dzialalnosc-nierejestrowana-ksef.md` Live verification 2026-12-11).
   - **NOT IN KB:** the verbatim text of ust. 1a and of art. 5 of poz. 1270, and **what art. 13 ust.
     3 covers**. The KB holds no text of art. 13. The post cannot describe ust. 1a in plain words
     from the KB. A human must read art. 13 ust. 3 locally (see To verify) before the post says
     anything more than „od 2027 r. do limitu wliczasz też dostawy z art. 13 ust. 3".
   - How art. 5 („2026 sales under old rules") interacts with the „previous year" test applied in
     2027 is not stated in the KB. Do not explain it.
   - Tier 1. Confidence: HIGH that ust. 1a exists and starts on 1.01.2027 (KB summary of a live
     check); LOW for its scope. Live: no. Ania: unknown until art. 13 ust. 3 is read; mention in one
     sentence at most.

### B. Przekroczenie, start w trakcie roku, wyłączenia

4. **Art. 113 ust. 5: exemption lapses from the transaction that crosses the amount.** KB records
   this as a paraphrase („exemption lapses from the transaction that crosses the amount"). Verbatim
   text NOT IN KB.
   - Source: Dz.U. 2026 poz. 1263, art. 113 ust. 5 (KB: `zwolniony-z-vat-ksef.md` fact 2; ust. 5
     confirmed in the 2026-12-11 live check).
   - Tier 1. Confidence: HIGH (rule), wording paraphrased. Live: no. Ania: yes.

5. **Art. 113 ust. 9: start of activity during the year.** KB: „Art. 113 ust. 9 (proportional limit
   when starting mid-year): only the reference, no text in KB"
   (`dzialalnosc-nierejestrowana-ksef.md` fact 2). Ust. 9 is a separate exemption basis: art. 106b
   ust. 2 (verbatim, fact 9) names „art. 113 ust. 1 i 9". The 2026-12-11 live check confirms ust. 9
   exists but did not record its text.
   - **NOT IN KB:** the verbatim text, how „proportional" is computed (days vs months), and whether
     there is a declaration requirement. The post may say that someone starting mid-year has a
     proportionally lower limit, without giving a formula or an example amount.
   - Tier 1. Confidence: MEDIUM (KB paraphrase without text). Live: no. Ania: yes (new JDGs).

6. **Art. 113 ust. 2 (what is not counted): only pkt 1 is in the KB.** Intra-EU distance sales not
   taxed in Poland are excluded from the 240 000 zł limit.
   - Source: Dz.U. 2026 poz. 1263, art. 113 ust. 2 pkt 1, S1 p. 156 (KB:
     `procedura-sme-zwolnienie-vat-ue.md` fact 27).
   - **NOT IN KB:** the rest of ust. 2 (other excluded items, e.g. whether art. 43 ust. 1 exempt
     supplies or sales of fixed assets are counted). `najem-lokalu-ksef.md` fact 2 records it as an
     open question for art. 43 ust. 1 pkt 36 rent. Do not list other exclusions.
   - Tier 1. Confidence: HIGH (pkt 1). Live: no. Ania: marginal (online sales to EU consumers).

7. **Art. 113 ust. 13: activities excluded from the exemption.** 2026-12-11 live check: „pkt 2 lit.
   a–d: prawnicze, doradztwo, jubilerskie, ściąganie długów; pkt 1 lit. a → załącznik nr 12 incl. CN
   7113 artykuły biżuteryjne z metalu szlachetnego". Ust. 13 is not changed by poz. 1446 or 1509;
   the KB does not say whether poz. 1270 changes it (the summary mentions only ust. 1a).
   - Source: Dz.U. 2026 poz. 1263, art. 113 ust. 13 (KB: `dzialalnosc-nierejestrowana-ksef.md` Live
     verification 2026-12-11).
   - **NOT IN KB:** the full ust. 13 list (other points/letters beyond those named), verbatim
     wording, and any carve-outs within „doradztwo".
   - Tier 1. Confidence: MEDIUM (partial list). Live: no. Ania: yes, as „sprawdź, czy twoja branża
     nie jest wyłączona" (many freelancers do consulting).

8. **Registration after crossing: NOT IN KB as statute.** The KB holds no text of art. 96 ust. 1/4/5
   (VAT-R as czynny) or of art. 113 ust. 4 (voluntary resignation from the exemption) or ust. 11
   (return to the exemption after losing it). The only sourced lines are:
   - MF Tier 2 (Podręcznik cz. II pkt 1.2.1, fact 2): no obligation to register as czynny „jeśli
     wartość sprzedaży nie przekroczyła 240 000 zł". The implied converse (registration obligation
     above it) is an inference: LOW.
   - Art. 96 ust. 3c (KB, SME context): taxpayers exempt under art. 113/43 not yet registered as
     „podatnik VAT zwolniony" file VAT-R before an SME notification
     (`procedura-sme-zwolnienie-vat-ue.md` fact 10). This is not the czynny-registration rule.
   - Our posts say „musisz zarejestrować się jako czynny podatnik VAT"
     (`dzialalnosc-nierejestrowana-ksef`) and mention „rezygnacja ze zwolnienia"
     (`najem-lokalu-ksef`, `dzialalnosc-nierejestrowana-ksef`). That is our own content (Tier 0),
     not a source.
   - Confidence: LOW. Live: no. Ania: yes. The post may say that crossing the limit means becoming a
     czynny taxpayer and filing VAT-R only after a human checks art. 96 and art. 113 ust. 4, 11
     locally. No deadlines, no „X years before you can return".

### C. Faktury i KSeF od 2027 dla zwolnionego

9. **No invoice obligation for exempt sales; on request yes.** Art. 106b ust. 2: „Podatnik nie jest
   obowiązany do wystawienia faktury w odniesieniu do sprzedaży zwolnionej od podatku na podstawie
   art. 43 ust. 1, art. 113 ust. 1 i 9, art. 113a ust. 1 lub przepisów wydanych na podstawie art. 82
   ust. 3." Art. 106b ust. 3 pkt 2: on request „jeżeli żądanie jej wystawienia zostało zgłoszone w
   terminie 3 miesięcy, licząc od końca miesiąca, w którym dostarczono towar lub wykonano usługę
   bądź otrzymano całość lub część zapłaty". From 1.01.2027 poz. 1270 changes only a cross-reference
   in ust. 3 pkt 2 („art. 117 pkt 1" → „art. 117 ust. 1 pkt 1").
   - Source: Dz.U. 2026 poz. 1263, art. 106b ust. 2, ust. 3 pkt 2 (KB: `zwolniony-z-vat-ksef.md`
     facts 3–4; live-confirmed 2026-12-11).
   - Tier 1. Confidence: HIGH. Live: no. Ania: yes.

10. **Art. 113a (EU SME scheme) is a different exemption.** It covers a taxpayer seated in another
    EU state, with EU turnover ≤ 100 000 euro and Polish sales within the art. 113 ust. 1 amount; it
    is permanently outside KSeF (art. 106ga ust. 2 pkt 6: „przez podatnika korzystającego ze
    zwolnienia, o którym mowa w art. 113a ust. 1"). A Polish JDG on art. 113 is not in this group. A
    Polish SME exempt abroad uses art. 113b.
    - Source: Dz.U. 2026 poz. 1263 art. 106ga ust. 2 pkt 6, art. 113a, 113b (KB:
      `zwolniony-z-vat-ksef.md` fact 12; `procedura-sme-zwolnienie-vat-ue.md` facts 1, 29, 31).
    - Stale MF page: podatki.gov.pl S5 (27.02.2026) still gives „200 000 zł" as the Polish sales cap
      for art. 113a (`procedura-sme-zwolnienie-vat-ue.md` fact 30).
      https://www.podatki.gov.pl/pozostale/procedura-szczegolna-sme/informacje-dla-podatnikow-z-innych-panstw-czlonkowskich-ue
    - Tier 1 (law), Tier 3 (stale page). Confidence: HIGH. Live: no. Ania: only as „to nie ty".

11. **KSeF from 1.01.2027 without the 10 000 zł option.** Art. 145m allows paper/electronic invoices
    only from 1.04 to 31.12.2026 when monthly gross invoiced sales are ≤ 10 000 zł. Art. 106ga ust.
    1: „Podatnicy są obowiązani wystawiać faktury ustrukturyzowane przy użyciu Krajowego Systemu
    e-Faktur." MF FAQ KSeF 2.0 Q10: „każdy podatnik (czynny i zwolniony), który ma obowiązek
    wystawienia faktury, będzie wystawiał ją w KSeF". MF stages page: „1 stycznia 2027 r. KSeF
    obowiązkowy dla wszystkich". Invoices to private persons stay outside mandatory KSeF (art. 106ga
    ust. 2 pkt 4).
    - Source: Dz.U. 2026 poz. 1263 art. 145m, 106ga;
      https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/ ;
      https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/ (KB: `zwolniony-z-vat-ksef.md` facts 6–8,
      10; `koniec-limitu-10000-zl.md` facts 1–4).
    - Tier 1 / Tier 3. Confidence: HIGH. Live: no. Ania: yes (one paragraph plus links).

### D. Czy coś zmienia kwotę na 2027 r.?

12. **No act or draft in the KB changes the 240 000 zł amount for 2027.**
    - Amending acts after the consolidated text recorded in the KB: Dz.U. 2026 poz. 1270 (4.09.2026,
      adds ust. 1a, does not change the amount per KB), poz. 1446 (8.10.2026) and poz. 1509
      (22.10.2026), which „do not touch 106b, 106ga, 106ni, 113 ust. 1–13, 145m, 145n" (live check
      2026-12-11).
    - Dziennik Ustaw scan: ELI list up to poz. 1650 (promulgated 2026-12-09, `changeDate` up to
      2026-12-10) per `sankcje-ksef-ud477.md`; `dzialalnosc-nierejestrowana-ksef.md` records the
      last position as 1660 of 2026-12-10. No other VAT-Act amendment found. **Checked up to
      2026-12-10.**
    - UD477 (Sejm druk 3245) was published 18.12.2026 as Dz.U. 2026 poz. 1745 (in force 31.12.2026;
      updated 2026-12-19). Its full text (read 2026-12-19) amends VAT Act art. 106nd ust. 2 pkt 8,
      106nh ust. 4, 145e ust. 1 and, via the 2023 act, art. 106ni (penalties to 1.01.2028). It does
      not amend art. 113 (art. 145e ust. 1 pkt 4 only refers to art. 113 ust. 1 i 9 and is unchanged
      in that respect). `sankcje-ksef-ud477.md` fact 6. HIGH.
    - RCL drafts: none in the KB on the art. 113 amount. The KB has not scanned RCL for it, so „no
      draft" means „none recorded", not „none exists".
    - Tier 1 (Dz.U.). Confidence: HIGH up to 2026-12-10 for Dz.U.; MEDIUM for drafts. Live: no.
      Ania: yes (headline).

## Live verification (2026-12-14, Constitutional Judge)

Fetched live: Dz.U. 2026 poz. 1263 (text.pdf), poz. 1270, 1446, 1509, 1556 (text.pdf), the ELI list
https://api.sejm.gov.pl/eli/acts/DU/2026, Podręcznik cz. II (06.08.2026, still the edition on
https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/), FAQ KSeF 2.0, MF stages page.

- **Art. 113 ust. 1 (verbatim):** „Zwalnia się od podatku sprzedaż dokonywaną przez podatnika
  posiadającego siedzibę działalności gospodarczej na terytorium kraju, u którego wartość sprzedaży,
  z wyłączeniem podatku, nie przekroczyła w poprzednim ani bieżącym roku podatkowym kwoty 240 000
  zł.” Footnote 29 confirmed (Dz.U. 2025 poz. 896, from 1.01.2026). Facts 2 net basis and two-year
  test: now HIGH.
- **Ust. 5:** „zwolnienie traci moc począwszy od czynności, którą przekroczono tę kwotę.”
- **Ust. 9:** exemption when „przewidywana … wartość sprzedaży nie przekroczy, w proporcji do okresu
  prowadzonej działalności gospodarczej w roku podatkowym, kwoty określonej w ust. 1”. No formula
  (days vs months) in the Act.
- **Ust. 2:** pkt 1 (WSTO not taxed in PL), 1a (distance sales of imported goods not taxed in PL), 2
  (art. 43 ust. 1 / art. 82 ust. 3 exempt supplies, except real-estate transactions, art. 43 ust. 1
  pkt 7, 12, 38–41 services and insurance, unless ancillary), 3 (supplies of depreciable fixed and
  intangible assets).
- **Ust. 4** resignation (written notice before the month); **ust. 11** return to the exemption „nie
  wcześniej niż po upływie roku, licząc od końca roku, w którym utracił prawo do zwolnienia lub
  zrezygnował”.
- **Ust. 13:** pkt 1 lit. a–g (goods: zał. 12 incl. CN 7113 „Artykuły biżuteryjne i ich części, z
  metalu szlachetnego lub platerowanego”; excise goods with exceptions; buildings under art. 43 ust.
  1 pkt 10 lit. a–b; building land; new means of transport; listed goods sold at a distance; motor
  parts) and pkt 2 lit. a–d (prawnicze; doradztwo except agricultural; jubilerskie; ściąganie
  długów, w tym factoring).
- **Poz. 1270, art. 1 pkt 29 (new ust. 1a, verbatim):** „Do wartości sprzedaży, o której mowa w ust.
  1, wlicza się również czynności, o których mowa w art. 13 ust. 3, dokonywane przez podatnika, u
  którego sprzedaż jest zwolniona od podatku na podstawie ust. 1 lub 9.” Pkt 30 adds ust. 1a to the
  art. 113a ust. 1 pkt 2 cross-reference. No other change to art. 113. **Art. 5:** for art. 113 and
  113a „do określenia wartości sprzedaży za rok 2026 stosuje się przepisy art. 113 oraz art. 113a …
  w brzmieniu dotychczasowym”. **Art. 9:** in force 1.01.2027 (pkt 29 and 30 not among the
  exceptions).
- **Art. 13 ust. 3:** a taxpayer's transfer of goods belonging to its business from Poland to
  another member state, for its business activity, is treated as an intra-EU supply (WDT); ust. 4
  lists transfers that are not. Fact 3 scope: now HIGH.
- **Art. 22a ust. 1 pkt 3, ust. 3:** 42 000 zł threshold (WSTO plus art. 28k services, current or
  previous year); below it the seller may elect destination taxation (ust. 3).
- **Dz.U. scan:** ELI list up to poz. 1664 (promulgated 2026-12-11; poz. 1662 not yet listed).
  Statutes after poz. 1263 that amend the VAT Act (references „Akty zmienione” DU/2004/535): poz.
  1270, 1446, 1509, **1556** (asystencja osobista, adds art. 43 ust. 1 pkt 23a). Only poz. 1270
  touches art. 113. Fact 12 now checked up to 2026-12-11.
- **FAQ Q10** quote confirmed verbatim (preceded by „Co do zasady”). Stages page: „1 stycznia 2027
  r. KSeF obowiązkowy dla wszystkich”. Art. 145m and art. 106ga ust. 2 pkt 4, 6 confirmed.

## Unsettled Questions (do not answer definitively)

- Full wording of art. 113 ust. 1: net basis („bez kwoty podatku"?) and the previous/current-year
  test. Only paraphrased in the KB (fact 2).
- What art. 13 ust. 3 covers, and the exact text and transitional rule of new ust. 1a / art. 5 of
  poz. 1270 (fact 3). Does „2026 sales under old rules" mean art. 13 ust. 3 supplies made in 2026
  are left out of the previous-year test in 2027?
- Art. 113 ust. 9 formula for the proportional limit (fact 5).
- The rest of art. 113 ust. 2 (what is not counted) (fact 6). Does art. 43 ust. 1 exempt sales
  count?
- The full art. 113 ust. 13 list, and whether poz. 1270 amends it (fact 7).
- Art. 113 ust. 4 (resignation), ust. 11 (return to the exemption, waiting period), art. 96 (VAT-R
  timing on crossing): NOT IN KB (fact 8).
- Whether any act amending art. 113 is published in Dz.U. after 2026-12-10 (fact 12).
- Invoice for a 2026 sale requested and issued in January 2027: by wording art. 145m does not cover
  it, so KSeF applies; MF has not answered (`zwolniony-z-vat-ksef.md` Unsettled).

## To verify locally (human, before publishing)

- VAT Act, Dz.U. 2026 poz. 1263 (https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ; ISAP
  https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001263):
  - art. 113 ust. 1 (full text, „bez kwoty podatku", previous/current year, footnote 29), ust. 2
    (all points), ust. 4, ust. 5, ust. 9 (formula), ust. 11, ust. 13 (full list);
  - art. 13 ust. 3 (to describe new ust. 1a in one clause);
  - art. 96 ust. 1, 4, 5 (VAT-R when the exemption is lost);
  - art. 106b ust. 2–3, art. 106ga ust. 1 and ust. 2 pkt 4 and 6, art. 145m.
- Dz.U. 2026 poz. 1270 (https://api.sejm.gov.pl/eli/acts/DU/2026/1270): text of new art. 113 ust.
  1a, art. 5 (transitional), entry-into-force article; whether it changes art. 113 ust. 1 or
  ust. 13.
- Dz.U. 2026 poz. 1446 and 1509: confirm they do not touch art. 113 (KB says so; no URL for them in
  the KB, use the ELI list below).
- Dziennik Ustaw after 2026-12-10: https://api.sejm.gov.pl/eli/acts/DU/2026: any act amending art.
  113 (UD477 publication done: Dz.U. 2026 poz. 1745, no art. 113 change).
- RCL (https://legislacja.gov.pl): any draft changing the art. 113 amount (not scanned by the KB).
- Ustawa z 24 czerwca 2025 r., Dz.U. 2025 poz. 896 (amount 240 000 zł from 1.01.2026): no URL in the
  KB. Locate on ISAP if the post cites it.
- Podręcznik KSeF 2.0 cz. II (06.08.2026), pkt 1.2.1 (s. 9–10):
  https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
- MF FAQ KSeF 2.0 Q10: https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/
- MF stages page: https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/
- podatki.gov.pl SME page for foreign taxpayers (still „200 000 zł"?):
  https://www.podatki.gov.pl/pozostale/procedura-szczegolna-sme/informacje-dla-podatnikow-z-innych-panstw-czlonkowskich-ue

## Existing posts to link

- `blog/zwolniony-z-vat-ksef` („Zwolniony z VAT też wystawia faktury w KSeF"), sections „Czy w ogóle
  musisz wystawiać fakturę?" and „Od kiedy ta faktura musi trafić do KSeF?". **Required link**:
  invoice on request, KSeF from 2027.
- `blog/koniec-limitu-10000-zl` („Przygotuj się na koniec limitu 10 000 zł w KSeF"), section „Co
  dokładnie kończy się 31 grudnia". Use it to keep the 10 000 zł KSeF limit separate from the 240
  000 zł VAT limit.
- `blog/procedura-sme-zwolnienie-vat-ue`, section „Czym SME różni się od zwolnienia z art. 113?"
  (also „Jak to działa w drugą stronę…" for art. 113a). For sellers to EU consumers.
- `blog/dzialalnosc-nierejestrowana-ksef`, section „Dlaczego bez wpisu do CEIDG jesteś podatnikiem
  VAT?". Optional, for readers without CEIDG. `blog/ryczalt-ksef` section „Jesteś na ryczałcie i
  zwolniony z VAT (art. 113)" is an alternative.

## Suggested Sources Section

- Ustawa o VAT, tekst jednolity (Dz.U. 2026 poz. 1263), art. 106b, 106ga, 113, 113a, 145m:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
- Ustawa z 4 września 2026 r. zmieniająca ustawę o VAT (Dz.U. 2026 poz. 1270), art. 113 ust. 1a od
  1.01.2027: https://api.sejm.gov.pl/eli/acts/DU/2026/1270
- MF: Podręcznik KSeF 2.0, cz. II (06.08.2026), pkt 1.2.1:
  https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
- FAQ MF KSeF 2.0: https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/
- MF: etapy wdrożenia KSeF: https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/
- podatki.gov.pl, Procedura szczególna SME (for art. 113a/113b):
  https://www.podatki.gov.pl/pozostale/procedura-szczegolna-sme

## Warning: Common Misconceptions

- **„Limit zwolnienia to 200 000 zł."** Outdated since 1.01.2026; 240 000 zł (fact 2). Some MF pages
  still say 200 000 zł (SME page S5, fact 10), and so did an old version of our own post
  (`ksef-dla-jdg.md`, corrected 2026-10-07).
- **„Od 2027 r. limit rośnie / spada."** Nothing in the KB changes the amount (fact 12). The 2027
  change is ust. 1a (what is counted), not the amount.
- **„Limit 10 000 zł to limit zwolnienia z VAT."** Different rules: art. 145m (monthly, gross, KSeF,
  ends 31.12.2026) vs art. 113 (yearly, VAT exemption) (`limit-10000-zl.md` misconception 5).
- **„Zwolniony z VAT nie musi korzystać z KSeF."** Wrong; from 2027 every invoice to a business goes
  through KSeF (fact 11).
- **„Art. 113a to moje zwolnienie."** Art. 113a is for sellers seated in another EU state (fact 10).
- **„Każdy freelancer może być zwolniony do 240 000 zł."** Not for ust. 13 activities, e.g.
  doradztwo, usługi prawnicze (fact 7).

**Freshness:** 2026-12-14 (KB-only, Live: no). Recheck: Dz.U. after 2026-12-10 for art. 113
amendments; 1.01.2027 (ust. 1a in force, art. 145m expired); UD477 published 2026-12-18 (Dz.U. 2026
poz. 1745, no art. 113 change; added 2026-12-19); any MF explanation of ust. 1a.
