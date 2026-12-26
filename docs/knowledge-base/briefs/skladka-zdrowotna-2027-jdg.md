# Research Brief: Składka zdrowotna JDG od lutego 2027 (skala, liniowy, ryczałt)

**Requested by:** Orchestrator (content planning) **Date:** 2026-12-26 **Freshness:** written from
the repo KB only. Official hosts were blocked from this environment on 2026-12-26 (one test fetch:
`api.sejm.gov.pl/eli/acts/DU/2025/1461/text.pdf` → proxy 403). **No fact below was fetched live in
this run.** Each fact gives the KB brief it comes from and that brief's own live-fetch date. **For
content:** blog post (PL) „Składka zdrowotna JDG od lutego 2027: ile zapłacisz na skali, liniówce i
ryczałcie”. **Persona:** Ania, JDG, no employees.

**Scope note:** outside the KSeF/MF corpus. Tier 1 = ustawa o świadczeniach opieki zdrowotnej
finansowanych ze środków publicznych („UZ”, t.j. Dz.U. 2025 poz. 1461), sus (t.j. Dz.U. 2026 poz.
1474), Ordynacja podatkowa (t.j. Dz.U. 2026 poz. 622), Dz.U. 2026 poz. 1213; Tier 2 = ZUS; Tier 3 =
biznes.gov.pl. Source IDs [S*] / [M*] follow `skladki-zus-2027.md`; [K] = `kalendarz-jdg-2027.md`;
[W] = `wakacje-skladkowe.md`; [MZ] = `maly-zus-plus-2027.md`; [ZUS27] = `skladki-zus-2027.md`.

**Labels:** **OFFICIAL** = stated in an official source recorded in the KB; **DERIVED** = our
arithmetic on official inputs (not a ZUS figure); **NOT IN KB** = commonly stated statutory rule not
quoted in any KB brief: verify locally before publishing.

**Target query:** „składka zdrowotna 2027” (also „składka zdrowotna od lutego 2027”, „składka
zdrowotna ryczałt 2027”, „składka zdrowotna liniowy 2027”, „minimalna składka zdrowotna 2027”)

**Reader's question (Ania):** „Ile wyniesie moja składka zdrowotna od lutego 2027 r. na skali,
podatku liniowym albo ryczałcie i od którego miesiąca płacę nową kwotę?”

**Answer in two sentences:** On skala and liniowy the minimum health contribution is 432,54 zł up to
and including January 2027 (ZUS, OFFICIAL, fact 1), and from February 2027 it should be 9% × 4 950
zł = 445,50 zł (DERIVED from the 2027 minimum wage, Dz.U. 2026 poz. 1213 § 1; ZUS has not published
it; the 9% rate and the minimum-wage rule are NOT IN KB, facts 3–5); the first payment at the new
minimum (for February 2027) is due Monday 22 March 2027, because 20 March 2027 is a Saturday (sus
art. 47 ust. 1 pkt 4, art. 31; Ordynacja art. 12 § 5; facts 11–12). On ryczałt the 2026 amounts are
498,35 / 830,58 / 1 495,04 zł by revenue band (ZUS, OFFICIAL, fact 6); the 2027 amounts depend on a
GUS figure for Q4 2026 that is not yet published, so they must not be estimated (fact 8).

**What changes the answer:**

- **Form of taxation:** skala / liniowy (income-based, minimum 432,54 → 445,50 zł DERIVED) vs
  ryczałt (three bands by annual revenue) vs karta podatkowa (432,54 zł in 2026) (facts 1, 6, 9).
- **Ryczałt revenue band:** the thresholds (60 000 / 300 000 zł) and percentages (60% / 100% / 180%)
  are NOT IN KB (fact 7).
- **Income above the minimum (skala / liniowy):** contribution is income-based; the rate (9% skala,
  4,9% liniowy) is NOT IN KB (fact 3).
- **ZUS publication** of the 2027 amounts on [S6]: replaces the DERIVED 445,50 zł and fills in the
  ryczałt bands (fact 8).
- **Change of the form of taxation for 2027** (by 20 February / Monday 22 February 2027 for first
  revenue in January): changes which rule applies (fact 16).
- **Reliefs (preferential ZUS, Mały ZUS Plus, ulga na start, wakacje składkowe):** do not change the
  health contribution (fact 14).
- **Annual reconciliation** in the DRA for April, by 20 May 2027 (fact 13).

## Key Facts

Legend: **Label** · **Source** · **Tier** · **Confidence** · **Live** (fetched live, per the KB
brief that recorded it) · **Ania-relevant**.

### A. Skala and liniowy: minimum amount

1. **Minimum 432,54 zł for the months February 2026 – January 2027 (skala, liniowy).** ZUS table
   [S6], pkt 5: health contribution not lower than 432,54 zł; live check: „za miesiące od lutego
   2026 r. do stycznia 2027 r.” · OFFICIAL · [S6] via [W] fact 62, [ZUS27] fact 21–22 and its „Live
   verification 2026-12-25” · Tier 2 · HIGH · Live: yes, 2026-12-25 · Ania: yes
2. **January 2027 is still at the 432,54 zł minimum.** Follows from the ZUS period „od lutego 2026
   r. do stycznia 2027 r.” · OFFICIAL (period) · [S6] via [ZUS27] fact 22 · Tier 2 · HIGH · Live:
   yes, 2026-12-25 · Ania: yes
3. **Rate: 9% (skala); 4,9% (liniowy).** VERIFIED live 2026-12-26: UZ art. 79 ust. 1 („Składka na
   ubezpieczenie zdrowotne wynosi 9 % podstawy wymiaru składki, z zastrzeżeniem art. 79a […]”);
   liniowy in **art. 79a ust. 1** (not art. 79/81): „4,9 % podstawy wymiaru składki, jednak nie
   mniej niż kwota odpowiadająca 9 %: 1) minimalnego wynagrodzenia obowiązującego w pierwszym dniu
   roku składkowego […]”; art. 79a ust. 2 extends this to IP Box (art. 30ca). Earlier note:
   Consistency check only: 9% × 4 806 zł = 432,54 zł exactly (Python `decimal`), matching the ZUS
   minimum. · **NOT IN KB** · verify in UZ art. 79 (and art. 81 for the base) · Tier 1 · — · Live:
   no · Ania: yes
4. **Minimum-base rule (minimum wage in force on the first day of the contribution year, i.e. 1
   February; the year runs February – January) and the term „rok składkowy”.** VERIFIED live
   2026-12-26: UZ art. 81 ust. 2 zdanie drugie („obowiązuje od 1 lutego danego roku do 31 stycznia
   roku następnego, zwanego dalej „rokiem składkowym””), ust. 2d (monthly base not lower than
   „minimalnego wynagrodzenia obowiązującego w pierwszym dniu roku składkowego”), ust. 2b (annual).
   ZUS [S6] uses the same wording („100% minimalnego wynagrodzenia obowiązującego w pierwszym dniu
   roku składkowego – 4 806 zł”). Earlier note: not quoted in any KB brief. The KB quotes UZ art. 81
   only for ust. 2 / 2e (annual base, by reference to PIT art. 27, 30c, 30ca and to ryczałt), ust.
   2k, 2ka, 2l (reconciliation) and ust. 2m–2zf (changed by Dz.U. 2026 poz. 1713) ([K] fact 18). ·
   **NOT IN KB** · verify UZ art. 81 (ust. 2, 2a–2b or wherever the minimum is set) · Tier 1 · — ·
   Live: no · Ania: yes
5. **From February 2027 (skala, liniowy): 9% × 4 950 zł = 445,50 zł.** Input OFFICIAL: Dz.U. 2026
   poz. 1213 § 1 „Od dnia 1 stycznia 2027 r. ustala się minimalne wynagrodzenie za pracę w wysokości
   4950 zł.” (live 2026-12-25). Rate (fact 3) and rule (fact 4) NOT IN KB. ZUS had not published a
   2027 health amount as of its last KB check (ZUS table still „2026”, ZUS Aktualności to 22.12.2026
   with no 2027 amounts, [ZUS27] live verification 2026-12-25). Increase vs 2026: 12,96 zł/month. ·
   **DERIVED** · [S19] via [ZUS27] fact 2; [S6] · Tier 1 (input) · HIGH (input), conditional on
   facts 3–4 · Live: input yes, 2026-12-25 · Ania: yes

### B. Ryczałt

6. **2026 amounts: 498,35 / 830,58 / 1 495,04 zł by revenue band.** ZUS [S6] pkt 5. The KB does not
   state the months these 2026 amounts cover beyond „2026” ([ZUS27] fact 21). · OFFICIAL · [S6] via
   [W] fact 62 · Tier 2 · HIGH (amounts) · Live: yes, 2026-11-20 ([W]); ZUS table re-read 2026-12-25
   · Ania: yes
7. **Band thresholds (up to 60 000 zł; 60 000–300 000 zł; above 300 000 zł of annual revenue) and
   bases (60% / 100% / 180% of the average monthly wage in the business sector in Q4 of the previous
   year incl. profit payouts, announced by the Prezes GUS).** No KB brief quotes UZ art. 81 ust. 2e
   wording, the thresholds or the percentages; the KB records only that ust. 2e sets the ryczałt
   annual base ([K] fact 18). VERIFIED live 2026-12-26 in UZ art. 81 ust. 2e (annual, by
   calendar-year revenue) and ust. 2f (monthly, by revenue „osiągnięte od początku roku
   kalendarzowego”): 60% / 100% / 180%, thresholds 60 000 zł and 300 000 zł, „włącznie z wypłatami z
   zysku, ogłaszanego przez Prezesa Głównego Urzędu Statystycznego w […] „Monitor Polski””; ZUS
   [S6]: Q4 2025 figure 9 228,64 zł (M.P. 2026 poz. 117). Consistency check only (DERIVED, do not
   publish): the 2026 amounts divided by 9% and by 0,6 / 1,0 / 1,8 all give ≈ 9 228,64–9 228,70 zł,
   i.e. one common average-wage figure; that GUS figure itself is NOT IN KB. · **NOT IN KB** ·
   verify UZ art. 81 ust. 2e (and the related rate/base provisions) · Tier 1 · — · Live: no · Ania:
   yes
8. **2027 ryczałt amounts: not published, do not estimate.** They depend on the GUS Q4 2026 figure
   (published in January 2027 per the commonly stated rule, NOT IN KB). The KB holds no 2027 input
   for them ([ZUS27] fact 21: „2027 health amounts: do not estimate”). Which months the 2027 ryczałt
   amounts cover (January–December or February–January): NOT IN KB. · OFFICIAL (absence of
   publication, as of 2026-12-25) · [ZUS27] fact 21, live verification · Tier 2 · HIGH · Live: yes,
   2026-12-25 · Ania: yes

### C. Karta podatkowa, IP Box

9. **Karta podatkowa: 432,54 zł (2026).** · OFFICIAL · [S6] pkt 5 via [W] fact 62 · Tier 2 · HIGH ·
   Live: yes, 2026-11-20 · Ania: low (karta closed to new entrants: NOT IN KB, do not state). 2027
   karta amount: not in KB; if it follows the skala/liniowy minimum it would be 445,50 zł, but that
   link is NOT IN KB.
10. **IP Box:** the KB records only that UZ art. 81 ust. 2 sets the annual base for taxpayers under
    PIT art. 27, 30c and 30ca (skala, liniowy, IP Box) ([K] fact 18). No rate, minimum or other rule
    for IP Box in the KB. · OFFICIAL (scope only) · UZ via [K] fact 18 · Tier 1 · HIGH · Live: yes,
    2026-12-19 · Ania: low

### D. Payment deadlines

11. **Paid with the DRA by the 20th of the following month.** Sus art. 47 ust. 1 pkt 4: „do 20 dnia
    następnego miesiąca – dla pozostałych płatników składek”; the same sentence covers sending the
    DRA and paying ([K] fact 17). Weekend shift: sus art. 31 („Do należności z tytułu składek
    stosuje się odpowiednio: art. 7a, art. 12, […] ustawy […] – Ordynacja podatkowa”) with Ordynacja
    art. 12 § 5 („Jeżeli ostatni dzień terminu przypada na sobotę lub dzień ustawowo wolny od pracy,
    za ostatni dzień terminu uważa się następny dzień po dniu lub dniach wolnych od pracy […]”;
    since 1.10.2026 „terminu do wykonania czynności”, Dz.U. 2026 poz. 846) ([K] facts 1–2). That the
    health contribution is collected by ZUS with the DRA together with social contributions:
    recorded in [W] fact 37 (health contribution shown in the ZUS RCA) and [K] fact 18; the UZ
    provision on collection by ZUS is NOT IN KB. · OFFICIAL · [S1], OP via [K] facts 1–2, 17 · Tier
    1 · HIGH · Live: yes, 2026-12-19 · Ania: yes
12. **2027 dates (weekdays computed with `date` on 2026-12-26):**
    - January 2027 contribution (432,54 zł minimum): 20.02.2027 = Saturday → **Monday 22.02.2027**.
      OFFICIAL in KB ([ZUS27] answer, [K] fact 17 and calendar table).
    - February 2027 contribution (first at the new minimum, 445,50 zł DERIVED): 20.03.2027 =
      Saturday → **Monday 22.03.2027**. Shift confirmed in [ZUS27] live verification („Sat 20.03 …
      Shifts to 22.02, 22.03, 21.06, 22.11 confirmed”); no public holiday falls on a 20th in 2027
      ([K] fact 5). · OFFICIAL (mechanism) + DERIVED (date) · Tier 1 · HIGH · Ania: yes
13. **Annual reconciliation (skala, liniowy, ryczałt) in the DRA for April, by Thursday 20 May 2027
    (no shift).** UZ art. 81 ust. 2k: the difference „wykazywana jest w dokumencie rozliczeniowym
    składanym za miesiąc, w którym upływa termin złożenia zeznania, o którym mowa w art. 45 ust. 1”
    PIT; ust. 2ka: the annual reconciliation goes in that document; ust. 2l: the surcharge is paid
    „w terminie płatności składek za miesiąc, o którym mowa w ust. 2k”. Which contribution period
    (February 2026 – January 2027?) the May 2027 reconciliation covers, and how an overpayment is
    returned (ust. 2m onward): NOT IN KB beyond the 1713 note in fact 15. · OFFICIAL · UZ via [K]
    fact 18 · Tier 1 · HIGH · Live: yes, 2026-12-19 · Ania: yes

### E. Reliefs and legislative status

14. **Not reduced by preferential ZUS, Mały ZUS Plus, ulga na start or wakacje składkowe.**
    - Wakacje: „Wakacje składkowe nie obejmują Twoich składek na ubezpieczenie zdrowotne […]” (ZUS,
      [W] fact 22; [S3] re-read live 2026-12-25: „not health”).
    - Mały ZUS Plus: only social contributions are reduced ([MZ] fact 8; [M2], [M8]; MEDIUM, search
      summary).
    - Ulga na start: ZUS „Ulga na start zwalnia Cię tylko ze składek na ubezpieczenia społeczne
      (emerytalne, rentowe, wypadkowe i chorobowe)” ([ZUS27] fact 9).
    - Preferential contributions (art. 18a sus): the base covers social contributions only; the KB
      states health is not reduced ([ZUS27] fact 21), no direct quote. · OFFICIAL · Tier 2/3 · HIGH
      (wakacje, ulga na start), MEDIUM (Mały ZUS Plus, preferencyjne) · Ania: yes
15. **Amendments to UZ after the t.j. Dz.U. 2025 poz. 1461 (per [K] fact 18, live 2026-12-19):**
    Dz.U. 2025 poz. 1537, 1739; 2026 poz. 203, 791, 972, 986, 1007, 1556, 1713. The KB records only
    that **none touches art. 81 ust. 2k–2l**, and that **poz. 1713** (published 16.12.2026) changes
    art. 81 ust. 2m–2zf (refund mechanics) with effect 9 months after publication (its art. 11 pkt
    2; about mid-September 2027). **VERIFIED live 2026-12-26 via ELI (DU/2004/2135 „Akty
    zmieniające”):** the full list after t.j. 1461 is 2025 poz. 1537, 1739; 2026 poz. 26, 203, 791,
    972, 986, 1007, 1540, 1542, 1556, 1618, 1703, 1713, 1733. None changes art. 79, 79a or art. 81
    ust. 2–2l (1542: art. 81 ust. 2zd pkt 2; 1556: art. 81 ust. 8; 1713: ust. 2m–2zf). Signed but
    not yet in ELI: Sejm druk 3157 (medical staff pay, signed 2026-12-11), no health-contribution
    changes. The government bill lowering the contribution (Sejm druk 838) was vetoed by the
    President on 2025-05-07 and not re-passed. · OFFICIAL (narrow), OPEN (broad) · Tier 1 · HIGH
    (narrow) · Live: yes, 2026-12-19 · Ania: yes
16. **Change of the form of taxation for 2027 (pointer).** PIT art. 9a ust. 2–2b; ryczałt act art. 9
    ust. 1–1b (ust. 2b / 1b cover resignation in later years; verified live 2026-12-26; t.j. 592 and
    843 are still the latest consolidated texts per ELI): statement by the 20th of the month after
    the month of the first 2027 revenue (by year-end if first revenue in December); first revenue in
    January → 20.02.2027 (Sat) → Monday 22.02.2027 if Ordynacja art. 12 § 5 applies to the statement
    (MEDIUM). The KB has no brief on how the health contribution changes when the form changes
    mid-reconciliation (NOT IN KB). · OFFICIAL (deadline) · [K] fact 10 · Tier 1 · HIGH (wording),
    MEDIUM (shift) · Live: yes, 2026-12-19 · Ania: yes (pointer only)
17. **Deductibility (skala: none; liniowy: deduction up to an annual limit; ryczałt: 50% from
    revenue).** No KB brief records any of these rules or the liniowy limit amount. · **NOT IN KB**
    · omit or verify in PIT act (t.j. Dz.U. 2026 poz. 592) and ryczałt act (t.j. Dz.U. 2025
    poz. 843) · Ania: yes. Related: IKZE effect on the ryczałt health contribution is NOT CONFIRMED
    (`ike-ikze.md` fact 40): do not state.

## Source table

| ID    | Source                                                                                                            | URL (already in repo)                                                                                         | Last live fetch (per KB)         |
| ----- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| UZ    | Ustawa o świadczeniach opieki zdrowotnej finansowanych ze środków publicznych, t.j. Dz.U. 2025 poz. 1461, art. 81 | https://api.sejm.gov.pl/eli/acts/DU/2025/1461/text.pdf                                                        | 2026-12-19 ([K])                 |
| UZ-A  | Nowelizacja UZ, Dz.U. 2026 poz. 1713 (art. 81 ust. 2m–2zf)                                                        | https://api.sejm.gov.pl/eli/acts/DU/2026/1713/text.pdf                                                        | 2026-12-19 ([K])                 |
| [S6]  | ZUS, „Wysokość składek za osoby prowadzące działalność gospodarczą” (02.02.2026)                                  | https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne  | 2026-12-25 ([ZUS27]; still 2026) |
| [S19] | Rozporządzenie RM z 14 września 2026 r. (płaca minimalna 2027), Dz.U. 2026 poz. 1213                              | https://api.sejm.gov.pl/eli/acts/DU/2026/1213/text.pdf                                                        | 2026-12-25 ([ZUS27])             |
| [S1]  | Ustawa o systemie ubezpieczeń społecznych, t.j. Dz.U. 2026 poz. 1474, art. 31, 47                                 | https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf                                                        | 2026-12-25 ([ZUS27])             |
| OP    | Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5; Dz.U. 2026 poz. 846                                   | https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf ; https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf | 2026-12-25 ([ZUS27])             |
| [S3]  | ZUS, „Zwolnienie z opłacenia składek ZUS – wakacje składkowe” (26.06.2026)                                        | https://www.zus.pl/-/zwolnienie-z-op%C5%82acania-sk%C5%82adek-zus-wakacje-sk%C5%82adkowe                      | 2026-12-25 ([ZUS27])             |
| [M8]  | biznes.gov.pl, „Mniejsze składki ZUS – ulga Mały ZUS Plus”                                                        | https://www.biznes.gov.pl/pl/portal/00284                                                                     | 2026-12-18 ([MZ])                |
| PIT   | Ustawa o PIT, t.j. Dz.U. 2026 poz. 592, art. 9a                                                                   | https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf                                                         | 2026-12-19 ([K])                 |
| RYCZ  | Ustawa o zryczałtowanym podatku dochodowym, t.j. Dz.U. 2025 poz. 843, art. 9                                      | https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf                                                         | 2026-12-19 ([K])                 |
| News  | ZUS, Aktualności (watch for the 2027 health amounts)                                                              | https://www.zus.pl/o-zus/aktualnosci                                                                          | 2026-12-25 ([ZUS27])             |
| GUS   | GUS homepage (watch for the Q4 2026 business-sector average wage announcement)                                    | https://stat.gov.pl                                                                                           | not fetched for this topic       |

No URL in the repo for: UZ amendments 2025 poz. 1537, 1739; 2026 poz. 203, 791, 972, 986, 1007,
1556; the GUS obwieszczenie on Q4 average wage; M.P. publication of that obwieszczenie.

## To verify locally (before publishing)

| #   | Claim                                                                                                                                                    | Where                                                                                                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| V1  | Rate 9% (skala) and 4,9% (liniowy); IP Box rate (fact 3, 10)                                                                                             | UZ art. 79: https://api.sejm.gov.pl/eli/acts/DU/2025/1461/text.pdf                                                                                  |
| V2  | Minimum base = minimum wage in force on 1 January; applies to months February – January (fact 4)                                                         | UZ art. 81 (ust. 2 onward), same URL                                                                                                                |
| V3  | Ryczałt bands 60 000 / 300 000 zł, bases 60% / 100% / 180% of Q4 business-sector wage incl. profit payouts, GUS announcement; months covered (facts 7–8) | UZ art. 81 ust. 2e onward, same URL                                                                                                                 |
| V4  | Whether any amendment after t.j. 1461 changes art. 79 / 81 ust. 2–2e for 2027 (fact 15)                                                                  | https://api.sejm.gov.pl/eli/acts/DU/2026/1713/text.pdf ; others: no URL in repo, find via ELI/ISAP                                                  |
| V5  | ZUS 2027 health amounts published? compare with 445,50 zł (fact 5)                                                                                       | https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne ; https://www.zus.pl/o-zus/aktualnosci |
| V6  | GUS Q4 2026 average wage (January 2027) and the resulting ryczałt bands (fact 8)                                                                         | https://stat.gov.pl (exact page not in repo)                                                                                                        |
| V7  | Deductibility: skala none; liniowy limit 2027 amount; ryczałt 50% (fact 17)                                                                              | PIT https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf ; ryczałt https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf                           |
| V8  | Karta podatkowa 2027 amount and link to the skala/liniowy minimum (fact 9)                                                                               | UZ art. 81; [S6]                                                                                                                                    |
| V9  | Which period the May 2027 reconciliation covers (fact 13)                                                                                                | UZ art. 81 ust. 2k–2l, same URL                                                                                                                     |
| V10 | Health contribution under preferential ZUS (art. 18a): direct official statement (fact 14)                                                               | [S6]; UZ                                                                                                                                            |

## Unsettled Questions (do not answer definitively)

- 2027 ryczałt amounts and their period (facts 7–8).
- Whether 445,50 zł becomes the ZUS figure (fact 5): present as „nasze wyliczenie”.
- Effect of changing the form of taxation on the health contribution and the reconciliation (fact
  16).
- Liniowy deduction limit for 2027 (fact 17).
- IKZE and the ryczałt health contribution (`ike-ikze.md` fact 40).

## Suggested Sources Section

- Ustawa o świadczeniach opieki zdrowotnej finansowanych ze środków publicznych, t.j. Dz.U. 2025
  poz. 1461, art. 79, 81 (after V1–V4): https://api.sejm.gov.pl/eli/acts/DU/2025/1461/text.pdf
- Rozporządzenie Rady Ministrów z 14 września 2026 r. w sprawie wysokości minimalnego wynagrodzenia
  za pracę oraz wysokości minimalnej stawki godzinowej w 2027 r., Dz.U. 2026 poz. 1213:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1213/text.pdf
- ZUS, „Wysokość składek za osoby prowadzące działalność gospodarczą”:
  https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne
- Ustawa o systemie ubezpieczeń społecznych, t.j. Dz.U. 2026 poz. 1474, art. 31, 47:
  https://api.sejm.gov.pl/eli/acts/DU/2026/1474/text.pdf
- Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5:
  https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf
- ZUS, wakacje składkowe:
  https://www.zus.pl/-/zwolnienie-z-op%C5%82acania-sk%C5%82adek-zus-wakacje-sk%C5%82adkowe

Internal links: `/blog/skladki-zus-2027`, `/blog/kalendarz-jdg-2027`, `/blog/maly-zus-plus-2027`,
`/blog/wakacje-skladkowe-zus`, `/blog/podatki-2027-jdg-weto`.

## Warning: Common Misconceptions

- **„Nowa składka zdrowotna od stycznia 2027”**: per ZUS the 432,54 zł minimum covers January 2027
  (facts 1–2); the new minimum starts with February 2027, paid by 22.03.2027 (fact 12).
- **„ZUS podał już składkę zdrowotną na 2027 r.”**: not as of 2026-12-25 (fact 5).
- **„Ryczałt 2027: kwoty już znane”**: they depend on the GUS Q4 2026 figure, not published yet
  (fact 8).
- **„Wakacje składkowe / Mały ZUS Plus / ulga na start obniżają zdrowotną”**: no (fact 14).
- **„Termin 20 marca 2027 r.”**: Saturday; the deadline is Monday 22 March 2027 (fact 12).
- Consistency with published posts: `skladki-zus-2027.mdx` line 91 says „Minimum od lutego 2027 r.
  ZUS poda w komunikacie, więc go nie szacujemy.” A post giving 445,50 zł must frame it as „nasze
  wyliczenie” (as `maly-zus-plus-2027.mdx` does for the bounds), or the other post becomes
  inconsistent in tone, not in substance.

## Live verification 2026-12-26 (local, all hosts reachable)

- UZ t.j. Dz.U. 2025 poz. 1461 (still the latest t.j. per ELI): art. 79, 79a, 81 ust. 2, 2b, 2d, 2e,
  2f, 2k–2l, 87 ust. 1 read in full; facts 3, 4, 7, 13 confirmed (see notes in the facts).
- Dz.U. 2026 poz. 1213 § 1: 4950 zł from 1 January 2027. 9% × 4 806 = 432,54; 9% × 4 950 = 445,50;
  difference 12,96 (Python `decimal`).
- ZUS [S6] (dated 2 lutego 2026): still the 2026 table; skala/liniowy minimum 432,54 zł „za miesiące
  od lutego 2026 r. do stycznia 2027 r.”; ryczałt 498,35 / 830,58 / 1 495,04 zł (bases 5 537,18 / 9
  228,64 / 16 611,55 zł). No 2027 health amounts on [S6] or in the ten latest ZUS Aktualności items.
  ZUS site search is JavaScript-only and could not be queried.
- GUS komunikaty list: latest wage obwieszczenie is for November 2026; no Q4 2026 figure.
- biznes.gov.pl 00284: „Mały ZUS dotyczy tylko składek na ubezpieczenia społeczne. Nie obejmuje
  składki zdrowotnej, którą trzeba płacić w pełnej wysokości.” ZUS [S3]: „Wakacje składkowe nie
  obejmują Twoich składek na ubezpieczenie zdrowotne […]”.
- Health contribution deadline: UZ art. 87 ust. 1 („w trybie i na zasadach oraz w terminie
  przewidzianych dla składek na ubezpieczenie społeczne”) → sus art. 47 ust. 1 pkt 4; sus art. 31 →
  OP art. 12 § 5. 20.02.2027 and 20.03.2027 are Saturdays → Monday 22.02 / 22.03; 20.05.2027 is a
  Thursday.

## Freshness Markers

- ZUS 2027 health amounts on [S6] / ZUS Aktualności: expected January/February 2027 (WATCHLIST).
- GUS Q4 2026 business-sector average wage: January 2027 → ryczałt 2027 bands.
- Dz.U. 2026 poz. 1713 refund mechanics (art. 81 ust. 2m–2zf): effective about mid-September 2027.
- Review the brief in January 2028 for the 2028 minimum.
