# Research Brief: Kalendarz JDG 2027 (terminy podatków, ZUS, VAT, CEIDG i KSeF miesiąc po miesiącu)

**Requested by:** Orchestrator (content planning) **Date:** 2026-12-19 **Freshness:** written from
the repo KB only. Official hosts were blocked from this environment on 2026-12-19 (one test fetch:
`api.sejm.gov.pl` → proxy 403). **No fact below was fetched live in this run.** Where the fact is
already in a KB brief or a published post, that brief's own live-fetch date is given. Everything
else is marked **NOT IN KB – statutory knowledge, verify locally** and listed again in "To verify
locally" at the end. **For content:** blog post (PL) „Kalendarz JDG 2027: terminy podatków, ZUS i
CEIDG miesiąc po miesiącu” (slug `kalendarz-jdg-2027`). **Persona:** Ania, JDG, no employees, either
czynny podatnik VAT or zwolniona (art. 113).

**Scope note:** recurring and one-off 2027 deadlines for a JDG that pays ZUS only for herself. No
employer deadlines (PIT-4R, PIT-11, ZUS RCA for employees), no CIT, no spółki. Tier 1 = statutes
(PIT act, ryczałt act, VAT Act, Ordynacja podatkowa, social insurance system act, health-care
benefits act, public holidays act); Tier 2 = ZUS, MF technical docs; Tier 3 = gov.pl / biznes.gov.pl
/ podatki.gov.pl pages, CIRFMF GitHub.

**Target query:** „kalendarz podatkowy 2027 JDG” (also „terminy ZUS 2027”, „terminy podatkowe 2027”,
„do kiedy zaliczka PIT 2027”, „JPK_V7 terminy 2027”)

**Reader's question (Ania):** „Jakie terminy mam w 2027 r. jako JDG bez pracowników: do kiedy płacę
zaliczkę na PIT albo ryczałt, ZUS i VAT w każdym miesiącu, kiedy składam zeznanie roczne, i co
zmienia się jednorazowo (KSeF, PKD, Mały ZUS Plus)?”

**Answer in two sentences:** Each month Ania sends ZUS DRA and pays her contributions by the 20th
for the previous month (social insurance system act art. 47 ust. 1 pkt 4: „do 20 dnia następnego
miesiąca”, KB `wakacje-skladkowe.md` fact 36). She also pays the PIT/ryczałt advance by the 20th
(PIT act art. 44 ust. 6, ryczałt act art. 21 ust. 1: NOT IN KB, verify), and if she is a czynny VAT
payer she files JPK_V7 by the 25th (VAT Act art. 99 ust. 1–3, KB `wdt-dowody-stawka-0.md` fact 6). A
deadline falling on a Saturday, Sunday or public holiday moves to the next working day (Ordynacja
podatkowa art. 12 § 5; for ZUS via art. 31 of the social insurance system act: NOT IN KB, verify).
The one-off 2027 dates are 1 January (KSeF for every B2B invoice: the 10 000 zł option of art. 145m
and cash-register invoices of art. 145n end), 31 January (PKD automatic conversion in CEIDG; Mały
ZUS Plus registration, 1 February in practice), 30 April (PIT-36 / PIT-36L / PIT-28 for 2026; NOT IN
KB, verify) and 31 December (IKZE payments for 2027).

**What changes the answer:**

- **Form of taxation:** skala / liniowy (zaliczki, PIT-36 / PIT-36L) vs ryczałt (PIT-28); monthly vs
  quarterly advances (facts 6–9).
- **VAT status:** czynny (JPK_V7M monthly or JPK_V7K quarterly, VAT payment by the 25th) vs
  zwolniony art. 113 (no JPK_V7, but KSeF from 1.01.2027 for B2B invoices) (facts 10–13, 21–24).
- **EU services or goods:** VAT-UE by the 25th (fact 13).
- **ZUS relief in use:** Mały ZUS Plus, wakacje składkowe, preferencyjne (facts 17–20).
- **Weekend/holiday shift** (facts 1–5) and whether it applies to non-payment acts (registration
  with ZUS, RWS application: it does not for RWS, fact 19).
- **Publication of UD477** in Dz.U. before 31.12.2026 (penalty date, fact 23).
- **The December/Q4 advance rule** (fact 8): unresolved in the KB.

## Key Facts (ready to use)

Legend for each fact: **Source** (URL + provision) · **Confidence** · **Live** (whether the source
was fetched live, and when) · **KB** (yes = stated in an existing brief or post with a source).

### A. Weekend and holiday shift

1. **Tax deadlines falling on Saturday or a public holiday move to the next working day.** Ordynacja
   podatkowa art. 12 § 5 (wording to verify; from model knowledge: „Jeżeli ostatni dzień terminu
   przypada na sobotę lub dzień ustawowo wolny od pracy, za ostatni dzień terminu uważa się następny
   dzień po dniu lub dniach wolnych od pracy.”). Sunday counts as a „dzień ustawowo wolny od pracy”
   under the public holidays act (art. 1). — Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12
   § 5: https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf (the KB cites this text only for art.
   117ba and art. 70; note the later amendment Dz.U. 2026 poz. 846, in force 1.10.2026,
   https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf; whether it touched art. 12 is not in the
   KB). · Confidence: LOW (not in KB) · Live: no · KB: **NOT IN KB – statutory knowledge, verify
   locally**
2. **The shift also applies to ZUS contribution deadlines.** Social insurance system act art. 31
   declares Ordynacja provisions, including art. 12, „odpowiednio” applicable to „należności z
   tytułu składek” (from model knowledge; list of articles to verify). — t.j. Dz.U. 2026 poz. 1474,
   art. 31: https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf · Confidence: LOW · Live: no ·
   KB: **NOT IN KB – verify locally**. The KB records this as an open item: `wakacje-skladkowe.md`
   fact 57 („the rule moving the deadline was not read”) and `maly-zus-plus-2027.md` fact 15.
3. **No shift for the wakacje składkowe application (RWS).** It must be filed in the calendar month
   before the relief month; neither the statute nor ZUS gives an extension when the month ends on a
   weekend, and the eZUS wizard always sets „miesiąc złożenia wniosku +1”. In 2027 the months ending
   on a weekend are January (Sun 31), February (Sun 28), July (Sat 31) and October (Sun 31). —
   `wakacje-skladkowe.md` fact 58 (art. 36d ust. 1, 5, t.j. Dz.U. 2026 poz. 1474; ZUS [S3], RWS
   instruction [S5] p. 5); post `apps/web/content/pl/blog/wakacje-skladkowe-zus.mdx` line 66 ·
   Confidence: HIGH (no extension stated), MEDIUM (KPA art. 57 § 4 not addressed) · Live: yes,
   2026-11-20 (brief) · KB: yes
4. **2027 public holidays (statutory list, dates computed).** 1.01 (Fri), 6.01 (Wed), 28.03 Easter
   (Sun), 29.03 (Mon), 1.05 (Sat), 3.05 (Mon), 16.05 Zielone Świątki (Sun), 27.05 Boże Ciało (Thu),
   15.08 (Sun), 1.11 (Mon), 11.11 (Thu), 24.12 (Fri), 25.12 (Sat), 26.12 (Sun). Easter date computed
   with the Gregorian algorithm (python). — Ustawa z 18 stycznia 1951 r. o dniach wolnych od pracy,
   art. 1: no ELI/ISAP URL for this act exists in the repo · Confidence: HIGH (arithmetic), LOW
   (list of holidays, not in KB) · Live: no · KB: **NOT IN KB – verify locally**. The KB itself
   flags holidays as unverified: `kurs-waluty-faktura-ksef.md` fact 18 („which days are public
   holidays (e.g. 11 listopada, 24 grudnia): NOT IN KB”).
5. **24 December: a public holiday since 2025 (per the requester and model knowledge), but it does
   not move any 2027 deadline in this brief.** 24.12.2027 is a Friday; no 15th, 20th, 25th, 30 April
   or 31 December deadline falls on it. 25.12.2027 (Sat, also a holiday) → Mon 27.12.2027 with or
   without 24.12 as a holiday. The amending act was not located in the repo (do not cite a Dz.U.
   position). · Confidence: HIGH (no effect, computed), LOW (holiday status) · Live: no · KB: **NOT
   IN KB – verify locally**
   - Computed result (python, Mon–Fri working days, holidays from fact 4): **no 2027 deadline on the
     15th, 20th or 25th falls on a weekday holiday**. All shifts in 2027 are weekend shifts.

### B. PIT and ryczałt: advances, annual returns, form of taxation

6. **PIT advances (skala, liniowy): monthly by the 20th of the following month.** PIT act art. 44
   ust. 6 (wording to verify). Quarterly advances (mały podatnik, first year of business) by the
   20th after each quarter: art. 44 ust. 3f–3h (to verify). — PIT act t.j. Dz.U. 2026 poz. 592:
   https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf · Confidence: LOW · Live: no · KB: **NOT IN
   KB – verify locally**. KB only has the related MF statement that IKZE cannot be deducted in
   advances (`ike-ikze.md` fact 33).
7. **Ryczałt: monthly by the 20th of the following month; quarterly by the 20th after the quarter
   (art. 21 ust. 1a, revenue limit to verify).** Ryczałt act art. 21 ust. 1. — t.j. Dz.U. 2025 poz.
   843: https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf · Confidence: LOW · Live: no · KB:
   **NOT IN KB – verify locally**
8. **December / Q4 advance: UNRESOLVED.** Model knowledge (not KB): under PIT art. 44 ust. 6 the
   December (Q4) advance is paid by 20 January of the next year (20.01.2027, Wed, for 2026), and a
   separate provision (believed to be art. 44 ust. 21) releases the taxpayer from it if the annual
   return is filed and the tax paid by 20 January. For ryczałt the requester's two hypotheses
   conflict (paid by 20 January vs „w terminie złożenia zeznania”); the researcher cannot tell from
   the KB which wording of art. 21 ust. 1 is current. **Do not state a December rule for either form
   until art. 44 ust. 6 / ust. 21 PIT and art. 21 ust. 1, 1a ryczałt are read.** · Confidence: LOW ·
   Live: no · KB: **NOT IN KB – verify locally**
9. **Annual returns for 2026 (PIT-36, PIT-36L, PIT-28): by 30 April 2027 (Friday, no shift).** PIT
   act art. 45 ust. 1 (window believed to be 15 February – 30 April; verify); ryczałt act art. 21
   ust. 2 (the KB cross-reference says „art. 21 ust. 2 pkt 2”: `jpk-st-zwolnienie-2026-2028.md` fact
   5). Annual tax (or surcharge) is paid by the same date (art. 45 ust. 4 PIT; verify). ·
   Confidence: LOW for the date (statutory, not in KB); HIGH that both acts tie the PKPIR/ewidencja
   sending deadline to these provisions (fact 15) · Live: no · KB: **NOT IN KB (date) – verify
   locally**
   - Related KB facts: IKZE is deducted only in the annual return, PIT-28 / PIT-36 / PIT-36L with
     PIT/O (`ike-ikze.md` fact 33, MF page, Tier 3, HIGH; live 2026-12-03).
10. **Change of the form of taxation for 2027: written statement by the 20th of the month after the
    month of the first 2027 revenue; if the first revenue is in December, by the end of the tax
    year.** PIT act art. 9a ust. 2 (statement to the naczelnik urzędu skarbowego, filed via CEIDG
    under ust. 2a, verify); ryczałt act art. 9 ust. 1a. First revenue in January 2027 → 20.02.2027
    is Saturday → Monday 22.02.2027 if art. 12 § 5 OP applies to this statement (it is a deadline in
    a tax act, so the shift should apply; MEDIUM). No change → the 2026 form continues. — PIT:
    https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf ; ryczałt:
    https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf · Confidence: LOW · Live: no · KB: **NOT
    IN KB – verify locally**. The KB has no brief or post on changing the form of taxation.
11. **2027 rates and limits: no change to the PIT scale (12% / 32%, threshold 120 000 zł, kwota
    zmniejszająca 3 600 zł), liniowy 19% or the ryczałt limit 2 000 000 euro; druk 3293 was vetoed,
    no override vote as of 2026-12-17.** New from 1.01.2027 on ryczałt: 17% / 15% rates for
    related-party income (Dz.U. 2026 poz. 1585) and the art. 11 ust. 1 cross-reference change (poz.
    1541). — `podatki-2027-jdg-weto.md` facts 1–3, 5–6, 8–11; PIT art. 27 ust. 1 (Dz.U. 2026 poz.
    592); ryczałt art. 6 ust. 4, art. 12 ust. 1 (Dz.U. 2025 poz. 843) · Confidence: HIGH · Live:
    yes, 2026-12-17 (brief) · KB: yes. Context only: not a deadline.
12. **White list (art. 22p PIT): the cost sanction ends for invoices issued from 1.01.2027; joint
    liability under Ordynacja art. 117ba stays.** — Dz.U. 2026 poz. 1371, art. 3 ust. 2, art. 6:
    https://api.sejm.gov.pl/eli/acts/DU/2026/1371/text.pdf ; `biala-lista-vat-przelew-15000-zl.md`
    (answer, facts in section C) · Confidence: HIGH · Live: yes, 2026-10-26 (brief) · KB: yes.
    Ania-relevant: only for B2B payments above 15 000 zł.

### C. VAT (czynny podatnik only, except VAT-UE)

13. **JPK_V7M (monthly) by the 25th of the following month; JPK_V7K (quarterly declaration) by the
    25th after the quarter.** Art. 99 ust. 1: „w terminie do 25. dnia miesiąca następującego po
    każdym kolejnym miesiącu”; ust. 2–3: quarterly for small taxpayers. — VAT Act t.j. Dz.U. 2026
    poz. 1263, art. 99 ust. 1–3: https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ;
    `wdt-dowody-stawka-0.md` fact 6 · Confidence: HIGH · Live: yes, 2026-10-26 (brief) · KB: yes
    - That JPK_V7 is the form of the declaration and the ewidencja: `wdt-dowody-stawka-0.md` fact 4
      sub-bullet says this is general knowledge not re-verified (MEDIUM).
    - **JPK_V7K: the ewidencja part is sent monthly by the 25th even for quarterly filers** (art.
      109 ust. 3b and the JPK_VAT regulation, Dz.U. 2019 poz. 1988 as amended, base of
      https://api.sejm.gov.pl/eli/acts/DU/2025/1800/text.pdf): **NOT IN KB – verify locally.**
14. **VAT payment by the 25th (monthly) / 25th after the quarter (quarterly).** VAT Act art. 103
    ust. 1 (monthly) and ust. 2 (quarterly), wording to verify. — Dz.U. 2026 poz. 1263:
    https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf · Confidence: LOW · Live: no · KB: **NOT
    IN KB – verify locally**
15. **VAT-UE (informacja podsumowująca) monthly by the 25th**, if Ania made intra-EU supplies or
    services (art. 100 ust. 1, 3): „Informacje podsumowujące składa się za okresy miesięczne […] w
    terminie do 25. dnia miesiąca następującego po miesiącu, w którym: 1) powstał obowiązek
    podatkowy […]”. — Dz.U. 2026 poz. 1263, art. 100 ust. 3; `wdt-dowody-stawka-0.md` fact 4 ·
    Confidence: HIGH · Live: yes, 2026-10-26 (brief) · KB: yes. Ania-relevant: only with EU clients
    (she must be VAT-UE registered).
16. **VAT exemption limit for 2027: 240 000 zł, unchanged; from 1.01.2027 art. 113 ust. 1a brings
    art. 13 ust. 3 supplies into the limit.** — `limit-zwolnienia-vat-2027.md` answer and facts 3,
    12; Dz.U. 2026 poz. 1263 art. 113 ust. 1; Dz.U. 2026 poz. 1270:
    https://api.sejm.gov.pl/eli/acts/DU/2026/1270 · Confidence: HIGH · Live: no (brief built from KB
    on 2026-12-14; poz. 1270 read live in an earlier run per that brief) · KB: yes. Context only:
    not a deadline.

### D. ZUS (self-employed paying only for herself)

17. **DRA and contributions by the 20th of the following month.** Art. 47 ust. 1 pkt 4: „do 20 dnia
    następnego miesiąca”; art. 47 ust. 2fa sends a payer on wakacje składkowe to that same deadline.
    Worked KB example: documents for December 2026 due 20.01.2027 (Wednesday). — t.j. Dz.U. 2026
    poz. 1474, art. 47 ust. 1 pkt 4, ust. 2fa:
    https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf ; `wakacje-skladkowe.md` facts 36, 56;
    post `wakacje-skladkowe-zus.mdx` line 120 („do 20. dnia następnego miesiąca (art. 47 ust. 2fa).
    Za grudzień 2026 r. termin mija 20 stycznia 2027 r.”) · Confidence: HIGH (20th for the
    documents, quoted), MEDIUM (that pkt 4 also governs payment and covers every self-employed
    person paying only for herself: the KB quotes the deadline only through ust. 2fa) · Live: yes,
    2026-11-20 (brief) · KB: yes
    - **The 5th / 10th / 15th deadlines.** The KB quotes only pkt 4 („do 20 dnia”). That the 5th and
      10th were abolished from 1.01.2023, and that the 15th remains for jednostki budżetowe and
      samorządowe zakłady budżetowe while the 20th applies to everyone else including self-employed
      paying only for themselves: matches model knowledge, **NOT IN KB – verify locally** (read art.
      47 ust. 1 pkt 1–4 in Dz.U. 2026 poz. 1474). For Ania the only date is the 20th.
    - Whether a self-employed person paying only for herself must file DRA every month or may skip
      it when nothing changes (art. 47 ust. 2a-type exemption): **NOT IN KB**; do not state it.
18. **Annual health-contribution reconciliation (skala, liniowy, ryczałt) in the DRA for April, by
    20 May 2027 (Thursday, no shift).** Ustawa o świadczeniach opieki zdrowotnej finansowanych ze
    środków publicznych, art. 81 (ust. 2a onward; exact unit to verify), plus any 2026–2027 changes
    to the health contribution rules. No ELI/ISAP URL for this act exists in the repo. · Confidence:
    LOW · Live: no · KB: **NOT IN KB – verify locally** (the KB has no health contribution brief;
    `maly-zus-plus-2027.md` fact 8 only says Mały ZUS Plus does not reduce it).
19. **Wakacje składkowe: RWS only in the calendar month before the relief month, via eZUS; filed at
    any other time it is left unexamined; one month per calendar year; the health contribution is
    still due; documents still due by the 20th.** — `wakacje-skladkowe.md` answer and facts 29, 36,
    56–58 (art. 17a, 17b, 36d ust. 1, 5, art. 47 ust. 2fa, Dz.U. 2026 poz. 1474); post
    `wakacje-skladkowe-zus.mdx` · Confidence: HIGH · Live: yes, 2026-11-20 (brief) · KB: yes
    - 2027 last filing days (no shift, fact 3): for February → 31.01 (Sun); March → 28.02 (Sun);
      August → 31.07 (Sat); November → 31.10 (Sun). Post line 66 already says this.
20. **Mały ZUS Plus 2027: new users register (ZUS ZUA / ZZA, code 05 90 or 05 92) by 31 January;
    31.01.2027 is a Sunday; by the 2021 ZUS precedent the last day would be Monday 1.02.2027, but no
    ZUS 2027 notice exists; the post advises Friday 29.01.2027 to be safe.** Continuing users do not
    re-register; they report the annual data in DRA (or RCA) part II with the January settlement (so
    by the January DRA deadline, 20.02.2027 Sat → 22.02.2027 Mon if fact 2 holds; the brief says „do
    not state a date”). — `maly-zus-plus-2027.md` facts 13–15 and live verification (art. 36 ust.
    4b, art. 18c, Dz.U. 2026 poz. 1474; ZUS news 2021:
    https://www.zus.pl/-/prof-uscinska-do-1-lutego-przedsiebiorcy-moga-sie-zglaszac-do-malego-zus-u-plus);
    post `apps/web/content/pl/blog/maly-zus-plus-2027.mdx` lines 42, 90–96 · Confidence: HIGH
    (weekday, rule), MEDIUM (1.02.2027 shift) · Live: yes, 2026-12-18 (brief) · KB: yes
    - 2027 inputs (not a deadline): minimum wage 4 950 zł (Dz.U. 2026 poz. 1213 § 1), forecast
      average wage 10 033 zł (M.P. 2026 poz. 1098); ZUS had not published 2027 contribution amounts
      as of 2026-12-18 (`maly-zus-plus-2027.md` fact 6).

### E. KSeF and invoicing (one-off, 1 January 2027 and later)

21. **From 1.01.2027 every invoice to a business goes through KSeF regardless of amount: the art.
    145m option (paper/electronic invoices up to 10 000 zł gross per month) applies only „w okresie
    od dnia 1 kwietnia 2026 r. do dnia 31 grudnia 2026 r.”.** Applies to czynni and zwolnieni alike.
    — Dz.U. 2026 poz. 1263, art. 145m, art. 106ga ust. 1:
    https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ; `koniec-limitu-10000-zl.md` facts 1–2;
    `limit-zwolnienia-vat-2027.md` fact 11 · Confidence: HIGH · Live: yes (VAT text read live
    2026-10-26 in `wdt-dowody-stawka-0.md`; WATCHLIST baseline 2026-12-14) · KB: yes
    - Exclusions that stay: consumers (art. 106ga ust. 2 pkt 4), art. 113a SME scheme (pkt 6).
    - Open: an invoice for a 2026 sale issued in January 2027 (`limit-zwolnienia-vat-2027.md`
      unsettled list). Do not answer.
22. **From 1.01.2027 cash registers no longer issue invoices and a receipt with NIP is no longer a
    simplified invoice (end of art. 145n).** Verbatim art. 145n ust. 1: „W okresie od dnia 1 lutego
    2026 r. do dnia 31 grudnia 2026 r. podatnicy obowiązani do wystawiania faktur ustrukturyzowanych
    mogą wystawiać: 1) faktury elektroniczne lub faktury w postaci papierowej przy zastosowaniu kas
    rejestrujących; 2) paragony fiskalne uznane za faktury […]”. Podręcznik KSeF 2.0 cz. I
    (2026-08-06) p. 14. JPK marker FP for cash-register invoices (§ 11c) also only until 31.12.2026.
    — `faktura-z-kasy-fiskalnej-ksef-2027.md` facts 1, 3; `jpk-vat-znaczniki-ksef.md` fact 5 (Dz.U.
    2025 poz. 1800 § 11c) · Confidence: HIGH · Live: yes (briefs) · KB: yes
23. **Penalty (art. 106ni): in the law in force from 1.01.2027; UD477 (druk 3245) moves art. 106ni
    ust. 1–3, 5–7 to 1.01.2028.** Passed by the Sejm 6.11.2026 (437/1/1), no Senate amendments
    26.11.2026, signed by the President 16.12.2026; not published in Dz.U. as of 2026-12-17; entry
    into force 31.12.2026 once published. Penalty: up to 100% of the tax on the invoice, 18,7% of
    the gross amount when no tax is shown. MF announcement of 16.09.2026: deferral to the end
    of 2027. — Dz.U. 2026 poz. 1263 art. 106ni; `sankcje-ksef-ud477.md` answer, facts 1, 4–5; MF:
    https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r
    ; RCL https://legislacja.rcl.gov.pl/projekt/12414954 ; root CLAUDE.md · Confidence: HIGH (as of
    2026-12-17) · Live: yes, 2026-12-17 (brief/CHANGELOG) · KB: yes. **Recheck Dz.U. before
    publishing the post.**
24. **KSeF tokens and apps in 2027.** (a) The regulation in force still ends tokens on 31.12.2026
    (Dz.U. 2025 poz. 1815 § 13 ust. 1 pkt 1); a draft amendment (RCL 12416152, 27.10.2026) is not
    law. (b) CIRFMF (#834, Tier 3): tokens issued by 31.12.2026 usable until **30.11.2027**. (c) API
    2.10.1: `rev2` token endpoints on PROD **1.01.2027**; old token endpoints withdrawn
    **30.09.2027** (API 2.10.0). (d) API 2.11.0: KSeF certificates restricted to one context on PROD
    from **1.01.2027**. (e) Nowa Aplikacja Podatnika KSeF: PROD from **1.01.2027**; the current app
    keeps running, no end date announced. — `rozporzadzenie-ksef-i-tokeny.md` facts 1–4;
    `tokeny-ksef-po-2026.md` (answer, facts 15–18); `api-ksef-zmiany-cirfmf.md` facts 9, 12;
    https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md ;
    https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ ; root CLAUDE.md · Confidence: HIGH
    for (a), (c), (d), (e) as documentation; MEDIUM for (b) (API team statement, regulation not
    amended) · Live: yes (briefs, 2026-12-08 to 2026-12-17) · KB: yes. Ania-relevant: (a), (b), (e);
    (c), (d) only if her software uses the API.

### F. CEIDG, e-księgi, IKZE

25. **PKD 2025: last day to change codes yourself (free in CEIDG) 31.12.2026; automatic conversion
    in CEIDG and REGON „w terminie do dnia 31 stycznia 2027 r., jeżeli jest to możliwe”; if not
    possible, „po dniu 31 stycznia 2027 r. wykreśla się wpis z urzędu” (the whole entry).** MRiT:
    about 45 thousand CEIDG entries without any PKD code; no extension of the 31.12.2026 deadline
    (MRiT 2.12.2026). A wrong automatic code can be fixed later, free. — Ustawa z 21.11.2025, Dz.U.
    2025 poz. 1792, art. 12 ust. 1–2: https://api.sejm.gov.pl/eli/acts/DU/2025/1792/text.pdf ;
    `pkd-2025.md` facts 7, 10, 22–24, 56; MRiT:
    https://www.gov.pl/web/rozwoj-technologia/zadbaj-o-wlasciwy-kod-swojej-firmy-sprawdz-pkd-juz-dzis
    · Confidence: HIGH · Live: yes, 2026-12-03 (brief) · KB: yes. 31.01.2027 is a Sunday; this is a
    registry deadline, not a taxpayer deadline, so the shift question does not arise for Ania.
26. **JPK_ST: exempt for 2026–2028 (PIT on PKPIR/księgi and ryczałt); JPK_PKPIR and JPK_EWP are not
    exempt.** In force 16.12.2026. — Dz.U. 2026 poz. 1695 § 1 and poz. 1697 § 1
    (https://dziennikustaw.gov.pl/DU/2026/1695 , https://dziennikustaw.gov.pl/DU/2026/1697);
    `jpk-st-zwolnienie-2026-2028.md` facts 1–3 · Confidence: HIGH · Live: yes, 2026-12-17 (brief) ·
    KB: yes
27. **JPK_PKPIR / JPK_EWP sending deadline = annual-return deadline (art. 45 ust. 1 PIT / art. 21
    ust. 2 pkt 2 ryczałt), i.e. by 30 April of the following year; first year depends on the
    group.** Art. 66 ust. 1 of the act of 29.10.2021 (as amended): first for the tax year starting
    after 31.12.2025 (pkt 1) or after 31.12.2026 (pkt 2). MF page (Tier 3): pkt 1 = „pozostali
    podatnicy CIT i PIT zobowiązani do składania JPK_VAT za okresy miesięczne”; pkt 2 = „pozostali
    podatnicy, w tym podatnicy zobowiązani do składania JPK_VAT za okresy kwartalne”. Reading
    (MEDIUM): a JDG on JPK_V7M sends JPK_PKPIR / JPK_EWP for 2026 by 30.04.2027; a quarterly filer
    or a VAT-exempt JDG first for 2027, i.e. in 2028. — PIT art. 24a ust. 1e pkt 1, ryczałt art. 15
    ust. 12; `jpk-st-zwolnienie-2026-2028.md` facts 5–7; MF:
    https://www.podatki.gov.pl/podatki-firmowe/jednolity-plik-kontrolny/jpk_pd/jpk_pd · Confidence:
    HIGH (deadline linkage, dates of art. 66), MEDIUM (which group Ania falls into; the brief says
    the statutory wording of pkt 1/pkt 2 was not read) · Live: yes, 2026-12-17 (brief) · KB: yes
    (with that caveat). The 30 April date itself: fact 9 (NOT IN KB).
28. **IKZE: only payments made in the tax year count; 2027 limit for a person running a business 18
    059,40 zł (others 12 039,60 zł).** So 31.12.2027 (Friday) is the practical last day for 2027.
    The KB warns: do not say a transfer reaching the IKZE on 2 January counts for the previous year
    or that ordering it on 31 December is enough. — `ike-ikze.md` facts 11, 32 (art. 26 ust. 1 pkt
    2b PIT; ustawa o IKE/IKZE art. 13a ust. 1a; M.P. 2026 poz. 1062:
    https://api.sejm.gov.pl/eli/acts/MP/2026/1062/text.pdf) · Confidence: HIGH (limit, tax-year
    rule), MEDIUM (date of „dokonanie wpłaty” undefined) · Live: yes, 2026-12-03 (brief) · KB: yes

## 2027 calendar table

Weekdays computed with python (verified against the requester's list: 20.02 Sat, 20.03 Sat, 20.06
Sun, 20.11 Sat, 25.04 Sun, 25.07 Sun, 25.09 Sat, 25.12 Sat, 15.05 Sat, 31.01 Sun: all match). The
„shifted date” column applies Ordynacja art. 12 § 5 (fact 1) and, for ZUS, art. 31 sus (fact 2);
both are **NOT IN KB**, so every shifted date is MEDIUM until verified. „KB” = whether the
underlying deadline rule is verified in the KB.

| Month    | Statutory deadline                 | What                                                                                                                                                                                                                                                                      | Shifted date (weekday)                        | Legal basis                                                              | KB                               |
| -------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------- |
| Jan      | 1.01 (Fri, holiday)                | KSeF for all B2B invoices; end of art. 145m 10 000 zł and art. 145n cash-register invoices; penalty in law in force (UD477 pending publication → 1.01.2028); new AP PROD; `rev2` tokens PROD; white-list cost sanction gone for new invoices; ryczałt related-party rates | n/a (date of change)                          | VAT art. 145m, 145n, 106ga, 106ni; UD477; Dz.U. 2026 poz. 1371, 1585     | yes                              |
| Jan      | 20.01 (Wed)                        | ZUS DRA + contributions for December 2026                                                                                                                                                                                                                                 | 20.01 (Wed)                                   | sus art. 47 ust. 1 pkt 4                                                 | yes                              |
| Jan      | 20.01 (Wed)                        | PIT/ryczałt advance for December / Q4 2026 (rule unresolved, fact 8)                                                                                                                                                                                                      | 20.01 (Wed)                                   | PIT art. 44 ust. 6 (+ust. 21?); ryczałt art. 21 ust. 1                   | **no**                           |
| Jan      | 25.01 (Mon)                        | JPK_V7M December 2026 / JPK_V7K Q4 2026 + VAT payment; VAT-UE December                                                                                                                                                                                                    | 25.01 (Mon)                                   | VAT art. 99 ust. 1–3 (KB), art. 103 (not KB), art. 100 ust. 3 (KB)       | yes (99, 100) / no (103)         |
| Jan      | 31.01 (Sun)                        | Mały ZUS Plus registration (new users)                                                                                                                                                                                                                                    | Mon 1.02 by 2021 ZUS practice; no 2027 notice | sus art. 18c, 36 ust. 4b; ZUS 2021 news                                  | yes (MEDIUM shift)               |
| Jan      | 31.01 (Sun)                        | PKD 2025 automatic conversion in CEIDG/REGON ends; after it, entries without codes deleted                                                                                                                                                                                | n/a (registry deadline)                       | Dz.U. 2025 poz. 1792 art. 12                                             | yes                              |
| Jan      | 31.01 (Sun)                        | Last day to file RWS for February                                                                                                                                                                                                                                         | **no shift**                                  | sus art. 36d ust. 1, 5                                                   | yes                              |
| Feb      | 20.02 (Sat)                        | ZUS for January (continuing Mały ZUS Plus: annual data in DRA part II); PIT/ryczałt advance for January                                                                                                                                                                   | Mon 22.02                                     | sus art. 47 ust. 1 pkt 4; PIT art. 44 ust. 6; ryczałt art. 21 ust. 1     | ZUS yes / PIT no                 |
| Feb      | 20.02 (Sat)                        | Statement changing the form of taxation, if the first 2027 revenue was in January                                                                                                                                                                                         | Mon 22.02 (if art. 12 § 5 applies)            | PIT art. 9a ust. 2; ryczałt art. 9 ust. 1a                               | **no**                           |
| Feb      | 25.02 (Thu)                        | JPK_V7M January (+ V7K monthly ewidencja, not KB) + VAT; VAT-UE                                                                                                                                                                                                           | 25.02 (Thu)                                   | VAT art. 99, 100 ust. 3, 103                                             | yes / no (103, V7K)              |
| Feb      | 28.02 (Sun)                        | Last day to file RWS for March                                                                                                                                                                                                                                            | **no shift**                                  | sus art. 36d                                                             | yes                              |
| Mar      | 20.03 (Sat)                        | ZUS for February; advance for February                                                                                                                                                                                                                                    | Mon 22.03                                     | as above                                                                 | ZUS yes / PIT no                 |
| Mar      | 25.03 (Thu)                        | JPK_V7M February + VAT; VAT-UE                                                                                                                                                                                                                                            | 25.03 (Thu)                                   | VAT art. 99, 100, 103                                                    | yes / no (103)                   |
| Apr      | 20.04 (Tue)                        | ZUS for March; advance for March / Q1                                                                                                                                                                                                                                     | 20.04 (Tue)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Apr      | 25.04 (Sun)                        | JPK_V7M March / JPK_V7K Q1 + VAT; VAT-UE                                                                                                                                                                                                                                  | Mon 26.04                                     | VAT art. 99, 100, 103                                                    | yes / no (103)                   |
| Apr      | 30.04 (Fri)                        | PIT-36 / PIT-36L / PIT-28 for 2026 + annual tax; IKZE deduction (PIT/O)                                                                                                                                                                                                   | 30.04 (Fri)                                   | PIT art. 45 ust. 1; ryczałt art. 21 ust. 2                               | **no** (date)                    |
| Apr      | 30.04 (Fri)                        | JPK_PKPIR / JPK_EWP for 2026 (monthly JPK_VAT filers per MF; JPK_ST exempt)                                                                                                                                                                                               | 30.04 (Fri)                                   | PIT art. 24a ust. 1e; ryczałt art. 15 ust. 12; Dz.U. 2026 poz. 1695/1697 | yes (MEDIUM group)               |
| May      | 20.05 (Thu)                        | ZUS for April incl. annual health-contribution reconciliation; advance for April                                                                                                                                                                                          | 20.05 (Thu)                                   | sus art. 47; health act art. 81                                          | ZUS yes / health **no** / PIT no |
| May      | 25.05 (Tue)                        | JPK_V7M April + VAT; VAT-UE                                                                                                                                                                                                                                               | 25.05 (Tue)                                   | VAT                                                                      | yes / no (103)                   |
| Jun      | 20.06 (Sun)                        | ZUS for May; advance for May                                                                                                                                                                                                                                              | Mon 21.06                                     | as above                                                                 | ZUS yes / PIT no                 |
| Jun      | 25.06 (Fri)                        | JPK_V7M May + VAT; VAT-UE                                                                                                                                                                                                                                                 | 25.06 (Fri)                                   | VAT                                                                      | yes / no (103)                   |
| Jul      | 20.07 (Tue)                        | ZUS for June; advance for June / Q2                                                                                                                                                                                                                                       | 20.07 (Tue)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Jul      | 25.07 (Sun)                        | JPK_V7M June / JPK_V7K Q2 + VAT; VAT-UE                                                                                                                                                                                                                                   | Mon 26.07                                     | VAT                                                                      | yes / no (103)                   |
| Jul      | 31.07 (Sat)                        | Last day to file RWS for August                                                                                                                                                                                                                                           | **no shift**                                  | sus art. 36d                                                             | yes                              |
| Aug      | 20.08 (Fri)                        | ZUS for July; advance for July                                                                                                                                                                                                                                            | 20.08 (Fri)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Aug      | 25.08 (Wed)                        | JPK_V7M July + VAT; VAT-UE                                                                                                                                                                                                                                                | 25.08 (Wed)                                   | VAT                                                                      | yes / no (103)                   |
| Sep      | 20.09 (Mon)                        | ZUS for August; advance for August                                                                                                                                                                                                                                        | 20.09 (Mon)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Sep      | 25.09 (Sat)                        | JPK_V7M August + VAT; VAT-UE                                                                                                                                                                                                                                              | Mon 27.09                                     | VAT                                                                      | yes / no (103)                   |
| Sep      | 30.09 (Thu)                        | Old KSeF token API endpoints withdrawn (software only)                                                                                                                                                                                                                    | n/a                                           | CIRFMF API 2.10.0 changelog (Tier 3)                                     | yes                              |
| Oct      | 20.10 (Wed)                        | ZUS for September; advance for September / Q3                                                                                                                                                                                                                             | 20.10 (Wed)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Oct      | 25.10 (Mon)                        | JPK_V7M September / JPK_V7K Q3 + VAT; VAT-UE                                                                                                                                                                                                                              | 25.10 (Mon)                                   | VAT                                                                      | yes / no (103)                   |
| Oct      | 31.10 (Sun)                        | Last day to file RWS for November                                                                                                                                                                                                                                         | **no shift**                                  | sus art. 36d                                                             | yes                              |
| Nov      | 20.11 (Sat)                        | ZUS for October; advance for October                                                                                                                                                                                                                                      | Mon 22.11                                     | as above                                                                 | ZUS yes / PIT no                 |
| Nov      | 25.11 (Thu)                        | JPK_V7M October + VAT; VAT-UE                                                                                                                                                                                                                                             | 25.11 (Thu)                                   | VAT                                                                      | yes / no (103)                   |
| Nov      | 30.11 (Tue)                        | Tokens issued by 31.12.2026 stop working (API team statement; regulation not amended)                                                                                                                                                                                     | n/a                                           | CIRFMF #834; draft RCL 12416152                                          | yes (MEDIUM)                     |
| Dec      | 20.12 (Mon)                        | ZUS for November; advance for November                                                                                                                                                                                                                                    | 20.12 (Mon)                                   | as above                                                                 | ZUS yes / PIT no                 |
| Dec      | 25.12 (Sat, holiday)               | JPK_V7M November + VAT; VAT-UE                                                                                                                                                                                                                                            | Mon 27.12 (26.12 Sun is a holiday too)        | VAT                                                                      | yes / no (103)                   |
| Dec      | 31.12 (Fri)                        | IKZE payments for 2027 (limit 18 059,40 zł for JDG); change of form if first 2027 revenue in December; end of the MF-announced penalty deferral (UD477: 1.01.2028)                                                                                                        | 31.12 (Fri)                                   | PIT art. 26 ust. 1 pkt 2b; M.P. 2026 poz. 1062; PIT art. 9a ust. 2       | IKZE yes / form no               |
| Jan 2028 | 20.01.2028 (Thu), 25.01.2028 (Tue) | December 2027 ZUS/advance; December 2027 JPK + VAT                                                                                                                                                                                                                        | no shift                                      | as above                                                                 | as above                         |

Not in the table, because no 2027 user deadline: JPK_ST (exempt 2026–2028, fact 26); 15th-day ZUS
deadline (budget units only, fact 17); PKD self-change deadline (31.12.2026, already passed).

## Contradictions & Ambiguities

- **No contradiction with published posts on the dates used here.** `maly-zus-plus-2027.mdx`
  (1.02.2027 by 2021 practice, safe 29.01), `wakacje-skladkowe-zus.mdx` (no shift for RWS; ZUS by
  the 20th; 20.01.2027 for December 2026) and `pkd-2025-zmiana-kodow.mdx` agree with the KB.
- **Imprecision (not an error) in `apps/web/content/pl/blog/wdt-dowody-stawka-0.mdx` line 108:**
  „JPK za marzec, który składa do 25 kwietnia” in a 2026 example; 25.04.2026 was a Saturday, so by
  art. 12 § 5 OP (NOT IN KB) the last day was Monday 27.04.2026. Filing by the 25th is still on
  time, so nothing is wrong for the reader; flag only if the post is edited.
- **Shift rule vs RWS.** The KB treats the RWS month as having no extension (fact 3) while this
  brief applies art. 12 § 5 OP to tax deadlines and (via art. 31 sus) to ZUS payment deadlines. The
  two are consistent only if art. 31 sus covers „należności z tytułu składek” (payments, documents)
  and not applications such as RWS or the Mały ZUS Plus registration. The Mały ZUS Plus 1.02 shift
  rests on ZUS practice, not on art. 12 § 5. Keep the three cases separate in the post.
- **Art. 47 ust. 1 pkt 4 scope.** The KB quote reaches pkt 4 only through ust. 2fa (wakacje). That
  the same point is the general deadline for every self-employed person paying only for herself is
  MEDIUM until art. 47 ust. 1 is read in full.

## Unsettled Questions (do not answer definitively)

- December / Q4 advance for skala/liniowy and ryczałt (fact 8).
- Whether the change-of-form statement (art. 9a ust. 2) moves to 22.02.2027 (fact 10): legally
  likely (tax-act deadline), not confirmed by any source in the KB.
- Exact Mały ZUS Plus deadline in 2027 (no ZUS notice; fact 20).
- JPK_PKPIR / JPK_EWP: which group a quarterly or VAT-exempt JDG belongs to (fact 27).
- Health contribution: annual reconciliation rules for 2026 and any 2027 changes (fact 18).
- Whether DRA must be filed monthly by a self-employed person whose amounts do not change (fact 17).
- Invoice for a 2026 sale issued in January 2027 under art. 145m (fact 21).
- UD477 publication (fact 23) and the token regulation amendment (fact 24).

## To verify locally

Every item below is **NOT IN KB – statutory knowledge, verify locally**. Read the provision in the
listed text (ELI URL only where the act already appears in the repo).

| #   | Claim                                                                                                                                                                                                                   | Provision                                                                            | Text to read                                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| V1  | Saturday / public holiday → next working day (verbatim of § 5); whether Dz.U. 2026 poz. 846 changed art. 12                                                                                                             | Ordynacja podatkowa art. 12 § 5                                                      | https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf ; https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf                    |
| V2  | Art. 12 OP applies „odpowiednio” to ZUS contribution receivables                                                                                                                                                        | ustawa o sus art. 31                                                                 | https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf                                                                           |
| V3  | 2027 public holidays list incl. 24 December (and the amending act's Dz.U. position)                                                                                                                                     | ustawa o dniach wolnych od pracy art. 1                                              | no ELI/ISAP URL in repo; find via ISAP                                                                                           |
| V4  | PIT advances monthly by the 20th; quarterly option (mały podatnik, first year)                                                                                                                                          | PIT art. 44 ust. 3f–3h, ust. 6                                                       | https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf                                                                            |
| V5  | December / Q4 PIT advance: by 20 January, and the option to skip it by filing and paying by 20 January                                                                                                                  | PIT art. 44 ust. 6, ust. 21 (number to confirm)                                      | same as V4                                                                                                                       |
| V6  | Ryczałt monthly / quarterly by the 20th; quarterly revenue threshold; December / Q4 rule                                                                                                                                | ryczałt art. 21 ust. 1, 1a (and any December clause)                                 | https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf                                                                            |
| V7  | PIT-36 / PIT-36L window 15 February – 30 April; tax paid by 30 April                                                                                                                                                    | PIT art. 45 ust. 1, ust. 4                                                           | same as V4                                                                                                                       |
| V8  | PIT-28 by 30 April                                                                                                                                                                                                      | ryczałt art. 21 ust. 2 (pkt 2)                                                       | same as V6                                                                                                                       |
| V9  | Change of the form of taxation: 20th of the month after the first revenue / year end if December; filed via CEIDG                                                                                                       | PIT art. 9a ust. 2, 2a; ryczałt art. 9 ust. 1a                                       | same as V4, V6                                                                                                                   |
| V10 | VAT payment by the 25th, monthly and quarterly                                                                                                                                                                          | VAT art. 103 ust. 1, 2                                                               | https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf                                                                           |
| V11 | JPK_V7K: monthly ewidencja for each month of the quarter by the 25th                                                                                                                                                    | VAT art. 109 ust. 3b; JPK_VAT regulation (Dz.U. 2019 poz. 1988 as amended)           | https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ; https://api.sejm.gov.pl/eli/acts/DU/2025/1800/text.pdf (amendment only) |
| V12 | ZUS deadlines: pkt 1–4 of art. 47 ust. 1 (15th for budget units, 20th for others incl. self-employed paying for themselves; 5th/10th abolished from 2023); applies to payment as well as DRA; any monthly-DRA exemption | ustawa o sus art. 47 ust. 1, 2, 2a                                                   | https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf                                                                           |
| V13 | Annual health-contribution reconciliation in the DRA for April, by 20 May; 2027 rules                                                                                                                                   | ustawa o świadczeniach opieki zdrowotnej art. 81 (ust. 2a onward)                    | no ELI URL in repo; find via ISAP                                                                                                |
| V14 | Mały ZUS Plus: ZUS notice for 2027 (1.02.2027?) and the January DRA deadline for annual data                                                                                                                            | ZUS news                                                                             | https://www.zus.pl/o-zus/aktualnosci (from `maly-zus-plus-2027.md`)                                                              |
| V15 | Which JDGs send JPK_PKPIR / JPK_EWP for 2026 (statutory wording of art. 66 ust. 1 pkt 1–2)                                                                                                                              | act of 29.10.2021 (Dz.U. 2021 poz. 2105) art. 66, as amended by Dz.U. 2023 poz. 1059 | no ELI URL for these in repo; MF page https://www.podatki.gov.pl/podatki-firmowe/jednolity-plik-kontrolny/jpk_pd/jpk_pd          |
| V16 | UD477 published in Dz.U. before 31.12.2026                                                                                                                                                                              | —                                                                                    | https://api.sejm.gov.pl/eli/acts/DU/2026 (check after poz. 1713)                                                                 |

## Suggested Sources Section

For the „Źródła” footer (after local verification of V1–V13):

- Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5:
  https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf
- Ustawa o PIT, t.j. Dz.U. 2026 poz. 592, art. 9a, 44, 45:
  https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf
- Ustawa o zryczałtowanym podatku dochodowym, t.j. Dz.U. 2025 poz. 843, art. 9, 21:
  https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf
- Ustawa o VAT, t.j. Dz.U. 2026 poz. 1263, art. 99, 100, 103, 145m, 145n:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
- Ustawa o systemie ubezpieczeń społecznych, t.j. Dz.U. 2026 poz. 1474, art. 31, 36d, 47:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf
- Ustawa z 21.11.2025 (PKD 2025), Dz.U. 2025 poz. 1792, art. 12:
  https://api.sejm.gov.pl/eli/acts/DU/2025/1792/text.pdf
- Rozporządzenia MFiG z 10.12.2026 (JPK_ST), Dz.U. 2026 poz. 1695 i 1697:
  https://dziennikustaw.gov.pl/DU/2026/1695 , https://dziennikustaw.gov.pl/DU/2026/1697
- MF, „Przedłużenie odroczenia kar za błędy w stosowaniu KSeF do końca 2027 r.”:
  https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r
- ZUS, „Prof. Uścińska: do 1 lutego przedsiębiorcy mogą się zgłaszać do Małego ZUS-u plus” (2021):
  https://www.zus.pl/-/prof-uscinska-do-1-lutego-przedsiebiorcy-moga-sie-zglaszac-do-malego-zus-u-plus
- ZUS, „Zwolnienie z opłacania składek ZUS – wakacje składkowe”:
  https://www.zus.pl/-/zwolnienie-z-op%C5%82acania-sk%C5%82adek-zus-wakacje-sk%C5%82adkowe
- Obwieszczenie MRPiPS (IKZE 2027), M.P. 2026 poz. 1062:
  https://api.sejm.gov.pl/eli/acts/MP/2026/1062/text.pdf

Internal links for the post: `/blog/maly-zus-plus-2027`, `/blog/wakacje-skladkowe-zus`,
`/blog/pkd-2025-zmiana-kodow`, `/guides/zmiana-pkd-ceidg`, `/blog/koniec-limitu-10000-zl`,
`/blog/faktura-z-kasy-fiskalnej-ksef-2027`, `/blog/kary-ksef-2027-2028`,
`/blog/tokeny-ksef-po-2026`, `/blog/podatki-2027-jdg-weto`, `/blog/limit-zwolnienia-vat-2027`,
`/blog/ikze-dla-jdg`.

## Warning: Common Misconceptions

- **„ZUS płacę do 10. (albo 15.) dnia”**: for a JDG paying only for herself the KB-verified deadline
  is the 20th (fact 17); the 10th is pre-2023 (V12).
- **„Wniosek o wakacje składkowe złożę 1 lutego, bo 31 stycznia to niedziela”**: no shift; the
  application would count for the next month (fact 3).
- **„Od 2027 r. KSeF nie dotyczy zwolnionych z VAT”**: wrong; from 1.01.2027 every B2B invoice goes
  through KSeF, the 10 000 zł option ends (fact 21).
- **„Kary za KSeF od 1 stycznia 2027 r.” / „kary od 2028 r. to już prawo”**: both incomplete until
  UD477 is published in Dz.U. (fact 23).
- **„Do 31 grudnia 2026 r. trzeba wysłać JPK_ST”**: JPK_ST is exempt for 2026–2028 (fact 26).
- **„Weto = żadnych zmian podatkowych w 2027 r.”**: ryczałt related-party rates change from
  1.01.2027 (fact 11).

## Freshness Markers

- UD477 publication: check Dz.U. before 31.12.2026 and before publishing (fact 23).
- ZUS 2027 contribution amounts and any Mały ZUS Plus notice: January 2027 (facts 17, 20).
- Token regulation amendment (RCL 12416152): check Dz.U. (fact 24).
- Veto override (druk 3293): Sejm processes (fact 11).
- 2028 calendar: this brief is valid for 2027 only; review in December 2027.
