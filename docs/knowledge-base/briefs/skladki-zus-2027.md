# Research Brief: Składki ZUS 2027 dla JDG (podstawy, stopy, kwoty miesięczne, terminy)

**Requested by:** Orchestrator (content planning) **Date:** 2026-12-25 **Freshness:** written from
the repo KB only. Official hosts were blocked from this environment on 2026-12-25 (one test fetch:
`www.zus.pl` → proxy 403). Each fact gives the KB brief it comes from and that brief's own
live-fetch date. **All cited URLs were then fetched live locally on 2026-12-25; see „Live
verification 2026-12-25” at the end, which overrides the NOT IN KB / OPEN labels it resolves.**
**For content:** blog post (PL) „Składki ZUS 2027: ile zapłaci JDG co miesiąc”. **Persona:** Ania,
JDG, no employees, pays ZUS only for herself.

**Scope note:** outside the KSeF/MF corpus. Tier 1 = statutes and acts (ustawa o systemie
ubezpieczeń społecznych „sus”, t.j. Dz.U. 2026 poz. 1474; ustawa wypadkowa, t.j. Dz.U. 2025 poz.
1644; Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622; M.P. 2026 poz. 1098; Dz.U. 2026 poz. 1213);
Tier 2 = ZUS; Tier 3 = biznes.gov.pl. Source IDs [S*] / [M*] follow `wakacje-skladkowe.md` and
`maly-zus-plus-2027.md`; [K] = `kalendarz-jdg-2027.md`; [P] = `pkd-2025.md`. URLs in the source
table below. Quotes are copied from those briefs (verbatim there), not re-read today.

**Labels used below:** **OFFICIAL** = figure stated in an official source recorded in the KB;
**DERIVED** = our arithmetic on official inputs (not a ZUS figure); **NOT IN KB** = commonly stated,
but no KB brief records an official source; do not publish without a local check.

**Target query:** „składki ZUS 2027” (also „ZUS 2027 ile zapłacę”, „składki ZUS 2027 JDG”, „mały ZUS
2027 kwota”, „składki preferencyjne 2027”)

**Reader's question (Ania):** „Ile w 2027 r. zapłacę co miesiąc do ZUS jako JDG bez pracowników, od
kiedy obowiązują nowe kwoty i do kiedy je płacę?”

**Answer in two sentences:** In 2027 the standard monthly base for a JDG is 60% of the forecast
average wage 10 033 zł = 6 019,80 zł and the preferential base (first 24 months) is 30% of the
minimum wage 4 950 zł = 1 485,00 zł (inputs: M.P. 2026 poz. 1098, Dz.U. 2026 poz. 1213 § 1; bases
DERIVED, `wakacje-skladkowe.md` fact 63); at the 2026 rates this gives social contributions of 2
052,15 zł (1 904,66 zł without the voluntary sickness contribution) on the standard base and 469,85
zł (433,47 zł) on the preferential base, **our arithmetic, not a ZUS table: ZUS had not published
2027 amounts as of the last KB check on 2026-12-18**. The contributions for January 2027 are the
first on the new bases and are paid with the DRA by the 20th of the following month (sus art. 47
ust. 1 pkt 4), i.e. by Monday 22 February 2027, because 20 February 2027 is a Saturday (sus art. 31
with Ordynacja art. 12 § 5, [K] facts 1–2, 17); the health contribution comes on top and is not
estimated here.

**What changes the answer:**

- **ZUS publishes its 2027 table** on [S6]: its amounts replace facts 14–17 (DERIVED) and any
  difference must be checked (rates, accident rate, rounding).
- **Mały ZUS Plus:** individual base between 1 485,00 and 6 019,80 zł (DERIVED bounds; art. 18c ust.
  2 confirmed live 2026-12-25); amount depends on 2026 income (fact 8; `maly-zus-plus-2027.md`).
- **Preferential period (first 24 calendar months):** base 1 485,00 zł, no FP/FS (facts 6, 12).
- **Ulga na start:** no social contributions, only the health contribution (fact 9; the 6-month
  length is NOT IN KB).
- **Wakacje składkowe:** one month in 2027 without social contributions, health contribution still
  due (fact 23).
- **Voluntary sickness insurance (chorobowe) on or off:** changes the total (facts 14–17).
- **Accident rate other than 1,67%:** only if ZUS sets a different rate for the new rok składkowy or
  the payer reports 10+ insured (fact 11).
- **Paying above the minimum base:** amounts grow linearly; emerytalne/rentowe stop at the annual
  cap 300 990 zł (fact 20).
- **Other insurance titles (umowa o pracę etc.):** the KB records only that persons insured under an
  employment contract may join pension/disability insurance from other titles voluntarily (sus art.
  9 ust. 1); the "minimum wage" condition is NOT IN KB (fact 24).
- **Health contribution:** separate rules, separate amount; outside this brief (fact 21).

## Key Facts (ready to use)

### A. Inputs for 2027 (official)

1. **Forecast average wage for 2027 = 10 033 zł; annual cap for 2027 = 300 990 zł.** M.P. 2026 poz.
   1098: „kwota ograniczenia rocznej podstawy wymiaru składek […] w roku 2027 wynosi 300 990 zł, a
   przyjęta do jej ustalenia kwota prognozowanego przeciętnego wynagrodzenia wynosi 10 033 zł”.
   Cross-check in another KB brief: the IKZE 2027 limits divide back to the same 10 033 zł
   (`ike-ikze.md` fact 11). — [S18] via `wakacje-skladkowe.md` fact 63 (live 2026-11-20;
   re-confirmed in `maly-zus-plus-2027.md` live verification 2026-12-18) Tier 1 Confidence: HIGH
   OFFICIAL Ania-relevant: yes
2. **Minimum wage from 1 January 2027 = 4 950 zł.** Dz.U. 2026 poz. 1213 § 1 (Rozporządzenie Rady
   Ministrów z 14 września 2026 r.). — [S19] via `wakacje-skladkowe.md` fact 63; confirmed
   2026-12-18 (`maly-zus-plus-2027.md`) Tier 1 Confidence: HIGH OFFICIAL Ania-relevant: yes
3. **ZUS 2027 amounts not published as of 2026-12-25 (live check; see the end).** The ZUS page
   „Wysokość składek za osoby prowadzące działalność gospodarczą” [S6] (dated 2 February 2026)
   „still shows only 2026 (5 652 zł; 1441,80 zł)”. The ZUS news feed was re-checked on 2026-12-23 by
   `pnpm check:sources`; the only item recorded (22.12.2026, FUS subsidy) brought „no change to
   contributions or rules” (`CHANGELOG.md`, 2026-12-23). For 2026 the news item was titled
   „Informacja o wysokości składek na ubezpieczenia społeczne w 2026 r.”; the 2026 table carries the
   heading „Składki za styczeń – grudzień 2026 roku”. — `maly-zus-plus-2027.md` fact 6 and live
   verification; `wakacje-skladkowe.md` fact 63; `CHANGELOG.md` Tier 2 Confidence: HIGH (as of
   2026-12-18) Ania-relevant: yes (say "kwoty ZUS jeszcze nie podał")

### B. The bases in 2027

4. **Standard base (art. 18 ust. 8 sus): 60% × 10 033 zł = 6 019,80 zł.** ZUS describes the 2026
   base as „5 652 zł (60% of the forecast average wage 9 420 zł)” (0,6 × 9 420 = 5 652,00 ✓). Art.
   18d sus refers to „najniższa obowiązująca danego ubezpieczonego podstawa wymiaru składek, o
   której mowa w art. 18 ust. 8 albo art. 18a ust. 1, lub podstawa wymiaru składek ustalona zgodnie
   z art. 18c ust. 1 i 2”. The wording of art. 18 ust. 8 itself is not quoted in the KB. — [S6],
   [S1] via `wakacje-skladkowe.md` facts 25, 59, 63 Tier 1/2 Confidence: HIGH (rule, inputs) DERIVED
   (6 019,80 zł) Ania-relevant: yes
5. **Who pays on the standard base:** anyone not on ulga na start, preferential contributions or
   Mały ZUS Plus. A person may declare a higher base; art. 18d excludes art. 18 ust. 9 and 10 only
   for the wakacje month („Przepisów art. 18 ust. 9 i 10 nie stosuje się”), and ZUS says no higher
   base may be declared for that month. The general wording of art. 18 ust. 9–10 is NOT IN KB. —
   `wakacje-skladkowe.md` fact 25 Confidence: MEDIUM (rule for "higher base" only implied)
6. **Preferential base („mały ZUS”, „składki preferencyjne”, art. 18a sus): 30% × 4 950 zł = 1
   485,00 zł, for the first 24 calendar months.** Art. 18a ust. 1: „w okresie pierwszych 24 miesięcy
   kalendarzowych od dnia rozpoczęcia wykonywania działalności gospodarczej”; art. 18aa: „od dnia
   objęcia ubezpieczeniami”. ZUS 2026: base 1 441,80 zł = 30% of 4 806 zł (0,3 × 4 806 = 1 441,80
   ✓). Exclusions from art. 18a (e.g. work for a former employer) are NOT IN KB for art. 18a itself;
   the KB records them only for art. 18c. — [S1], [S6] via `wakacje-skladkowe.md` facts 47, 60, 63
   Tier 1/2 Confidence: HIGH (rule, inputs) DERIVED (1 485,00 zł) Ania-relevant: yes
7. **Naming:** ZUS calls this „składki preferencyjne”; „mały ZUS” is colloquial and is easily
   confused with „Mały ZUS Plus” (art. 18c). The KB records no official use of the bare term „mały
   ZUS”. — `wakacje-skladkowe.md` facts 37, 46; `maly-zus-plus-2027.md` Confidence: MEDIUM (absence
   of an official term in the KB)
8. **Mały ZUS Plus (art. 18c sus): individual base, 2027 bounds 1 485,00–6 019,80 zł.** Base = 50%
   of the average monthly 2026 business income, „not lower than 30% of the minimum wage, not higher
   than 60% of the forecast average wage”; eligibility for 2027: 2026 revenue ≤ 120 000 zł
   (pro-rated for part years), at least 60 days of business in 2026, exclusions; registration by 31
   January (31.01.2027 is a Sunday; 1.02.2027 by the 2021 ZUS precedent, not confirmed for 2027).
   Only social contributions are reduced. Fundusz Pracy on this base: not covered by the KB, do not
   state. — `maly-zus-plus-2027.md` facts 1–8, 13–14 (art. 18c confirmed live 2026-12-18) Tier 1/2
   Confidence: HIGH (rule), DERIVED (bounds) Ania-relevant: yes
9. **Ulga na start: no social contributions, only the health contribution.** ZUS: „Ulga na start
   zwalnia Cię tylko ze składek na ubezpieczenia społeczne (emerytalne, rentowe, wypadkowe i
   chorobowe).” Sus art. 8 ust. 6a: „Za osobę prowadzącą pozarolniczą działalność nie uważa się w
   rozumieniu niniejszej ustawy osoby fizycznej, o której mowa w art. 18 ust. 1 ustawy z dnia 6
   marca 2018 r. – Prawo przedsiębiorców.” **Length „6 miesięcy” and the conditions of Prawo
   przedsiębiorców art. 18 ust. 1: NOT IN KB** (that article was never read in this KB). That the 24
   preferential months follow ulga na start: NOT IN KB. — [S6], [S1] via `wakacje-skladkowe.md` fact
   15 (live 2026-11-20) Tier 1/2 Confidence: HIGH (what is waived), NOT IN KB (duration)
   Ania-relevant: yes

### C. Contribution rates (implied by the 2026 ZUS table; statutory rate provisions not in KB)

The KB does not quote the statutory rate provision of the sus act (the article setting 19,52%, 8%,
2,45%) nor the FP/FS acts. Each rate below is **recomputed from the official 2026 ZUS amounts** [S6]
(`wakacje-skladkowe.md` facts 59–60): rounding each product half-up to the grosz reproduces every
ZUS figure, on both bases.

| Component                               | Rate   | 5 652,00 zł × rate    | ZUS 2026 | 1 441,80 zł × rate | ZUS 2026 |
| --------------------------------------- | ------ | --------------------- | -------- | ------------------ | -------- |
| emerytalne                              | 19,52% | 1 103,2704 → 1 103,27 | 1 103,27 | 281,43936 → 281,44 | 281,44   |
| rentowe                                 | 8,00%  | 452,16                | 452,16   | 115,344 → 115,34   | 115,34   |
| wypadkowe                               | 1,67%  | 94,3884 → 94,39       | 94,39    | 24,07806 → 24,08   | 24,08    |
| chorobowe (voluntary)                   | 2,45%  | 138,474 → 138,47      | 138,47   | 35,3241 → 35,32    | 35,32    |
| Fundusz Pracy i Fundusz Solidarnościowy | 2,45%  | 138,474 → 138,47      | 138,47   | not due            | none     |
| **Total with chorobowe**                |        | **1 926,76**          | 1 926,76 | **456,18**         | 456,18   |
| **Total without chorobowe**             |        | **1 788,29**          | 1 788,29 | **420,86**         | 420,86   |

10. **Emerytalne 19,52%, rentowe 8%: the whole rate sits in the JDG's own bill.** 5 652,00 × 0,1952
    = 1 103,27 and × 0,08 = 452,16 match ZUS. So the JDG pays the full rate, not an employee share.
    The statutory provision is NOT IN KB. — [S6] via `wakacje-skladkowe.md` fact 59 Confidence: HIGH
    (consistent with ZUS amounts) Ania-relevant: yes
11. **Wypadkowe 1,67% for a payer reporting up to 9 insured.** ZUS shows 94,39 zł „at 1,67%”.
    Accident act art. 28 ust. 1: for a payer reporting „nie więcej niż 9 ubezpieczonych” the rate is
    „50 % najwyższej stopy procentowej ustalonej na dany rok składkowy dla grup działalności”; from
    10 insured it depends on the activity group (ust. 2). **The KB does not define the „rok
    składkowy” (e.g. a year starting 1 April), does not record the highest rate, and does not state
    whether 1,67% stays for 2027 or changes during 2027.** The 2026 ZUS table presents 1,67% for the
    whole of January–December 2026. — [S6] via `wakacje-skladkowe.md` fact 59; [P] fact 47 ([S14],
    live per `pkd-2025.md`); post `wakacje-skladkowe-zus.mdx` („przy stopie składki wypadkowej
    1,67%”) Tier 1/2 Confidence: HIGH (1,67% in 2026; art. 28 ust. 1), OPEN (2027 rate, rok
    składkowy) Ania-relevant: yes
12. **Chorobowe 2,45%: voluntary for a JDG.** ZUS gives a separate total „bez dobrowolnego
    ubezpieczenia chorobowego” (1 788,29 zł). — [S6] via `wakacje-skladkowe.md` facts 21, 59
    Confidence: HIGH Ania-relevant: yes
13. **Fundusz Pracy i Fundusz Solidarnościowy 2,45% (one combined line in ZUS): due on the standard
    base, not on the preferential base.** „No FP/FS on this base” (preferential). The split between
    FP and FS, and the FP exemption cases (age, other titles, etc.), are NOT IN KB. FP on Mały ZUS
    Plus: not covered. — [S6] via `wakacje-skladkowe.md` facts 59–60; `maly-zus-plus-2027.md` fact 8
    Confidence: HIGH (combined 2,45% on standard base, none on preferential), NOT IN KB (exemptions)
    Ania-relevant: yes

### D. Monthly amounts in 2027 (DERIVED: arithmetic on official inputs, NOT a ZUS table)

Method: 2027 base × the rates of section C (2026 rates, assumed unchanged; fact 11 caveat for
wypadkowe), each component rounded half-up to the grosz separately, then summed. This is the method
that reproduces all 2026 ZUS figures (section C). Computed with Python `decimal` on 2026-12-25.

14. **Standard base 6 019,80 zł:**
    - emerytalne: 6 019,80 × 0,1952 = 1 175,06496 → **1 175,06 zł**
    - rentowe: 6 019,80 × 0,08 = 481,584 → **481,58 zł**
    - wypadkowe: 6 019,80 × 0,0167 = 100,53066 → **100,53 zł**
    - chorobowe: 6 019,80 × 0,0245 = 147,4851 → **147,49 zł**
    - FP i FS: 6 019,80 × 0,0245 = 147,4851 → **147,49 zł**
    - **total with chorobowe 2 052,15 zł; without chorobowe 1 904,66 zł**
    - (emerytalne + rentowe = 1 656,64 zł) — DERIVED Confidence: arithmetic exact; amounts depend on
      ZUS confirming base and rates Ania-relevant: yes
15. **Preferential base 1 485,00 zł (no FP/FS):**
    - emerytalne: 1 485,00 × 0,1952 = 289,872 → **289,87 zł**
    - rentowe: 1 485,00 × 0,08 = **118,80 zł**
    - wypadkowe: 1 485,00 × 0,0167 = 24,7995 → **24,80 zł**
    - chorobowe: 1 485,00 × 0,0245 = 36,3825 → **36,38 zł**
    - **total with chorobowe 469,85 zł; without chorobowe 433,47 zł** — DERIVED Ania-relevant: yes
16. **Change vs 2026 (DERIVED):** standard +125,39 zł with chorobowe (2 052,15 − 1 926,76), +116,37
    zł without (1 904,66 − 1 788,29); preferential +13,67 zł (469,85 − 456,18), +12,61 zł without
    (433,47 − 420,86). — DERIVED
17. **Mały ZUS Plus 2027:** amount = individual base × the rates. Social contributions without
    FP/FS: at the lower bound 1 485,00 zł = fact 15 (469,85 zł with chorobowe, 433,47 zł without);
    at the upper bound 6 019,80 zł = 1 175,06 + 481,58 + 100,53 + 147,49 = 1 904,66 zł with
    chorobowe, 1 757,17 zł without; plus FP/FS 147,49 zł only if due on this base (not covered by
    the KB). Rate sum without FP/FS: 19,52 + 8 + 1,67 = 29,19% (31,64% with chorobowe), before
    per-component rounding. — DERIVED Confidence: MEDIUM (FP/FS treatment open) Ania-relevant: yes

### E. From when, and until when to pay

18. **New bases apply from the contributions for January 2027.** The inputs are set „w roku 2027”
    (M.P. 2026 poz. 1098) and „from 1 January 2027” (Dz.U. 2026 poz. 1213 § 1); the 2026 ZUS table
    is labelled „Składki za styczeń – grudzień 2026 roku”. The KB has no ZUS sentence stating that
    January 2027 contributions use the 2027 bases. Contributions for December 2026 (paid by
    20.01.2027) are still 2026 amounts. — [S18], [S19], [S6] via `wakacje-skladkowe.md` fact 63; [K]
    fact 17 Confidence: MEDIUM (by analogy with the 2026 table) Ania-relevant: yes
19. **Deadline: DRA and payment by the 20th of the following month; Saturday/Sunday/holiday → next
    working day.** Sus art. 47 ust. 1 pkt 4: „do 20 dnia następnego miesiąca – dla pozostałych
    płatników składek” (same sentence covers sending the DRA and paying). Sus art. 31: „Do
    należności z tytułu składek stosuje się odpowiednio: art. 7a, art. 12, art. 26, […] ustawy […] –
    Ordynacja podatkowa.” Ordynacja art. 12 § 5: „Jeżeli ostatni dzień terminu przypada na sobotę
    lub dzień ustawowo wolny od pracy, za ostatni dzień terminu uważa się następny dzień po dniu lub
    dniach wolnych od pracy […]”. **January 2027 contributions: 20.02.2027 is a Saturday → Monday
    22.02.2027.** Other 2027 weekend shifts of the 20th: 20.03 (Sat) → 22.03; 20.06 (Sun) → 21.06;
    20.11 (Sat) → 22.11. December 2026 contributions: Wednesday 20.01.2027 (no shift). — [S1], OP
    (Dz.U. 2026 poz. 622, 846) via [K] facts 1–2, 17 and 2027 table (all read live 2026-12-19) Tier
    1 Confidence: HIGH Ania-relevant: yes
    - Continuing Mały ZUS Plus users report annual data in DRA part II with the January settlement;
      by fact 19 that is 22.02.2027, but `maly-zus-plus-2027.md` fact 15 says „do not state a date”
      because no ZUS source ties the two. — [K] fact 20 Confidence: MEDIUM

### F. Annual cap

20. **Annual cap 2027: 300 990 zł (= 30 × 10 033 zł, arithmetic check ✓).** It limits the annual
    base for emerytalne and rentowe; the KB does not quote the sus provision on the cap, but ZUS's
    wakacje settlement instruction has examples where, after the maximum annual base was reached,
    only accident, voluntary sickness and FP/FS remained (titles read). DERIVED: on the minimum
    standard base Ania's yearly base is 12 × 6 019,80 = 72 237,60 zł, far below the cap; the cap is
    reached within 12 months only with a monthly base of at least 300 990 / 12 = 25 082,50 zł. —
    [S18] via `wakacje-skladkowe.md` facts 51, 63 Tier 1/2 Confidence: HIGH (amount), MEDIUM (which
    contributions; from ZUS example titles) Ania-relevant: low (only if she pays above the minimum)

### G. Health contribution (pointer only)

21. **Separate contribution, not reduced by preferential contributions, Mały ZUS Plus, ulga na start
    or wakacje składkowe; 2026 minimums:** skala / liniowy: not lower than **432,54 zł** for
    February 2026 – January 2027; ryczałt: 498,35 / 830,58 / 1 495,04 zł by revenue band (period not
    stated in the KB beyond „2026”); karta podatkowa: 432,54 zł. **2027 health amounts: do not
    estimate** (the KB holds no 2027 input for them). Annual reconciliation for
    skala/liniowy/ryczałt in the DRA for April, by 20 May 2027 (health act art. 81 ust. 2k–2l). —
    [S6] via `wakacje-skladkowe.md` facts 22, 62; `maly-zus-plus-2027.md` fact 8; [K] fact 18 (read
    live 2026-12-19) Tier 1/2 Confidence: HIGH Ania-relevant: yes
22. **January 2027 (skala/liniowy):** the 432,54 zł minimum still covers January 2027 per the ZUS
    period „February 2026 – January 2027”. The minimum from February 2027 is not in the KB. — [S6]
    via `wakacje-skladkowe.md` fact 62 Confidence: HIGH Ania-relevant: yes

### H. Situations that change the amount

23. **Wakacje składkowe:** one month per calendar year without own emerytalne, rentowe, wypadkowe,
    voluntary chorobowe (if insured in the filing month and the month before) and FP/FS; health
    contribution still due; RWS only in the calendar month before the relief month, no weekend
    extension. Value 2027 on the standard base = fact 14 totals (DERIVED). — `wakacje-skladkowe.md`
    facts 21–22, 29, 52, 58 Tier 1/2 Confidence: HIGH Ania-relevant: yes
24. **Business alongside an employment contract:** KB records only sus art. 9 ust. 1: „Mogą one
    dobrowolnie, na swój wniosek, być objęte ubezpieczeniami emerytalnym i rentowymi również z
    innych tytułów”. **The condition that the salary is at least the minimum wage, and what remains
    compulsory from the business (health contribution), are NOT IN KB.** — [S1] via
    `wakacje-skladkowe.md` fact 20 Confidence: MEDIUM (partial) Ania-relevant: yes (common case;
    keep to one cautious sentence or omit)
25. **Employees / 10+ insured:** contributions for others, and the activity-group accident rate, are
    out of scope (art. 28 ust. 2 accident act, [P] fact 47).

## Source URL table

| ID    | Source                                                                                   | URL                                                                                                           | Last fetched live (per KB) |
| ----- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------- |
| [S1]  | Ustawa o systemie ubezpieczeń społecznych, t.j. Dz.U. 2026 poz. 1474                     | https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf                                                        | 2026-12-19 ([K])           |
| [S6]  | ZUS, „Wysokość składek za osoby prowadzące działalność gospodarczą” (02.02.2026)         | https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne  | 2026-12-18 (still 2026)    |
| [S18] | Obwieszczenie MRPiPS z 3 listopada 2026 r., M.P. 2026 poz. 1098                          | https://api.sejm.gov.pl/eli/acts/MP/2026/1098/text.pdf                                                        | 2026-12-18                 |
| [S19] | Rozporządzenie RM z 14 września 2026 r. (płaca minimalna 2027), Dz.U. 2026 poz. 1213     | https://api.sejm.gov.pl/eli/acts/DU/2026/1213/text.pdf                                                        | 2026-12-18                 |
| [S3]  | ZUS, „Zwolnienie z opłacenia składek ZUS – wakacje składkowe” (26.06.2026)               | https://www.zus.pl/-/zwolnienie-z-op%C5%82acania-sk%C5%82adek-zus-wakacje-sk%C5%82adkowe                      | 2026-11-20                 |
| [M2]  | ZUS, „Mały ZUS plus – zgłoszenie do ubezpieczeń” (29.12.2023, about 2024 registration)   | https://www.zus.pl/firmy/przedsiebiorco-przeczytaj-wazne/maly-zus-plus                                        | 2026-12-18                 |
| [M8]  | biznes.gov.pl, „Mniejsze składki ZUS – ulga Mały ZUS Plus”                               | https://www.biznes.gov.pl/pl/portal/00284                                                                     | 2026-12-18                 |
| [S14] | Ustawa wypadkowa, t.j. Dz.U. 2025 poz. 1644, art. 28                                     | https://api.sejm.gov.pl/eli/acts/DU/2025/1644/text.pdf                                                        | per `pkd-2025.md`          |
| OP    | Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5 (amended Dz.U. 2026 poz. 846) | https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf ; https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf | 2026-12-19                 |
| UZ    | Ustawa o świadczeniach opieki zdrowotnej, t.j. Dz.U. 2025 poz. 1461, art. 81             | https://api.sejm.gov.pl/eli/acts/DU/2025/1461/text.pdf                                                        | 2026-12-19                 |
| News  | ZUS, Aktualności (watch for the 2027 table)                                              | https://www.zus.pl/o-zus/aktualnosci                                                                          | 2026-12-30 (check:sources) |

All URLs except [M8] and UZ were fetched live on 2026-12-25 (HTTP 200); see the next-to-last
section.

## Contradictions & Ambiguities

- **No contradiction found** between the KB briefs and published posts on the 2026 amounts, the 2027
  inputs or the 20th-day deadline. `wakacje-skladkowe-zus.mdx` says „Kwot na 2027 r. ZUS jeszcze nie
  opublikował, więc ich nie podajemy”; `maly-zus-plus-2027.mdx` gives only the 2027 bounds as „nasze
  wyliczenie”. A post with 2027 amounts must keep the same "our arithmetic" framing.
- **„Mały ZUS” vs „Mały ZUS Plus”:** the target audience uses „mały ZUS” for the preferential
  contributions (art. 18a); the KB has no official source for that colloquial term (fact 7).
- **Rok składkowy (accident insurance):** art. 28 ust. 1 ties the rate to „dany rok składkowy”; ZUS
  shows 1,67% for January–December 2026. Whether the 2027 rate differs from some month of 2027 is
  not recorded (fact 11).
- **FP and FS as one line:** ZUS shows one combined amount; separate rounding of FP and FS could in
  principle differ by 1 grosz from the combined product. For both 2026 bases and the 2027 standard
  base the combined product matches; the split rates themselves are NOT IN KB.

## Unsettled Questions (do not answer definitively)

- The 2027 amounts as ZUS figures: until ZUS publishes, present facts 14–17 only as „nasze
  wyliczenie na podstawie oficjalnych danych”.
- Accident rate for 2027 (fact 11).
- Ulga na start: 6-month length and conditions (Prawo przedsiębiorców art. 18 ust. 1) and its order
  relative to the 24 preferential months (fact 9).
- FP/FS: exemptions and treatment on Mały ZUS Plus (facts 13, 17).
- Business plus umowa o pracę with at least the minimum wage (fact 24).
- 2027 health-contribution minimums (fact 22).
- Exclusions from preferential contributions (art. 18a; e.g. former employer) (fact 6).

## To verify locally (before publishing)

| #   | Claim                                                                                                                | Where                           |
| --- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| V1  | ZUS 2027 table published? amounts vs facts 14–15                                                                     | [S6]; News                      |
| V2  | Statutory rates 19,52% / 8% / 2,45% (sus rate provision; article not cited in the KB) and FP/FS split and exemptions | [S1]; FP/FS acts (no URL in KB) |
| V3  | Art. 18 ust. 8–10, 18a (incl. exclusions), the cap provision (applies to emerytalne/rentowe?)                        | [S1]                            |
| V4  | Accident rate for 2027 and the rok składkowy (1 April – 31 March?)                                                   | [S14]; [S6]                     |
| V5  | Ulga na start: 6 months, conditions (Prawo przedsiębiorców art. 18)                                                  | no URL in KB                    |
| V6  | Business alongside umowa o pracę: minimum-wage condition (sus art. 9 ust. 1)                                         | [S1]                            |

## Suggested Sources Section

For the article's „Źródła” footer:

- ZUS, „Wysokość składek za osoby prowadzące działalność gospodarczą”:
  https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne
- Obwieszczenie MRPiPS z 3 listopada 2026 r. (prognozowane przeciętne wynagrodzenie i limit
  30-krotności na 2027 r.), M.P. 2026 poz. 1098:
  https://api.sejm.gov.pl/eli/acts/MP/2026/1098/text.pdf
- Rozporządzenie Rady Ministrów z 14 września 2026 r. w sprawie minimalnego wynagrodzenia za pracę w
  2027 r., Dz.U. 2026 poz. 1213: https://api.sejm.gov.pl/eli/acts/DU/2026/1213/text.pdf
- Ustawa o systemie ubezpieczeń społecznych, t.j. Dz.U. 2026 poz. 1474, art. 8 ust. 6a, 18, 18a,
  18c, 31, 47: https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf
- Ustawa o ubezpieczeniu społecznym z tytułu wypadków przy pracy i chorób zawodowych, t.j. Dz.U.
  2025 poz. 1644, art. 28: https://api.sejm.gov.pl/eli/acts/DU/2025/1644/text.pdf
- Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5:
  https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf
- ZUS, „Mały ZUS plus”: https://www.zus.pl/firmy/przedsiebiorco-przeczytaj-wazne/maly-zus-plus

Internal links: `/blog/maly-zus-plus-2027`, `/blog/wakacje-skladkowe-zus`,
`/blog/kalendarz-jdg-2027`.

## Warning: Common Misconceptions

- **„ZUS podał już składki na 2027 r.”**: not as of the last KB check (2026-12-18); any 2027 amount
  is arithmetic until the ZUS table appears (fact 3).
- **„Nowe kwoty płacę już w styczniu 2027”**: in January 2027 Ania pays the contributions for
  December 2026, still on the 2026 bases; the new bases apply to January 2027, paid by 22.02.2027
  (facts 18–19).
- **„ZUS płacę do 10. (albo 15.)”**: for a JDG paying only for herself the deadline is the 20th ([K]
  fact 17).
- **„Termin to zawsze 20., nawet w sobotę”**: a Saturday/Sunday/holiday moves it to the next working
  day (fact 19); this does not apply to the RWS application (fact 23).
- **„Preferencyjny ZUS obejmuje też Fundusz Pracy”**: FP/FS is not due on the preferential base
  (fact 13).
- **„Mały ZUS Plus / ulga na start obniża składkę zdrowotną”**: no (facts 8, 9, 21).
- **„Limit 30-krotności dotyczy każdej JDG”**: at the minimum base the yearly base is 72 237,60 zł,
  far below 300 990 zł (fact 20).

## Freshness Markers

- ZUS 2027 contribution table on [S6] and a matching ZUS news item: expected January/February 2027
  (WATCHLIST: „published around January/February”); then replace facts 14–17 with ZUS figures.
- Health contribution minimum from February 2027 (skala/liniowy) and 2027 ryczałt bands.
- Accident rate for the next rok składkowy (fact 11).
- Any act amending sus art. 18, 18a, 18c or the rates; druk 1940 (Mały ZUS Plus limit) not enacted
  as of 2026-12-18.

## Live verification 2026-12-25 (local machine, all HTTP 200)

- **[S6] ZUS table:** still „Informacja o wysokości składek na ubezpieczenia społeczne w 2026 r.”
  (dated 2 lutego 2026), „Składki za styczeń – grudzień 2026 roku”; all 2026 amounts in section C
  match. Footnote [2]: „Składkę na ubezpieczenie wypadkowe w wyliczeniu ustaliliśmy stosując stopę
  procentową 1,67%”. Footnote [3] (FP i FS): „Nie opłacasz składki na te fundusze, gdy skończyłaś 55
  lat (kobiety) albo skończyłeś 60 lat (mężczyźni).” Footnote [1]: „Roczna podstawa wymiaru na
  ubezpieczenia emerytalne i rentowe w 2026 roku może wynosić maksymalnie 282 600 zł.” Health
  minimum skala/liniowy 432,54 zł „za miesiące od lutego 2026 r. do stycznia 2027 r.” confirmed.
- **ZUS Aktualności:** newest items 22.12.2026 („ZUS oddaje do budżetu kolejne pieniądze”) back to
  1.12.2026; none on 2027 contribution amounts. Facts 14–17 stay DERIVED.
- **M.P. 2026 poz. 1098** (obwieszczenie z 3 listopada 2026 r., ogłoszone 4 listopada): „kwota
  ograniczenia rocznej podstawy wymiaru składek na ubezpieczenia emerytalne i rentowe w roku 2027
  wynosi 300 990 zł, a przyjęta do jej ustalenia kwota prognozowanego przeciętnego wynagrodzenia
  wynosi 10 033 zł”. The cap covers **emerytalne and rentowe only** (title and text).
- **Dz.U. 2026 poz. 1213 § 1:** „Od dnia 1 stycznia 2027 r. ustala się minimalne wynagrodzenie za
  pracę w wysokości 4950 zł.” Full title: „w sprawie wysokości minimalnego wynagrodzenia za pracę
  oraz wysokości minimalnej stawki godzinowej w 2027 r.”
- **Sus (Dz.U. 2026 poz. 1474):** art. 18 ust. 8: „zadeklarowana kwota, nieniższa jednak niż 60 %
  prognozowanego przeciętnego wynagrodzenia miesięcznego […] Składka w nowej wysokości obowiązuje od
  dnia 1 stycznia do dnia 31 grudnia danego roku” (resolves fact 18 for the standard base). Art. 18a
  ust. 1: „w okresie pierwszych 24 miesięcy kalendarzowych od dnia rozpoczęcia wykonywania
  działalności gospodarczej […] nieniższa jednak niż 30 % kwoty minimalnego wynagrodzenia”; ust. 2
  exclusions: business in the last 60 months, work for a former employer. Art. 18aa ust. 1 and 3:
  after ulga na start the 24 months count „od dnia objęcia ubezpieczeniami”. Art. 18c ust. 1–2:
  revenue ≤ 120 000 zł; base not above 60% of the forecast wage, not below 30% of the minimum wage
  „obowiązującego w styczniu danego roku”. Art. 19 ust. 1 and 3: annual cap for emerytalne and
  rentowe; art. 20 ust. 2: the cap does not apply to the chorobowe and wypadkowe base. Art. 22 ust.
  1: 19,52% / 8,00% / 2,45% / 0,40–8,12% (resolves V2 except FP/FS). Art. 31 refers to Ordynacja
  art. 12. Art. 47 ust. 1 pkt 4: „do 20 dnia następnego miesiąca – dla pozostałych płatników
  składek”; the DRA exemptions of ust. 2d–2fb do not cover a JDG. Art. 8 ust. 6a as quoted in
  fact 9.
- **Ustawa wypadkowa (Dz.U. 2025 poz. 1644):** art. 2 pkt 8: „rok składkowy” = period „od dnia 1
  kwietnia danego roku do dnia 31 marca następnego roku”; art. 28 ust. 1 as in fact 11. The
  regulation on differentiating the rate (t.j. Dz.U. 2025 poz. 1874, annex 1) tops out at 3,33% for
  the groups → 50% = 1,665 → 1,67%. ELI lists no amendment of that regulation published in 2026
  (last: Dz.U. 2025 poz. 1292). So 1,67% is certain for January–March 2027; from April 2027 only if
  no amendment appears before then (OPEN; amendments historically come in March).
- **Ordynacja (Dz.U. 2026 poz. 622) art. 12 § 5:** wording as in fact 19. 2027 calendar: the 20th
  falls on Sat 20.02, Sat 20.03, Sun 20.06, Sat 20.11; no public holiday falls on a 20th in 2027
  (Easter 28.03, Corpus Christi 27.05). Shifts to 22.02, 22.03, 21.06, 22.11 confirmed.
- **[S3] wakacje składkowe (26.06.2026):** one month per year; emerytalne, rentowe, wypadkowe,
  dobrowolne chorobowe and FP/FS „jeśli je opłacasz”; not health; application „w miesiącu
  wcześniejszym niż ten, za który chcesz uzyskać zwolnienie”; ≤ 10 insured „wliczając siebie” in the
  month before the application.
- **[M2]** is a 29.12.2023 page on registering for 2024; it does not state the 120 000 zł condition
  or the base bounds. The post now cites sus art. 18c for those.
- **Arithmetic:** facts 14–17 and the 2026 table recomputed with Python `decimal`, half-up per
  component: all match. The FP/FS split rates were not read in any source in this run (still NOT IN
  KB).

## Live check 2026-12-29: ZUS news on sickness benefits from 2027 (no impact on amounts)

- **ZUS Aktualności, 28.12.2026, „Od stycznia 2027 roku ważne zmiany w zasiłkach”**
  (https://www.zus.pl/-/od-stycznia-2027-roku-wa%C5%BCne-zmiany-w-zasi%C5%82kach). Tier 3. Not the
  2027 contribution table; facts 14–17 stay DERIVED.
- **Fact (ZUS):** from 1.01.2027 a person insured under at least two social-insurance titles may,
  during sick leave for their own illness, keep working under another title without losing zasiłek
  chorobowy, if the doctor, at the patient's request, does not issue the leave for that title.
  Verbatim: „Zasada ta obejmie również osoby łączące etat z własną działalnością gospodarczą. Nie
  będzie ona jednak dotyczyć prac, które nie stanowią tytułu do ubezpieczeń społecznych (np. umowy o
  dzieło)”. ZUS example: a teacher who gives tutoring in his own JDG does „ten sam rodzaj pracy” and
  cannot do both. Not for zasiłek opiekuńczy (care for a family member) or świadczenie
  rehabilitacyjne. Confidence: HIGH (as ZUS guidance). Ania-relevant: only for etat + JDG.
- **Fact (ZUS):** still „jeden okres zasiłkowy niezależnie od liczby tytułów ubezpieczenia
  chorobowego”; „Podstawa wymiaru zasiłku nadal będzie ustalana osobno dla każdego tytułu
  ubezpieczenia”; for an accident at work / on the way to or from work, 100% of the base from each
  title. If working under a title with no leave, the insured informs the płatnik składek paying the
  benefit; „Nie musi tego robić, jeśli zasiłek wypłaca ZUS” (ZUS pays the benefit of a JDG).
- **Fact (ZUS):** from 1.01.2027 funeral homes may file zasiłek pogrzebowy applications (Z-12) to
  ZUS electronically via eZUS (form ZWP).
- **Legal basis (Tier 1, identified by us; the article cites no act):** Ustawa z dnia 18 grudnia
  2025 r. o zmianie ustawy o systemie ubezpieczeń społecznych oraz niektórych innych ustaw, Dz.U.
  2026 poz. 26 (https://api.sejm.gov.pl/eli/acts/DU/2026/26/text.pdf). Art. 13 pkt 1 adds art. 9
  ust. 4 ustawy zasiłkowej: „Niezależnie od liczby tytułów ubezpieczenia chorobowego ustala się
  jeden okres zasiłkowy. Dotyczy to również przypadku, o którym mowa w art. 17 ust. 1d.” Art. 13 pkt
  2 lit. b adds art. 17 ust. 1d: „Jeżeli jednak praca zarobkowa w ramach określonego tytułu może być
  wykonywana z uwagi na rodzaj tej pracy, na żądanie ubezpieczonego można nie wystawić zwolnienia od
  pracy z tego tytułu.” Art. 43 pkt 3: these parts (art. 13 pkt 1, pkt 2 lit. b „w zakresie ust. 1d
  i 1e”) „wchodzą w życie z dniem 1 stycznia 2027 r.”; the rest of art. 17 ust. 1–1c (loss of the
  benefit for „pracę zarobkową” or „aktywność niezgodną z celem tego zwolnienia”) entered into force
  3 months after publication on 12.01.2026 (ELI lists 2026-04-13 for the amendment of the ustawa
  zasiłkowa). The funeral e-filing provision was NOT found in poz. 26; its act is not identified.
- **Impact on this brief:** none. No fact here (rates, bases, amounts, voluntary chorobowe) changes.
  The KB has no brief on zasiłek chorobowy for a JDG; any post on L4 rules must cite the ZUS item
  and Dz.U. 2026 poz. 26 directly.

## Live check 2026-12-30: ZUS news on medical certification and office closure (no impact)

- **ZUS Aktualności, 30.12.2026, „31 grudnia placówki ZUS będą nieczynne”**
  (https://www.zus.pl/-/31-grudnia-plac%C3%B3wki-zus-b%C4%99d%C4%85-nieczynne). Tier 3. Office
  closure only: „W czwartek 31 grudnia placówki Zakładu Ubezpieczeń Społecznych będą zamknięte”, no
  infolinia or e-wizyty that day; eZUS and the mobile apps stay available. No legal content. Not the
  2027 contribution table.
- **ZUS Aktualności, 29.12.2026, „Nowe zasady wydawania orzeczeń od stycznia 2027 roku”**
  (https://www.zus.pl/-/nowe-zasady-wydawania-orzecze%C5%84-od-stycznia-2027-roku). Tier 3. Not the
  2027 contribution table; facts 14–17 stay DERIVED.
- **Fact (ZUS):** from 1.01.2027 orzeczenia lekarskie ZUS „w sprawach świadczeń z ubezpieczeń
  społecznych powinny zostać wydane w ciągu 30 dni od rozpoczęcia postępowania”, excluding the time
  to complete medical records and for the examination; if late, the person may file a ponaglenie.
  Komisje lekarskie ZUS are abolished („Od 1 stycznia nie będą już działały komisje lekarskie ZUS”);
  instead a sprzeciw (14 days from delivery) or a zarzut wadliwości by the główny lekarz orzecznik
  (14 days from issue) sends the case to another lekarz orzecznik (three jointly in „szczególnie
  skomplikowanych przypadkach”); no further sprzeciw after re-examination. Orzeczenia are electronic
  documents with a system identifier, delivered to the e-delivery address or eZUS profile, a
  printout on request or when e-delivery is impossible. The article names świadczenie
  rehabilitacyjne as an affected benefit. Confidence: HIGH (as ZUS guidance).
- **Legal basis (Tier 1, identified by us; the article names only „ustawa o systemie ubezpieczeń
  społecznych”):** the same act as the 2026-12-29 check, Dz.U. 2026 poz. 26
  (https://api.sejm.gov.pl/eli/acts/DU/2026/26/text.pdf), art. 1 pkt 9 (new rozdział 9a of the
  ustawa systemowa): art. 85e ust. 4 „W sprawach świadczeń z ubezpieczeń społecznych oraz innych
  świadczeń należących do właściwości Zakładu orzeczenie wydaje się w terminie 30 dni od dnia
  wszczęcia postępowania o wydanie orzeczenia”; art. 85e ust. 7 (ponaglenie, rozpatrywane w 7 dni,
  ust. 9); art. 85f ust. 1, 4, 5, 8, 9 (sprzeciw, zarzut wadliwości, re-examination). Art. 43 pkt 3:
  „art. 1 pkt … 9 w zakresie art. 85a ust. 1 i art. 85c–85j” „wchodzą w życie z dniem 1 stycznia
  2027 r.” Read live 2026-12-30 (ELI status „obowiązujący”).
- **Detail not in the ZUS article (Tier 1):** art. 85f ust. 1 and 4 exclude from sprzeciw and zarzut
  wadliwości „orzeczeń wydawanych w postępowaniach, o których mowa w art. 59 ustawy z dnia 25
  czerwca 1999 r. o świadczeniach pieniężnych z ubezpieczenia społecznego w razie choroby i
  macierzyństwa” (ZUS control of sick-leave certificates). Confidence: HIGH (statute text);
  practical effect for an insured person under control not described by ZUS.
- **Impact on this brief:** none (no rate, base, amount or voluntary chorobowe fact changes). No
  post or brief covers orzecznictwo lekarskie ZUS, komisje lekarskie, świadczenie rehabilitacyjne or
  the control of sick-leave certificates.
