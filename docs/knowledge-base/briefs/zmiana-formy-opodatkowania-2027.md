# Research Brief: Zmiana formy opodatkowania na 2027 r. (termin i procedura)

**Requested by:** Orchestrator (content planning, topic `taxes`) **Date:** 2026-12-28 **For
content:** PL blog post, slug `zmiana-formy-opodatkowania-2027`. **Persona:** Ania, JDG.

**Freshness:** written from the repo KB only. One test fetch in this run
(`api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf`) was refused by the proxy (HTTP 403), so **no fact
below was fetched live in this run**. Each fact gives the KB brief it comes from and that brief's
own live-fetch date. Source IDs: [K] = `kalendarz-jdg-2027.md`, [HZ] =
`skladka-zdrowotna-2027-jdg.md`, [ZUS27] = `skladki-zus-2027.md`, [IKE] = `ike-ikze.md`, [WETO] =
`podatki-2027-jdg-weto.md`.

**Local verification (2026-12-28, all fetched live with curl + pdftotext):**

- PIT t.j. Dz.U. 2026 poz. 592, art. 9a ust. 2 verbatim: podatnicy „są obowiązani do złożenia
  właściwemu naczelnikowi urzędu skarbowego sporządzonego na piśmie oświadczenia o wyborze tego
  sposobu opodatkowania do 20. dnia miesiąca następującego po miesiącu, w którym został osiągnięty
  pierwszy przychód z tego tytułu w roku podatkowym, albo do końca roku podatkowego, jeżeli pierwszy
  taki przychód został osiągnięty w grudniu tego roku podatkowego”. Ust. 2a: rezygnacja z liniowego
  (or choosing ryczałt) „przed upływem terminu, o którym mowa w ust. 2”. Ust. 2b: the choice
  continues in later years unless the taxpayer resigns in the ust. 2 deadline. **Ust. 2c** (not 2a):
  „Oświadczenie oraz zawiadomienie, o których mowa w ust. 1–2b, podatnicy mogą złożyć na podstawie
  przepisów ustawy o CEIDG.” This settles the KB inconsistency below.
- Ryczałt t.j. Dz.U. 2025 poz. 843, art. 9 ust. 1: written statement to the naczelnik US „właściwemu
  według miejsca zamieszkania podatnika”, deadline as in PIT art. 9a ust. 2; the quote ends „jeżeli
  pierwszy taki przychód osiągnął w grudniu roku podatkowego”. Ust. 1a: rezygnacja before the ust. 1
  deadline; ust. 1b: continuation in later years; **ust. 1c**: statements under ust. 1–1b may be
  filed under the CEIDG act. Art. 6 ust. 1a = revenue from PIT art. 10 ust. 1 pkt 6 (najem,
  dzierżawa outside business), i.e. private rental: confirmed. Art. 6 ust. 4 pkt 1 lit. a, b: 2 000
  000 euro in the previous year: confirmed.
- PIT art. 6 ust. 8 verbatim confirmed („w zakresie osiągniętych w roku podatkowym przychodów…”). MF
  page (podatki.gov.pl, ryczałt, updated 9.12.2026) adds: joint filing lost „chyba że złożysz tzw.
  „zerowy” PIT-28”.
- No newer t.j. in ELI: PIT 2026/592, ryczałt 2025/843, Ordynacja 2026/622, CEIDG 2026/30. Amending
  acts after the t.j. (PIT: 846, 779, 1541, 1585, 1586 and others; ryczałt: 779, 1098, 1541, 1585)
  do not touch PIT art. 9a, art. 6 ust. 8 or ryczałt art. 6 ust. 4 / art. 9.
- Ordynacja art. 12 § 5 (t.j. 622) and Dz.U. 2026 poz. 846 art. 1 pkt 1 (in force 1.10.2026,
  art. 35) confirmed verbatim. No MF statement found on the shift for this statement; podatki.gov.pl
  and biznes.gov.pl give only the statutory rule („najczęściej będzie to 20. lutego”, biznes.gov.pl
  001420). Stays our reading.
- Filing channel (Tier 3): podatki.gov.pl liniowy/ryczałt pages (updated 9.12.2026): „właściwemu
  naczelnikowi urzędu skarbowego lub na podstawie przepisów ustawy o CEIDG”. biznes.gov.pl 001420
  (updated 6.11.2026): statement in the „wniosek o zmianę danych firmy”, choose one of three forms,
  the choice means resignation from the previous one, „data powstania zmiany” (pole 1) = 1 January
  for a business active in the previous year; CEIDG forwards only a correctly accepted application.
  biznes.gov.pl 00111 (updated 19.10.2026): online (profil zaufany / podpis kwalifikowany), in any
  urząd gminy, or by post with a notarised signature.
- Druk 3293: veto (print 3418) received 22.11.2026, referred to committee FPB 1.12.2026; no vote in
  sittings 70–72 (last 2026 sitting 17–18.12.2026); next sitting 13.01.2027.
- 2027 weekdays: 20.02 Sat, 20.03 Sat, 20.04 Tue, 20.06 Sun, 20.11 Sat, 31.12 Fri, 19.02 Fri, 22.02
  Mon: confirmed.

**Scope:** ONLY the deadline and procedure for switching between skala, liniowy and ryczałt
for 2027. Not which form pays off. Tier 1 = PIT act (t.j. Dz.U. 2026 poz. 592), ryczałt act (t.j.
Dz.U. 2025 poz. 843), Ordynacja podatkowa (t.j. Dz.U. 2026 poz. 622, amended by Dz.U. 2026 poz.
846).

**Target query:** „zmiana formy opodatkowania 2027”

**Reader's question (Ania):** „Chcę od 2027 r. przejść ze skali na liniowy albo ryczałt (albo wrócić
na skalę). Do kiedy i jak to zgłaszam?”

**Answer in two sentences:** The change is made by a written statement („oświadczenie”) filed by the
20th day of the month after the month in which the first 2027 revenue is earned, or by the end of
2027 if the first revenue comes in December (ryczałt act art. 9 ust. 1 and 1a; PIT act art. 9a ust.
2 and 2a; [K] fact 10, live 2026-12-19). If no statement is filed, the 2026 form continues in 2027
([K] fact 10), and for a January first revenue the deadline 20.02.2027 is a Saturday, which moves to
Monday 22.02.2027 only if Ordynacja art. 12 § 5 applies to this statement (MEDIUM, no official
confirmation in the KB).

**What changes the answer:**

- **Month of the first 2027 revenue.** Deadline = 20th of the following month (January revenue →
  20.02; March revenue → 20.04, etc.) (facts 1–3).
- **First revenue in December 2027.** Deadline = end of the tax year, 31.12.2027 (Friday) (fact 1;
  weekday computed).
- **No statement.** The 2026 form continues (fact 5).
- **Weekend shift.** 20.02.2027 is Saturday; Monday 22.02.2027 only if Ordynacja art. 12 § 5 covers
  this statement (fact 6, MEDIUM).
- **Ryczałt revenue limit.** 2 000 000 euro (ryczałt act art. 6 ust. 4 pkt 1 lit. a, b), unchanged
  for 2027; druk 3293 (cut to 250 000 euro) was vetoed (fact 8).
- **Ryczałt exclusions (art. 8).** NOT IN KB (see Unsettled).
- **New business started in 2027.** NOT IN KB beyond the general „pierwszy przychód” rule (see
  Unsettled).
- **Spouse joint filing.** Lost if either spouse uses liniowy or ryczałt (PIT art. 6 ust. 8; fact
  9).
- **Health contribution.** Different rules per form; pointer only to the health-contribution post
  (fact 11).

## Key Facts (ready to use)

### A. Deadline

1. **Choosing ryczałt: by the 20th of the month after the month of the first revenue, or by year end
   if the first revenue is in December.** Ryczałt act art. 9 ust. 1, verbatim (as quoted in the KB,
   ellipsis in the KB): „do 20. dnia miesiąca następującego po miesiącu, w którym osiągnął pierwszy
   przychód […] albo do końca roku podatkowego, jeżeli pierwszy taki przychód osiągnął w grudniu”. —
   https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf · Tier 1 (law) · Confidence: HIGH · Live:
   yes, 2026-12-19 per [K] fact 10; not fetched in this run · Ania: yes
2. **Leaving ryczałt: same deadline.** Ryczałt act art. 9 ust. 1a: resignation „przed upływem
   terminu, o którym mowa w ust. 1” (partial verbatim in the KB). [HZ] fact 16: art. 9 ust. 1–1b,
   with ust. 1b covering resignation in later years (paraphrase only, no verbatim of ust. 1b in the
   KB). — same URL · Tier 1 · HIGH · Live: yes, 2026-12-19 ([K]); ust. 1b re-checked 2026-12-26
   ([HZ] fact 16); not fetched in this run · Ania: yes
3. **Choosing liniowy: same deadline; leaving liniowy: same deadline.** PIT act art. 9a ust. 2
   (choosing liniowy, „same wording” as ryczałt art. 9 ust. 1 per [K]; **no separate verbatim of
   ust. 2 in the KB**) and ust. 2a (leaving liniowy „przed upływem terminu, o którym mowa w ust. 2”,
   partial verbatim). [HZ] fact 16: ust. 2b covers resignation in later years (paraphrase). The
   statement goes to the naczelnik urzędu skarbowego ([K] fact 10, paraphrase). —
   https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf · Tier 1 · HIGH (deadline), MEDIUM (exact
   wording of ust. 2, not quoted) · Live: yes, 2026-12-19 ([K]), 2026-12-26 ([HZ], t.j. 592 and 843
   still the latest consolidated texts per ELI); not fetched in this run · Ania: yes
4. **Form of the statement: written („pisemne”/„oświadczenie”).** [K] fact 10 headline: „written
   statement”; published post `kalendarz-jdg-2027.mdx` says „Zmianę zgłaszasz oświadczeniem”. The KB
   contains no verbatim of the word „pisemne” from either act. · Tier 1 via [K] · MEDIUM · Live:
   2026-12-19 ([K]) · Ania: yes
5. **No statement → the 2026 form continues in 2027.** [K] fact 10: „No change → the 2026 form
   continues”; post `kalendarz-jdg-2027.mdx`: „Jeśli nic nie zmieniasz, w 2027 r. zostajesz przy
   formie z 2026 r.” No verbatim of the statutory continuation clause in the KB. · Tier 1 via [K] ·
   HIGH (KB statement), no verbatim · Live: 2026-12-19 ([K]) · Ania: yes

### B. Weekend shift

6. **Ordynacja art. 12 § 5: Saturday / public holiday → next working day, unless the tax acts say
   otherwise.** Verbatim: „Jeżeli ostatni dzień terminu przypada na sobotę lub dzień ustawowo wolny
   od pracy, za ostatni dzień terminu uważa się następny dzień po dniu lub dniach wolnych od pracy,
   chyba że ustawy podatkowe stanowią inaczej.” Since 1.10.2026 (Dz.U. 2026 poz. 846 art. 1 pkt 1,
   in force per art. 35) the phrase reads „ostatni dzień terminu do wykonania czynności przypada”. —
   https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf ;
   https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf · Tier 1 · HIGH (text) · Live: yes,
   2026-12-19 ([K] fact 1); not fetched in this run · Ania: yes
7. **Applied to this statement: 20.02.2027 (Sat) → Mon 22.02.2027 is MEDIUM.** [K] fact 10: the
   „termin do wykonania czynności” wording „supports the shift, but no official source confirms it
   for this statement”. [K] Unsettled: „legally likely (tax-act deadline), not confirmed by any
   source in the KB”. The published post says „Naszym zdaniem przesuwa się na poniedziałek 22 lutego
   […] żadne źródło urzędowe tego nie potwierdza.” Other 2027 Saturday 20ths: 20.03 and 20.11
   ([ZUS27] fact 19; relevant if the first revenue is in February or October). · MEDIUM · Live: no
   official source exists in the KB · Ania: yes. **Safe advice per KB: file by Friday 19.02.2027.**
   (This is the KB's own conservative framing in the calendar post pattern, not an MF statement.)

### C. Conditions around the change

8. **Ryczałt revenue limit for 2027: 2 000 000 euro, unchanged.** Ryczałt act art. 6 ust. 4 pkt 1
   lit. a, b (no verbatim in the KB); no published act changes it; druk 3293 (cut to 250 000 euro)
   vetoed, announced 27.11.2026, no override vote as of 2026-12-17. —
   https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf ;
   https://api.sejm.gov.pl/sejm/term10/processes/3293 · Tier 1 · HIGH · Live: yes, 2026-12-17
   ([WETO] facts 7–8, 9–11); not fetched in this run · Ania: yes. **Recheck the override status
   before publishing.** What revenue counts toward the limit and which year it is measured on: NOT
   IN KB.
9. **Choosing liniowy or ryczałt ends joint filing with a spouse.** PIT art. 6 ust. 8 verbatim:
   joint taxation „nie ma zastosowania, w przypadku gdy chociażby jeden z małżonków […] stosuje
   przepisy: a) art. 30c lub b) ustawy o zryczałtowanym podatku dochodowym, z wyjątkiem art. 6 ust.
   1a tej ustawy” (art. 6 ust. 1a = private rental ryczałt, per post `ikze-na-ryczalcie.mdx`). —
   https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf · Tier 1 · HIGH · Live: yes, 2026-12-03
   ([IKE] fact 42); not fetched in this run · Ania: yes
10. **Ulgi / deductions (only what the KB backs).** (a) Kwota zmniejszająca 3 600 zł is part of the
    skala (PIT art. 27 ust. 1: „12 % minus kwota zmniejszająca podatek 3600 zł”) ([IKE] fact 35,
    [WETO] fact 1); liniowy is a flat „19 % podstawy obliczenia podatku” (art. 30c ust. 1, [IKE]
    fact 36). (b) IKZE stays deductible on ryczałt, from revenue (ryczałt act art. 11 ust. 1, [IKE]
    fact 37; 2027 change by Dz.U. 2026 poz. 1541 does not affect pkt 2b). Which other ulgi (e.g. for
    children) are lost on liniowy/ryczałt: **NOT IN KB**. · Tier 1 · HIGH (a, b) · Live: 2026-12-03
    / 2026-12-17 · Ania: yes (one sentence max; scope is procedure, not comparison)
11. **Health contribution: pointer only.** Rates differ by form: 9% (skala, UZ art. 79 ust. 1), 4,9%
    with a minimum (liniowy, UZ art. 79a ust. 1), revenue bands (ryczałt). [HZ] fact 16: „The KB has
    no brief on how the health contribution changes when the form changes mid-reconciliation (NOT IN
    KB).” Deductibility of the health contribution per form: NOT IN KB ([HZ] fact 17). Link to the
    post `/blog/skladka-zdrowotna-2027-jdg`. · Tier 1 ([HZ] facts 3, 16) · HIGH (rates, live
    2026-12-26), NOT IN KB (transition) · Ania: yes

## KB internal inconsistency (document, do not resolve)

- **„ust. 2a”** is cited in [K] fact 10 both as the CEIDG filing route („filed via CEIDG under ust.
  2a, verify”) and as the provision on leaving liniowy („przed upływem terminu, o którym mowa w ust.
  2”). [HZ] fact 16 cites art. 9a ust. 2–2b without mentioning CEIDG. Only one of these readings can
  match the text; the KB holds no verbatim that settles it.

## Unsettled / not verified (the post must NOT state these as fact)

1. **Filing channel.** Whether the statement can or must be filed through CEIDG, and the exact CEIDG
   form name / field („wniosek o zmianę wpisu”?, section on the form of taxation): NOT IN KB. [K]
   fact 10 says „filed via CEIDG under ust. 2a, verify” and V9 lists „filed via CEIDG” as a claim to
   verify; no KB fact confirms it. (The KB confirms a CEIDG route only for a different notice, UoR
   art. 2 ust. 2 on books of account, `ksiegi-rachunkowe-limit-2027.md` fact 7.)
2. **Paper / ePUAP / Twój e-Urząd filing directly to the tax office:** NOT IN KB.
3. **Exact statutory wording of PIT art. 9a ust. 2** (incl. „pisemne”, the addressee, and the
   „pierwszy przychód” definition): paraphrased in the KB, no verbatim.
4. **Weekend shift to 22.02.2027** (fact 7): MEDIUM, no official confirmation. Same for 22.03 and
   22.11 if the first revenue is in February or October.
5. **New business started in 2027 / mid-year start:** whether the choice can be made in the CEIDG
   registration application, and how „pierwszy przychód” works when the business opens mid-year: NOT
   IN KB.
6. **Taxpayer with no revenue in January** (e.g. first revenue in March): the general rule (fact 1)
   gives 20.04.2027; no KB source applies it to this scenario explicitly. MEDIUM (reading of the
   text).
7. **Ryczałt exclusions (ryczałt act art. 8)**, e.g. who cannot choose ryczałt: NOT IN KB; no brief
   quotes art. 8.
8. **Ryczałt limit mechanics** (which year's revenue, conversion of euro, what happens on exceeding
   it): NOT IN KB.
9. **Karta podatkowa cannot be newly chosen:** NOT IN KB. The KB only knows karta podatkowa exists
   (2026 health contribution 432,54 zł, [HZ] fact 9; Mały ZUS Plus exclusion,
   `maly-zus-plus-2027.md` fact 3). Do not state the closure rule or its date.
10. **Ulgi lost on liniowy / ryczałt** beyond the kwota zmniejszająca, joint filing and IKZE: NOT IN
    KB.
11. **Health-contribution effects of switching** (annual reconciliation across forms): NOT IN KB.
12. **Whether a statement filed in December 2026 for 2027 is valid** (i.e. before any 2027 revenue):
    NOT IN KB.
13. **Withdrawing or correcting a statement before the deadline:** NOT IN KB.
14. **Druk 3293 override** (ryczałt limit 250 000 euro): last checked 2026-12-17, no vote.
15. **Liniowy cross-reference in [HZ] fact 3:** labelled both „VERIFIED live 2026-12-26” and „NOT IN
    KB · Live: no” in the same entry; treat rates as HIGH only for the verbatim parts quoted.

## To verify locally (before publishing)

| #   | Claim                                                                  | Where                                                                                                         |
| --- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| V1  | Verbatim PIT art. 9a ust. 2, 2a, 2b; CEIDG route and which ustęp       | https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf                                                         |
| V2  | Verbatim ryczałt art. 9 ust. 1, 1a, 1b; CEIDG route; new business rule | https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf                                                         |
| V3  | Ryczałt art. 8 exclusions; art. 6 ust. 4 limit mechanics               | same as V2                                                                                                    |
| V4  | Override vote on druk 3293 / print 3418                                | https://api.sejm.gov.pl/sejm/term10/processes/3293                                                            |
| V5  | MF announcement on the 2027 deadline / Saturday shift                  | https://www.podatki.gov.pl/aktualnosci/ (WATCHLIST row „podatki.gov.pl”, which tracks forms-of-taxation news) |
| V6  | Any RCL draft touching PIT/ryczałt/CEIDG form-of-taxation rules        | https://legislacja.gov.pl (WATCHLIST)                                                                         |

## Suggested Sources Section

For the „Źródła” footer (all URLs already in the KB / published posts):

- Ustawa o PIT, t.j. Dz.U. 2026 poz. 592, art. 6 ust. 8, art. 9a ust. 2–2b, art. 27 ust. 1, art.
  30c: https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf
- Ustawa o zryczałtowanym podatku dochodowym, t.j. Dz.U. 2025 poz. 843, art. 6 ust. 4, art. 9 ust.
  1–1b: https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf
- Ordynacja podatkowa, t.j. Dz.U. 2026 poz. 622, art. 12 § 5:
  https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf
- Ustawa z 2026 r. zmieniająca Ordynację (art. 12 § 5 from 1.10.2026), Dz.U. 2026 poz. 846:
  https://api.sejm.gov.pl/eli/acts/DU/2026/846/text.pdf
- Proces legislacyjny druku 3293 (weto): https://api.sejm.gov.pl/sejm/term10/processes/3293

Internal links: `/blog/kalendarz-jdg-2027`, `/blog/skladka-zdrowotna-2027-jdg`, the published
`podatki-2027-jdg-weto` post, `ikze-na-ryczalcie` (joint filing).

## Warning: Common Misconceptions

- **„Formę opodatkowania zmieniasz do 20 stycznia.”** Not per the KB: the deadline runs from the
  first 2027 revenue (20th of the following month), so for a January revenue it is 20.02.2027 (facts
  1–3). No KB source names a 20 January deadline.
- **„Trzeba co roku składać oświadczenie, żeby zostać na liniowym/ryczałcie.”** The KB says the form
  continues without a statement (fact 5).
- **„Termin na pewno przesuwa się na 22 lutego.”** Only MEDIUM; no official confirmation (fact 7).
- **„Od 2027 r. limit ryczałtu to 250 000 euro.”** That was the vetoed druk 3293; the limit stays 2
  000 000 euro unless the veto is overridden (fact 8).
- **„Na ryczałcie rozliczysz się wspólnie z małżonkiem.”** No, except private-rental ryczałt (fact
  9).
