# Knowledge Changelog

What changed in KSeF law and official documentation, newest first. One entry per weekly knowledge
run: date range, each change with its official source, and its impact on this repo (briefs, posts,
validator, none).

---

## 2027-01-01 (targeted run: sources flagged by `pnpm check:sources`)

Only the sources reported by `pnpm check:sources` were processed, read live on 2027-01-01 from a
local machine (ksef.podatki.gov.pl, podatki.gov.pl, zus.pl, the AP hosts). PDFs converted with
`pdftotext -layout`; the two old-AP editions diffed sentence by sentence and their embedded
screenshots compared by hash. Not a full weekly run.

### Official guidance (MF)

- **Podręcznik użytkownika Aplikacji Podatnika KSeF, edition 01.01.2027 (v2.7, „Grudzień, 2026”, 196
  pp.)** replaces 06.08.2026 (v2.6, 181 pp.; still downloadable):
  https://ksef.podatki.gov.pl/media/tbtlt1yw/podrecznik-uzytkownika-aplikacji-podatnika-ksef-20-01012027.pdf.
  „Historia zmian”: „2.7 28.12.2026 Aktualizacja dokumentu Z, W — W”. Still describes the old AP
  (pkt 4: https://ap.ksef.mf.gov.pl). Text of ch. 1–5.5.4 unchanged except as listed; pages shift +1
  (ch. 1–5.3), +2 (ch. 5.5.1.3–5.5.4), +5/+7 (ch. 5.6–5.7); figure numbers unchanged up to Rys. 219.
  Material changes:
  - Menu (pkt 5.1, s. 22–24): new items „Generuj identyfikator wewnętrzny”, „Lista identyfikatorów
    wewnętrznych”, „Generuj identyfikator zbiorczy”, „Wyszukaj identyfikator zbiorczy”, „Moje
    identyfikatory zbiorcze” (items renumbered [10]–[18]).
  - New pkt 5.5.5 „Identyfikatory wewnętrzne” (s. 165–167) and pkt 5.8 „Identyfikatory zbiorcze” (s.
    181–188: generate by KSeF numbers with optional amount/currency/description, or from the invoice
    list, button active „po zaznaczeniu przynajmniej dwóch faktur od tego samego sprzedawcy”; search
    both ways; CSV export).
  - „Dodaj administratora – jednostka podrzędna” (pkt 5.5.1.2, s. 131, Rys. 181): internal
    identifier chosen from a list („Przejdź do generowania identyfikatora”) instead of typing 5
    digits or 4 digits + „Generuj identyfikator”.
  - New permission scope „obsługi identyfikatorów zbiorczych” in all grant forms (pkt
    5.5.2.1–5.5.2.9), filters and token scope; option renamed „Podmiotowi do wystawiania i
    przeglądania faktur i do obsługi identyfikatorów zbiorczych” (s. 138, pkt 5.5.2.7 s. 147); for
    EU-entity permissions the list now reads „Zarządzanie uprawnieniami w ramach podmiotu unijnego,
    Obsługa identyfikatorów zbiorczych” (pkt 5.5.3.7).
  - Tokens (pkt 5.6, s. 168–172): „Data początkowa ważności tokena” (default today, ≤ 60 days ahead)
    and „Data końcowa ważności tokena” (default 90 days, ≤ 365 days); list filters „Status”, „Data
    ważności”; revoked token now stays listed „w statusie „Unieważniony”” (was: „znika z listy”).
  - Certificates (pkt 5.7.1, s. 173–176): option to restrict a KSeF certificate to one identifier
    (NIP or internal identifier); list filter and column for the restricted identifier.
  - Cosmetic: empty heading „5.3.3.” (s. 118) and body heading „5.3.4.Zgłaszanie nadużycia” (s.
    119), while the TOC still says 5.3.3; new header „Krajowy System e-Faktur - Aplikacja Podatnika
    KSeF” on screenshots; abuse-report screens redrawn, text unchanged.
  - Unchanged (checked): login (pkt 4.1: login.gov.pl or qualified certificate, no token/KSeF
    certificate, context NIP/IDWew/VAT-UE), fingerprint, anonymous search (XML or PDF), short and
    extended issuing modes („Wyślij do KSeF”, KSeF number, „Pozostałe akcje”), RR invoices, „Wczytaj
    fakturę”, invoice list (tabs Podmiot1–3, 1–10 per download), UPO in „Historia sesji”, abuse
    reporting, permission management.
  - Impact: briefs with updated URL, edition and page numbers:
    `biuro-rachunkowe-ksef-kto-co-robi.md`, `dzialalnosc-nierejestrowana-ksef.md`,
    `faktura-po-angielsku-ksef.md`, `jak-odebrac-fakture-ksef.md` (+ AP list tabs, option rename),
    `kontekst-logowania-ksef.md` (Rys. 181 superseded), `logowanie-ksef.md`, `najem-lokalu-ksef.md`,
    `numer-ksef-gdzie-znalezc.md` (fact 18: AP now describes the collective identifier),
    `przechowywanie-faktur-ksef.md`, `pusta-faktura-pdf-xml.md`, `tokeny-ksef-po-2026.md` (fact 10),
    `uprawnienia-ksef-ksiegowa.md` (new „Update 2027-01-01”), `zaw-fa-ksef.md`,
    `aplikacja-podatnika-ksef-pierwsza-faktura.md` (also fact 7 VAT-rate list corrected: the
    dropdown has 23/8/5/4/zw/0% krajowe, unchanged since 06.08.2026), `faktura-vat-rr-ksef.md`,
    `faktura-dla-osoby-prywatnej-ksef.md`, `koniec-limitu-10000-zl.md`,
    `korekta-faktury-spoza-ksef-2027.md`, `terminy-ksef-data-wystawienia.md`,
    `samofakturowanie-ksef.md`, `srodowisko-testowe-ksef.md`, scam-report notes in
    `faktury-scamowe.md`, `falszywe-faktury-ksef.md`, `nota-korygujaca-ksef.md`,
    `usuniecie-faktury-ksef.md`. Posts: 56 files cite the old URL (see `pnpm check:sources` „Stale
    citations”); cited content still holds except statements that AP cannot generate a collective
    identifier, that a revoked token disappears from the list, that the internal identifier is typed
    in „Dodaj administratora”, and the „Podmiotowi do wystawiania i przeglądania faktur” option
    name. Not edited in this run. Validator: none.
- **NEW: Podręcznik użytkownika Nowej Aplikacji Podatnika KSeF, v1.0 („Styczeń, 2027”, 189 pp.; „1.0
  31.12.2026 Utworzenie dokumentu”)**:
  https://ksef.podatki.gov.pl/media/bnwbx5di/podrecznik-uzytkownika-nowej-aplikacji-podatnika-ksef_01012027.pdf.
  PROD host „https://nowa-ap.ksef.mf.gov.pl” (pkt 4, s. 16); login login.gov.pl or qualified
  certificate (s. 16–19); same structure as the old AP with different button names („Wystaw
  fakturę”, „GUS”, „Podgląd faktury” with „Pobierz PDF”/„Pobierz XML”), bulk download 1–50 invoices,
  abuse reports also for authorised-entity invoices with a time limit („termin dopuszczający”,
  period not stated), tokens with one „Data ważności tokena” field. Gaps: no section for „Wczytaj
  fakturę”, RR seller/buyer/corrections, offline, QR or PEF. Ambiguities: login screenshot shows a
  „Logowanie testowe” tile; token revocation „znika z listy” contradicts the old-AP v2.7 text. No
  mention of the old AP or an end date. The downloads section „Nowa Aplikacja Podatnika KSeF” also
  lists „Instrukcja uwierzytelnienia testowego w Nowej Aplikacji Podatnika KSeF” = `media/l4wh2kel`,
  v1.1 of 16.12.2026, already in the KB (the „instrukcja logowania” the new-AP page refers to; no
  PROD login instruction).
  - Impact: brief `nowa-aplikacja-podatnika-ksef.md` (new section I, facts 28–38; facts 3, 5, 19
    superseded; fact 19 KB error corrected: the old AP never offered token/KSeF-certificate login);
    `tokeny-ksef-po-2026.md` fact 10; `logowanie-ksef.md`, `kontekst-logowania-ksef.md`,
    `aplikacja-podatnika-ksef-pierwsza-faktura.md` fact 19. Posts now outdated:
    `pl/blog/nowa-aplikacja-podatnika-ksef.mdx` (PROD „będzie dostępna”, host not published, no
    manual); root `CLAUDE.md` KSeF 2.0 Resources (no new-AP PROD host). Not edited in this run.
- **Nowa Aplikacja Podatnika KSeF page, modified 31.12.2026**
  (https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/): „Od 1 stycznia 2027 r. udostępniamy
  Nową Aplikację Podatnika KSeF w wersji produkcyjnej.”; button „Przejdź do Nowej Aplikacji
  Podatnika KSeF wersja produkcyjna” → **https://nowa-ap.ksef.mf.gov.pl/** (HTTP 200, web-app
  shell); „WAŻNE!!! Środowisko produkcyjne wymaga użycia danych uwierzytelniających zgodnie z
  rejestrem informacji o właścicielach firm. W celu zalogowania się do usługi konieczne jest
  posiadanie faktycznych uprawnień.” „Pamiętaj, każda faktura przesłana do KSeF w środowisku
  produkcyjnym jest dokumentem wprowadzonym do obiegu prawnego.” (same wording as the old-AP page);
  new sections „Materiały do pobrania” and „Wsparcie dla użytkowników i integratorów” (form, KAS
  hotline 24/7). Old AP: https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/ still links
  https://ap.ksef.mf.gov.pl (HTTP 200); no end date on any MF page, in either manual, in komunikaty
  techniczne (latest 25.09.2026) or in podatki.gov.pl Aktualności.
  - Impact: briefs `nowa-aplikacja-podatnika-ksef.md` (facts 3, 5, 7, 9, 12, 28–30, 38; Unsettled,
    Misconceptions, Sources, Freshness), `srodowisko-testowe-ksef.md` (new N12, Unsettled,
    Freshness), `WATCHLIST.md` rows „Aplikacja Podatnika”, „Nowa Aplikacja Podatnika”,
    „documentation”. Posts: see the manual entry above. Validator: none.
- **podatki.gov.pl Aktualności, 31.12.2026:**
  - „Komunikat w sprawie sporządzania oraz wysyłki do szefa KAS sprawozdań finansowych podatników
    ryczałtu od dochodów spółek (tzw. estoński CIT)”
    (https://www.podatki.gov.pl/aktualnosci/komunikat-w-sprawie-sporzadzania-oraz-wysylki-do-szefa-kas-sprawozdan-finansowych-podatnikow-ryczaltu-od-dochodow-spolek-tzw-estonski-cit):
    Dz.U. 2026 poz. 1585 (in force 1.01.2027), art. 5 ust. 1: for companies that chose estoński CIT
    before 1.01.2027 the financial-statement condition counts as met if the statement is prepared
    and sent electronically to Szef KAS „w terminie do dnia 31 stycznia 2027 r.”; e-Sprawozdania
    accepts only current logical structures. Applies to companies (CIT), not JDG. Out of scope; no
    brief or post covers estoński CIT (grep). Impact: none.
  - „Prowadź PKPiR i ewidencję przychodów elektronicznie w e-mikrofirmie”: already processed in the
    2026-12-31 run (PR #318, brief `e-mikrofirma.md`). Impact: none.

### Official guidance (ZUS)

- **ZUS Aktualności, 1.01.2027, „Zakłady pogrzebowe będą mogły elektronicznie przekazywać wnioski o
  zasiłki pogrzebowe”**
  (https://www.zus.pl/-/zak%C5%82ady-pogrzebowe-b%C4%99d%C4%85-mog%C5%82y-elektronicznie-przekazywa%C4%87-wnioski-o-zasi%C5%82ki-pogrzebowe):
  audience funeral homes and families, not JDG/freelancers in general; the change is already noted
  in brief `skladki-zus-2027.md` (Z-12 via funeral homes from 1.01.2027). Out of scope. Impact:
  none.

`sources.json` baseline not accepted in this run (`pnpm check:sources --update` not run).

## 2026-12-31 (targeted run: sources flagged by `pnpm check:sources`)

Only the sources reported by `pnpm check:sources` were processed, read live on 2026-12-31 from a
local machine (ksef.podatki.gov.pl, podatki.gov.pl, dziennikustaw.gov.pl, ELI). Not a full weekly
run.

### Law (enacted)

- **Dz.U. 2026 poz. 1811:** Rozporządzenie Ministra Finansów i Gospodarki z dnia 23 grudnia 2026 r.
  zmieniające rozporządzenie w sprawie szczegółowego zakresu danych zawartych w deklaracjach
  podatkowych i w ewidencji w zakresie podatku od towarów i usług (ogłoszone 30.12.2026; amends
  Dz.U. 2019 poz. 1988; https://dziennikustaw.gov.pl/D2026000181101.pdf).
  - KSeF markers (§ 10 ust. 5, § 11 ust. 8, załącznik cz. II pkt 14–15) and § 11c FP: **not
    touched**; FP for cash-register invoices still ends 31.12.2026.
  - § 4 pkt 5 and § 10 ust. 1 pkt 12 (VAT on WNT of means of transport payable under art. 103 ust.
    3–4) repealed; § 4 pkt 7 reworded („pomniejszoną o wysokość podatku określoną w pkt 6 i 6a”);
    załącznik cz. I pkt 4.2 reference updated. Follows Dz.U. 2026 poz. 1270 art. 1 pkt 21 lit. d
    (art. 103 ust. 4–5 repealed from 1.01.2027).
  - Import: „zgłoszenie uzupełniające” and „rozliczenie zamknięcia” added to § 10 ust. 1 pkt 6, ust.
    2 pkt 2 and § 11 ust. 6.
  - GTU_05, GTU_06, GTU_08 (§ 10 ust. 3 pkt 1 lit. e, f, h) re-pointed to the new załącznik nr 15
    (poz. 7, 9–11, 67, 74 / poz. 5, 6, 53–55, 60–63, 65, 71 + stretch poz. 8 / poz. 12, 16–18,
    21–35, 48). The new annex comes from Dz.U. 2026 poz. 1270 art. 1 pkt 38 (from 1.01.2027).
  - § 11b (art. 145e reverse charge for gas, electricity, emission allowances) „do dnia 30 czerwca
    2030 r.” (in force 31.12.2026; mirrors art. 145e as amended by Dz.U. 2026 poz. 1745 art. 1 pkt
    3); „w systemie elektroenergetycznym” deleted.
  - In force 1.01.2027 (§ 1 pkt 4 lit. a tiret 1 on 31.12.2026); old rules for periods before.
  - Impact: brief `jpk-vat-znaczniki-ksef.md` (new section „Amendment Dz.U. 2026 poz. 1811”);
    `mpp-split-payment-ksef.md` fact 6 (GTU position numbers stale from 1.01.2027); validator
    reference doc `packages/validator/docs/fa3-information-sheet.md` l. 714–718 (GTU_05/06/08 cite
    old annex positions, as in the MF broszura §10.4; not edited, MF source); validator rules: none
    (no code checks GTU positions; XSD GTU annotations point to § 10 ust. 3); posts: none state the
    old position numbers.
  - KB correction: the catch-up entry „2026-04-01 → 2026-10-07” below records Dz.U. 2026 poz. 1270
    as „not KSeF … Impact: none”; poz. 1270 also replaces załącznik nr 15 (MPP list, `P_18A` /
    `P_12_Zal_15`) from 1.01.2027 and adds załącznik nr 16 (art. 105a services) and nr 17. Old vs
    new annex not compared item by item (lead).
- **Dz.U. 2026 poz. 1803:** Rozporządzenie Ministra Finansów i Gospodarki z dnia 29 grudnia 2026 r.
  zmieniające rozporządzenie w sprawie obniżonych stawek podatku od towarów i usług (ogłoszone i w
  mocy 29.12.2026; https://dziennikustaw.gov.pl/D2026000180301.pdf): in § 11c (8% VAT on benzyny
  silnikowe, oleje napędowe, biokomponenty; added by Dz.U. 2026 poz. 1288) „31 grudnia 2026 r.” →
  „31 stycznia 2027 r.”.
  - Impact: new brief `obnizona-stawka-vat-paliwa.md`; posts: none (no post or brief mentioned the
    fuel rate; grep paliw, benzyn, olej napędowy, 2670, 1288); validator: none.

### Official guidance (MF)

- **Nowa Aplikacja Podatnika KSeF, page modified 30.12.2026**
  (https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/): DEMO „planujemy udostępnienie” → „Od
  30 grudnia 2026 r. udostępniamy Nową Aplikację Podatnika KSeF w wersji przedprodukcyjnej (Demo).”;
  new link to the DEMO subpage
  (`/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-przedprodukcyjna-demo/`),
  which links **https://nowa-ap-demo.ksef.mf.gov.pl** (HTTP 200). DEMO: fictitious invoice data,
  real login data and permissions. PROD still „od 1 stycznia 2027 r.”, PROD host not published.
  Ambiguity: the DEMO page says the app is integrated with the API „środowiskiem testowym
  (integracyjnym)”, same sentence as the test page.
  - Impact: briefs `nowa-aplikacja-podatnika-ksef.md` (facts 3, 5 superseded; new facts 23–27),
    `srodowisko-testowe-ksef.md` (N1, N2, new N11, fact 7, freshness),
    `aplikacja-podatnika-ksef-pierwsza-faktura.md` fact 19, `logowanie-ksef.md`; posts now outdated:
    `pl/blog/nowa-aplikacja-podatnika-ksef.mdx` (status, intro, „Adresów wersji demo”),
    `pl/guides/srodowisko-testowe-ksef.mdx`, `en/guides/ksef-test-environment.mdx`,
    `uk/guides/testove-seredovyshche-ksef.mdx` („planuje” DEMO); root `CLAUDE.md` („demo planned
    2026-12-30 … hosts not published”). Not edited in this run.
- **podatki.gov.pl Aktualności, 30.12.2026:**
  - „Uwaga na fałszywe e-maile”
    (https://www.podatki.gov.pl/aktualnosci/uwaga-na-falszywe-e-maile-30122026): e-mails/SMS
    impersonating MF, KAS and e-Urząd Skarbowy; MF/KAS do not send links asking for confidential
    data; type the address yourself, official sites use gov.pl; report to CERT Polska. No mention of
    KSeF. Impact: briefs `faktury-scamowe.md` (Fact 5.3), `falszywe-faktury-ksef.md` („Do not state”
    note); posts: none outdated (`falszywe-faktury-ksef` gives general advice only).
  - „Nowe zasady poboru opłaty miejscowej i uzdrowiskowej”
    (https://www.podatki.gov.pl/aktualnosci/nowe-zasady-poboru-oplaty-miejscowej-i-uzdrowiskowej):
    from 1.01.2027 inkasent replaced by płatnik (providers of accommodation, incl. short-term rental
    flats and agroturystyka) with ≥ 10% remuneration, a register per object and an IMU information
    by the 15th of the following month. Legal basis not named in the article; identified via ELI as
    Dz.U. 2026 poz. 1354 (ustawa z 18.09.2026, art. 17 ust. 9 of the ustawa o podatkach i opłatach
    lokalnych: „Pobór opłaty miejscowej i opłaty uzdrowiskowej następuje przez płatnika, którym jest
    podmiot świadczący usługi zakwaterowania.”; in force 1.01.2027, art. 11). Relevant only to firms
    offering accommodation. Impact: none (no brief or post covers opłata miejscowa).
  - „Mniej obowiązków związanych z raportowaniem ESG”
    (https://www.podatki.gov.pl/aktualnosci/mniej-obowiazkow-zwiazanych-z-raportowaniem-esg): ESG
    reporting limited to groups with > 1000 employees and > 1,9 mld zł net revenue (ustawa o zmianie
    ustawy o rachunkowości, Dz.U. 2026 poz. 1790, from 1.01.2027). Out of scope (not JDG/small
    firms). Impact: none.

- **KSeF home page, modified 31.12.2026** (https://ksef.podatki.gov.pl/): teaser „Nowa e-mikrofirma
  już dostępna — VAT, KSeF, PKPiR i EWP w jednym miejscu” linking the MF announcement „Prowadź PKPiR
  i ewidencję przychodów elektronicznie w e-mikrofirmie” (31.12.2026,
  https://www.gov.pl/web/finanse/prowadz-pkpir-i-ewidencje-przychodow-elektronicznie-w-e-mikrofirmie):
  e-mikrofirma now also keeps PKPiR and EWP and prepares and sends JPK_PKPIR and JPK_EWP (before:
  invoices, KSeF, VAT records, JPK_VAT); free; JPK_PD from 2026 for PIT payers filing JPK_VAT
  monthly, from 2027 further groups; helpdesk emikroPD.helpdesk@mf.gov.pl. No podatki.gov.pl
  Aktualności item on it (checked 2026-12-31).
  - Impact: new brief `e-mikrofirma.md`; the KB phrase „obsługuje KSeF w ograniczonym zakresie”
    (`ksef-dla-jdg.md` 3.2, `certyfikaty-tokeny.md` 7.1, `checklist-przygotowanie.md` 1.5) has no MF
    source and MF's announcement does not say it; posts: no statement that e-mikrofirma lacks
    PKPiR/EWP or that no free MF tool covers them; e-mikrofirma descriptions omit the new functions
    (see brief). Validator: none.

### Official guidance (ZUS)

- **„31 grudnia placówki ZUS będą nieczynne” (30.12.2026):** already processed in the 2026-12-30 run
  (PR #314). Impact: none.

`sources.json` baseline not accepted in this run (`pnpm check:sources --update` not run).

## 2026-12-30 (targeted run: sources flagged by `pnpm check:sources`)

Only the two new ZUS news items reported by `pnpm check:sources` were processed, read live on
2026-12-30 from a local machine (zus.pl and ELI). Not a full weekly run.

### Official guidance (ZUS)

- **ZUS Aktualności, 30.12.2026, „31 grudnia placówki ZUS będą nieczynne”**
  (https://www.zus.pl/-/31-grudnia-plac%C3%B3wki-zus-b%C4%99d%C4%85-nieczynne): ZUS offices,
  infolinia and e-wizyty closed on 31.12.2026 (zarządzenie Prezesa ZUS, in exchange for 26.12
  falling on a Saturday); eZUS and mobile apps available. No legal content.
  - Impact: none (noted in brief `skladki-zus-2027.md`).
- **ZUS Aktualności, 29.12.2026, „Nowe zasady wydawania orzeczeń od stycznia 2027 roku”**
  (https://www.zus.pl/-/nowe-zasady-wydawania-orzecze%C5%84-od-stycznia-2027-roku): from 1.01.2027
  orzeczenia lekarskie ZUS within 30 days of opening the proceedings (ponaglenie if late); komisje
  lekarskie abolished, replaced by sprzeciw (14 days) or zarzut wadliwości and re-examination by
  another lekarz orzecznik (or three jointly); electronic orzeczenia with an identifier, delivered
  electronically or as a printout; applies among others to świadczenie rehabilitacyjne.
  - Legal basis (the article names only the ustawa systemowa, identified via ELI): Dz.U. 2026 poz.
    26, art. 1 pkt 9 (rozdział 9a, art. 85c–85j of the ustawa o systemie ubezpieczeń społecznych),
    in force 1.01.2027 under art. 43 pkt 3. Art. 85f ust. 1 and 4 exclude orzeczenia in proceedings
    under art. 59 ustawy zasiłkowej (control of sick-leave certificates) from sprzeciw and zarzut
    wadliwości; the ZUS article does not mention this.
  - Impact: brief `skladki-zus-2027.md` (new section „Live check 2026-12-30”, News row date); posts:
    none (grep in `apps/web/content` pl/en/uk for orzecz, lekarz orzecznik, komisja lekarska,
    świadczenie rehabilitacyjne, sprzeciw, zwolnienie lekarskie, L4, zasiłek chorobowy, kontrola
    zwolnień: no hits other than the unrelated media id `l4wh2kel`); validator: none. `sources.json`
    baseline accepted with `pnpm check:sources --update`.

## 2026-12-29 (targeted run: sources flagged by `pnpm check:sources`)

Only the new ZUS news item reported by `pnpm check:sources` was processed, read live on 2026-12-29
from a local machine (zus.pl and ELI). Not a full weekly run.

### Official guidance (ZUS)

- **ZUS Aktualności, 28.12.2026, „Od stycznia 2027 roku ważne zmiany w zasiłkach”**
  (https://www.zus.pl/-/od-stycznia-2027-roku-wa%C5%BCne-zmiany-w-zasi%C5%82kach): from 1.01.2027 a
  person insured under at least two social-insurance titles (ZUS: „również osoby łączące etat z
  własną działalnością gospodarczą”, not umowa o dzieło) may work under one title during sick leave
  from another without losing zasiłek chorobowy, if the doctor, on request, does not issue the leave
  for that title and the work is of a different kind; one benefit period regardless of the number of
  titles; base set separately per title; electronic zasiłek pogrzebowy filing by funeral homes
  (eZUS, ZWP).
  - Legal basis (not named in the article, identified via ELI): Dz.U. 2026 poz. 26 (ustawa z 18
    grudnia 2025 r. o zmianie ustawy o systemie ubezpieczeń społecznych oraz niektórych innych
    ustaw), art. 13 pkt 1 (art. 9 ust. 4 ustawy zasiłkowej) and pkt 2 lit. b in the scope of art. 17
    ust. 1d–1e, in force 1.01.2027 under art. 43 pkt 3. The funeral e-filing provision was not found
    in poz. 26; its act is not identified.
  - Impact: brief `skladki-zus-2027.md` (new section „Live check 2026-12-29”, News row date); posts:
    none (no post or brief states rules on working during sick leave, the benefit period or the
    funeral allowance; `skladki-zus-2027`, `maly-zus-plus-2027`, `wakacje-skladkowe-zus` only cover
    voluntary chorobowe contributions); validator: none. `sources.json` baseline not accepted in
    this run (`pnpm check:sources --update` not run).

## 2026-12-28 (targeted run: sources flagged by `pnpm check:sources`)

Only the new Dz.U. act reported by `pnpm check:sources` was processed, read live on 2026-12-28 from
a local machine (Dz.U. PDF and ELI). Not a full weekly run.

### Law (enacted)

- **Dz.U. 2026 poz. 1771:** Rozporządzenie Ministra Finansów i Gospodarki z dnia 21 grudnia 2026 r.
  zmieniające rozporządzenie w sprawie korzystania z Krajowego Systemu e-Faktur (ogłoszone
  23.12.2026; amends Dz.U. 2025 poz. 1815). This is the final version of RCL draft 12416152.
  - § 1 pkt 4 (in force **31.12.2026**): § 13 ust. 1 pkt 1 „wyrazy „31 grudnia 2026 r.” zastępuje
    się wyrazami „29 grudnia 2027 r.””; new § 13 ust. 1a: old-type tokens (ciąg znaków
    alfanumerycznych, § 5 ust. 1 pkt 4 of the 2021 regulation) may be generated „od dnia 1 stycznia
    2027 r. do dnia 30 września 2027 r.”; new § 13 ust. 3: generated „przed dniem 1 stycznia 2027 r.
    jest ważny do dnia 30 listopada 2027 r.”, generated 1.01–30.09.2027 „jest ważny 90 dni od dnia
    jego wytworzenia”.
  - In force **1.01.2027**: definition „token KSeF” (§ 2 pkt 5a); token KSeF as a permanent
    authentication method after logging in with § 6 ust. 1 pkt 1–4 (§ 6 ust. 1 pkt 5); validity
    „przez okres wskazany przez podmiot, który go wytworzył, jednak nie dłużej niż 365 dni”, 90 days
    when none is given (§ 6 ust. 2d); certificate validity „2 lata” (§ 6 ust. 2, was „nie dłużej niż
    2 lata”); certificate/token usable within held permissions, limitable to one NIP or one branch
    identifier (§ 6 ust. 2a–2c); technical details in the API specification (§ 6 ust. 3); new
    permission „obsługi identyfikatorów zbiorczych” (§ 3 ust. 1 pkt 5, ust. 6–7).
  - Differences vs drafts: vs 26.10.2026: end date 29.12.2027 instead of 30.11.2027 in § 13 ust. 1
    pkt 1, two-case validity in § 13 ust. 3, 90-day default in § 6 ust. 2d. Vs 7.12.2026 (per the KB
    summary; RCL not re-read, request rejected 2026-12-28): wording only in § 6 ust. 2d; explicit §
    13 ust. 1a not recorded in the 7.12 summary; § 3 has ust. 6–7 (26.10 summary listed 6–8); § 6
    ust. 2b does not name Peppol. Not resolved by inference.
  - Not in the act: the 24 h approval step and the 100-tokens-per-context limit (API rules only).
  - Contradiction recorded: OpenAPI (deprecated POST `/tokens`) „Token wygenerowany od 08.11.2026
    jest ważny do końca 90. dnia” vs § 13 ust. 3 pkt 1 (generated before 1.01.2027: valid to
    30.11.2027).
  - ELI https://api.sejm.gov.pl/eli/acts/DU/2026/1771: „obowiązujący”, entryIntoForce 2027-01-01,
    comment „§ 1 pkt 4 wchodzi w życie z dniem 31 grudnia 2026 r.”. The ELI record of DU/2025/1815
    still lists only DU/2026/169 under „Akty zmieniające” (metadata lag).
  - https://dziennikustaw.gov.pl/DU/2026/1771/D2026000177101.pdf. Impact: briefs
    `rozporzadzenie-ksef-i-tokeny.md` (new section „Enacted 2026-12-23”, E1–E12, draft-vs-final,
    facts 2 and 7 superseded), `tokeny-ksef-po-2026.md` (new answer and „Enacted” section),
    `certyfikaty-tokeny.md`, `checklist-przygotowanie.md`, `ksef-dla-jdg.md` (freshness note),
    `certyfikaty-tokeny.md` fact 5.3, `api-ksef-zmiany-cirfmf.md` (fact 9),
    `jak-odebrac-fakture-ksef.md` (fact 12), `kalendarz-jdg-2027.md` (fact 24, November row, review
    list), `kary-ksef-2027-2028.md`, `koniec-limitu-10000-zl.md` (fact 11),
    `kontekst-logowania-ksef.md`, `logowanie-ksef.md`, `nowa-aplikacja-podatnika-ksef.md` (facts 13,
    15), `numer-ksef-w-przelewie.md` (N3), `uprawnienia-ksef-ksiegowa.md`,
    `ksef-checklist-przygotowanie.md` (facts 11–14); posts: any claim that tokens end on 31.12.2026,
    that the amendment is a draft („projekt”, „RCL 12416152”, „nie jest prawem”), or that 30.11.2027
    is only an API-team statement (e.g. `blog/tokeny-ksef-po-2026` and translations); root CLAUDE.md
    token paragraph (other agents); validator: none.
- Lead, not processed: poz. 1771 cites the VAT Act as „Dz. U. z 2026 r. poz. 1263, 1270, 1446, 1509,
  1556 i 1745”; poz. 1556 (ustawa z 22.10.2026 o asystencji osobistej osób z niepełnosprawnościami,
  ogłoszona 2026-11-25) is not in WATCHLIST as a VAT amendment. Impact: to check.

### Not checked

Everything not flagged by `pnpm check:sources` (MF portal FAQ/documentation, RCL 12416152 page,
issue 885, ksef-api changelog after 2026-12-23, EUREKA, CRD schemas). `sources.json` accepted with
`pnpm check:sources --update`; posts, FAQ, guides, the tax calendar and root CLAUDE.md updated in
the same PR.

---

## 2026-12-23 → 2026-12-28 (partial run, GitHub only; `Last checked` not updated)

The cloud proxy refused every Tier 1–2 host (`CONNECT tunnel failed, response 403`):
ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl, dziennikustaw.gov.pl, isap.sejm.gov.pl,
www.sejm.gov.pl, www.gov.pl, eureka.mf.gov.pl, crd.gov.pl, ap.ksef.mf.gov.pl. Law, MF/KAS pages,
FAQs and documentation were not checked. `pnpm update-schemas` failed every download
(`fetch failed`) and kept the bundled schemas. The GitHub REST API refused CIRFMF repos (403), so
CIRFMF/ksef-api issues #718 and #885 went unchecked; read-only git clones worked.

### Technical (API/schemas/GitHub)

- ksef-client-csharp **2.11.1** (commit `8134ea2`, 2026-12-22, tracks API 2.11.1): security only,
  „Zaktualizowano zależności NuGet z `10.0.15` do `10.0.16` oraz z `11.0.0` do `11.0.1` w związku z
  podatnościami CVE-2026-128145 i CVE-2026-136570” and a higher minimum `Microsoft.Bcl.Cryptography`
  for .NET 10/11. No API behaviour change.
  https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md. Impact: none.
- ksef-api / ksef-docs: main still `ac7de0f` (2026-12-22, 2.11.1), already recorded. Impact: none.
- ksef-client-java (3.0.31, 2026-12-16), ksef-pdf-generator (1.1.54, 2026-12-18), ksef-schematy
  (2026-05-11), ksef-latarnia (2026-01-23): no commits since the last entry. Impact: none.

### Not verified this run

- RCL 12416152 (KSeF token regulation amendment), Dz.U. 2026 positions after poz. 1745, the
  government JPK VAT penalty bill (art. 109 ust. 3h), ksef.podatki.gov.pl news and FAQs, the DEMO
  `rev2` token rollout planned for 2026-12-30 and the Nowa Aplikacja Podatnika demo planned for the
  same day.

---

## 2026-12-23 (targeted run: sources flagged by `pnpm check:sources`)

Only the sources reported as changed were processed, all read live on 2026-12-23 from a local
machine. Not a full weekly run.

### Technical (API/schemas/GitHub)

- ksef-api **2.11.1** (compare `c525636...ac7de0f`; TEST, DEMO, PROD 22.12.2026): „Poprawiono błąd
  występujący od 17 grudnia 2026 r., w wyniku którego wartość właściwości `issueDate` w pliku
  `_metadata.json` była ustalana na podstawie daty, według której wyszukiwano faktury (`dateType`),
  zamiast zawsze odpowiadać dacie wystawienia faktury (`P_1`).” (POST `/invoices/exports`). No
  change to tokens, certificates or XML validation; 2.10.1/2.11.0 deployment tables unchanged.
  https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md. Impact: briefs
  `api-ksef-zmiany-cirfmf.md` (fact 12), `rozporzadzenie-ksef-i-tokeny.md` (fact 3: newest release
  now 2.11.1), `tokeny-ksef-po-2026.md` („Verified on 2026-12-23”), `numer-ksef-gdzie-znalezc.md`
  (fact 8); posts: those naming „2.11.0” as the newest version (source labels of
  `blog/tokeny-ksef-po-2026`, `blog/ksef-scisla-walidacja-xml` and translations) are not wrong but
  no longer list the latest version; validator: none.
- ksef-api `816b174` (2026-12-18, token validity „do końca 90. dnia”, `rev2` „na koniec 60./365.
  dnia”) and `0899f8e` (example tokens): already recorded in the 2026-12-17 → 2026-12-21 entry;
  re-read in `open-api.json` on main, wording unchanged. Impact: none new.
- ksef-api `5e35900` (2026-12-07, OpenAPI only, POST `/certificates/enrollments`): new rule „atrybut
  `OU` jest zarezerwowany wyłącznie dla identyfikatora kontekstu – CSR zawierający `OU` o innej
  treści (np. nazwę działu) zostanie odrzucony”; „Details” texts for error codes 25004 and 25016
  removed. Impact: brief `api-ksef-zmiany-cirfmf.md` (fact 12); posts: none found citing
  25004/25016; validator: none.

### Government bills (not law)

- **JPK VAT penalty, art. 109 ust. 3h VAT:** MF announcement „Rząd przyjął projekt znoszący kary za
  nieumyślne błędy w JPK VAT” (23.12.2026): abolishes the 500 zł per-error penalty of art. 109 ust.
  3h, turns the 14-day correction duty of art. 109 ust. 3e into a right, uniform JPK correction
  rules; planned entry into force 1 April 2027. Stage: adopted by the Council of Ministers; no RCL
  or Sejm print number in the announcement, none located (RCL search rejected the request).
  https://www.podatki.gov.pl/aktualnosci/rzad-przyjal-projekt-znoszacy-kary-za-nieumyslne-bledy-w-jpk-vat.
  Law in force checked: VAT Act Dz.U. 2026 poz. 1263, art. 109 ust. 3e–3l (p. 143). Impact: brief
  `jpk-vat-znaczniki-ksef.md` (new section „Government bill”); posts: none found citing art. 109
  ust. 3h; validator: none.

### Reviewed, out of scope

- podatki.gov.pl/aktualnosci, other items of 23.12.2026: new GLB-Z1/Z2/Z3 notification forms
  (opodatkowanie wyrównawcze, GloBE), government review of PPK, bill on tax-arrears liability of
  capital companies, bill amending the administrative enforcement act. No direct JDG/KSeF link
  found. Impact: none.
- zus.pl „ZUS oddaje do budżetu kolejne pieniądze” (22.12.2026): ZUS board blocked a further 2 mld
  zł of state-budget subsidy to FUS; no change to contributions or rules. Impact: none.
- Dz.U. 2026 poz. 1760: Rozporządzenie MFiG z 17.12.2026 on the TAX FREE sign, customs stamp and TAX
  FREE e-document data (in force 2027-01-01). Not relevant to JDG/KSeF content. Note: ELI metadata
  gives `announcementDate` 2027-12-17 and `promulgation` 2027-12-22, inconsistent with the title
  date (17 grudnia 2026) and the in-force date 2027-01-01; probably a metadata error, not verified
  against the PDF. Impact: none.
- Dz.U. 2026 poz. 1762: Ustawa z 19.11.2026 amending the CIT Act and the act on sea ports (in force
  2027-01-01). CIT only. Impact: none.

### Not checked

Everything not flagged by `pnpm check:sources` (MF portal FAQ/documentation, RCL 12416152, issue
885, EUREKA, CRD schemas).

---

## 2026-12-17 → 2026-12-21 (partial run, GitHub only; `Last checked` not updated)

Official Tier 1–2 hosts were unreachable from this session (proxy
`CONNECT tunnel failed, response 403`): ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl,
dziennikustaw.gov.pl, isap.sejm.gov.pl, www.sejm.gov.pl, www.gov.pl, eureka.mf.gov.pl, crd.gov.pl.
`pnpm update-schemas` could not download (`fetch failed`) and kept the bundled schemas. CIRFMF
issues (API) were not readable; git history was. Law, RCL, issue #885 and the new-AP DEMO date were
then checked live from a local machine on 2026-12-21 (below).

### Technical (API/schemas/GitHub)

- ksef-api commit `816b174` (2026-12-18, „tokens: clarify token validity rules”, OpenAPI only, no
  new API version): token validity counted to the end of a calendar day. POST `/tokens/rev2`:
  „`validFrom` może przypadać najpóźniej na koniec 60. dnia od dnia zainicjowania generowania
  tokena”, „`validTo` może przypadać najpóźniej na koniec 365. dnia od dnia `validFrom`. Jeśli nie
  zostanie podana, token jest ważny do końca 90. dnia od dnia `validFrom`”; deprecated POST
  `/tokens`: „Token wygenerowany od 08.11.2026 jest ważny do końca 90. dnia od dnia wygenerowania”.
  Commit `0899f8e` (same day) only changes example tokens (`internalid`).
  https://github.com/CIRFMF/ksef-api/commit/816b17471f48e4c68f25cfb4bf8d8a6c3d42a28b. Impact: briefs
  `rozporzadzenie-ksef-i-tokeny.md` (facts 4–5), `tokeny-ksef-po-2026.md` (fact 16(b)); posts:
  `blog/tokeny-ksef-po-2026` (wording of the validity limits); validator: none.
- ksef-client-java **3.0.31** (2026-12-16, API 2.10.0–2.11.0): `/tokens/rev2`, token approval,
  `/auth/rev2`, context-restricted certificates, `Deprecation`/`Sunset` headers.
  https://github.com/CIRFMF/ksef-client-java/blob/main/RELEASE_NOTES.md. Impact: brief
  `api-ksef-zmiany-cirfmf.md` (fact 11); posts: none; validator: none.
- ksef-pdf-generator **1.1.54** (release date 18.12.2026): clickable payment link, payment
  description display fix, JSON translation files removed, vite/vitest updated.
  https://github.com/CIRFMF/ksef-pdf-generator/blob/main/changelog.md. Impact: brief
  `api-ksef-zmiany-cirfmf.md` (fact 11); posts: none; validator: none.
- ksef-client-csharp (2.11.0), ksef-schematy (2026-05-11), ksef-latarnia (2026-01-23): no new
  commits. Impact: none.

### Verified live from a local machine (2026-12-21)

All GitHub items above re-checked against the commits, `open-api.json` (raw, main) and the release
notes: quotes match verbatim. Also checked:

- **Law:** ELI https://api.sejm.gov.pl/eli/acts/DU/2025/1815 still `IN_FORCE`, „Akty zmieniające”
  only DU/2026/169. Dz.U. 2026 after poz. 1745 (ELI to poz. 1747; poz. 1734, 1735, 1739–1741 and
  1748 read from the dziennikustaw.gov.pl PDFs, poz. 1749+ not yet published): nothing on KSeF or
  tokens. RCL list of acts awaiting publication (https://wykaz.rcl.gov.pl/): the KSeF regulation is
  not on it.
- **RCL 12416152:** still „Status projektu: otwarty”, but stage 9 „Komisja Prawnicza” filled
  (16-12-2026, „KP RCL.zip”). MF sent the draft „Projekt z dnia 7 grudnia 2026 r.” to the komisja
  prawnicza on 8.12.2026; RCL letter of 15.12.2026 (RCL.DPGF.555.166.2026) „odstępuje od
  rozpatrzenia projektu przez komisję prawniczą”, while listing unresolved remarks and suggested
  corrections (incl. § 6 ust. 2d and § 13). Stages 10–12 (notyfikacja, podpis, ogłoszenie) empty.
  The 7.12 text differs from the 26.10 draft: § 13 ust. 1 pkt 1 „31 grudnia 2026 r.” → „29 grudnia
  2027 r.”; new § 13 ust. 3: old tokens generated „przed dniem 1 stycznia 2027 r. jest ważny do dnia
  30 listopada 2027 r.” and „od dnia 1 stycznia 2027 r. do dnia 30 września 2027 r. jest ważny 90
  dni od dnia jego wytworzenia”; § 6 ust. 2d adds the 90-day default („W przypadku braku wskazania
  przez podmiot wytwarzający okresu obowiązywania tokena KSeF jest on ważny przez okres 90 dni od
  dnia jego wytworzenia.”). Uzasadnienie: „okres ważności tokenu KSeF liczony jest według dni
  kalendarzowych”. Still a draft, not law. Impact: briefs `rozporzadzenie-ksef-i-tokeny.md`,
  `tokeny-ksef-po-2026.md`; posts: `blog/tokeny-ksef-po-2026` (see brief „Stale claims”).
- **CIRFMF/ksef-api #885:** open, 27 comments. Since 2026-12-12 one MF comment (`kw-cirf`,
  2026-12-18) announcing the calendar-day counting of commit `816b174` („Zmiana dostosowuje sposób
  liczenia terminów do obowiązujących przepisów”); the rest are community comments.
- **New AP DEMO:** https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ (zmodyfikowano
  16.12.2026) still „Od 30 grudnia 2026 r. planujemy udostępnienie …(Demo)”, PROD 1 stycznia 2027.
- `pnpm check:sources --offline`: no stale ksef.podatki.gov.pl/media citations.

### Not checked

MF portal news/FAQ/documentation beyond the new-AP page, gov.pl releases, EUREKA, CRD schemas.

---

## 2026-12-19 (targeted update: UD477 published in Dz.U. 2026 poz. 1745; `Last checked` not updated)

Verified on 2026-12-19 from the published PDF (https://dziennikustaw.gov.pl/D2026000174501.pdf; the
local copy has the same SHA-256 as the official file), read against the consolidated VAT Act (Dz.U.
2026 poz. 1263, https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf), the 2023 KSeF act (Dz.U.
2023 poz. 1598) and its amendment Dz.U. 2025 poz. 1203 (art. 23 pkt 4). Not a full weekly run.

### Law

- **Dz.U. 2026 poz. 1745** (published 18.12.2026; in force 31.12.2026, art. 3): Ustawa z dnia 6
  listopada 2026 r. o zmianie ustawy o podatku od towarów i usług oraz ustawy o zmianie ustawy o
  podatku od towarów i usług oraz niektórych innych ustaw (government bill UD477, Sejm druk 3245).
  Text identical to druk 3245 / Senate druk 922. https://dziennikustaw.gov.pl/DU/2026/1745
  - Art. 2 pkt 2: art. 106ni ust. 1–3 and 5–7 (penalties) enter into force on **1 January 2028**
    (new art. 23 pkt 5 of the 2023 act); art. 23 pkt 4 now covers only art. 1 pkt 30 (art. 111 ust.
    3a pkt 1, „paragon fiskalny z każdej sprzedaży”), still 1 January 2027.
  - Art. 2 pkt 1: art. 106ni ust. 1 pkt 2 loses „lub 3”: from 2028 no penalty ground for an invoice
    not matching the template during an awaria announced in the mass media (art. 106ne ust. 3 /
    106ng).
  - Art. 106ni ust. 4 (no fiscal-criminal proceedings for breaching art. 106ga ust. 1, 106nda ust.
    2, 106nf ust. 4, 106nh ust. 2) is not in either list and has no „Wejdzie w życie” footnote in
    poz. 1263: already in force, not deferred.
  - Art. 1 pkt 1: art. 106nd ust. 2 pkt 8 (KSeF functions) reworded from „oznaczania faktur
    ustrukturyzowanych numerem identyfikującym przydzielonym w Krajowym Systemie e-Faktur” to
    „przydzielania fakturom ustrukturyzowanym numeru identyfikującego te faktury w Krajowym Systemie
    e-Faktur”.
  - Art. 1 pkt 2: art. 106nh ust. 4: „art. 106nda ust. 4–15” → „ust. 3–15”; from 31.12.2026 an
    invoice issued during niedostępność KSeF is by statute „otrzymywana przez nabywcę przy użyciu
    Krajowego Systemu e-Faktur” (art. 106nda ust. 3 „odpowiednio”).
  - Art. 1 pkt 3: art. 145e ust. 1 (temporary domestic reverse charge on gas, electricity and
    emission-allowance services traded on a giełda towarowa / rynek regulowany / OTF): end date
    31.12.2026 → 30.06.2030; art. 145f–145i (incl. art. 145h, no art. 108a ust. 1a MPP) follow.
  - Not amended: art. 145m, 145n (end 31.12.2026), 106ga, 106gb, 108a, 108g, art. 17 of the 2023
    act, art. 31a, art. 113.
- Impact: `sankcje-ksef-ud477.md` (answer, fact 1, fact 6 rewritten as the published text, new fact
  6a on ust. 4, unsettled, sources, misconceptions); `kary-ksef-2027-2028.md` (new section „Update
  2026-12-19”, facts 4 and 8, unsettled, sources, misconceptions, freshness); status claims („not
  law”, „not enacted”, „law in force says 1.01.2027”, „awaits publication”) updated, with dated
  history kept, in `koniec-limitu-10000-zl.md`, `limit-10000-zl.md`, `ksef-dla-jdg.md`,
  `checklist-przygotowanie.md`, `faktury-scamowe.md`, `ksef-checklist-przygotowanie.md`,
  `faktura-poza-ksef-odliczenie-vat.md`, `faktura-z-kasy-fiskalnej-ksef-2027.md`,
  `faktura-dla-osoby-prywatnej-ksef.md`, `kurs-waluty-faktura-ksef.md` (corrected: UD477 is not
  „art. 106ni only”), `zwolniony-z-vat-ksef.md`, `terminy-ksef-data-wystawienia.md`,
  `wspolnota-mieszkaniowa-ksef.md`, `dzialalnosc-nierejestrowana-ksef.md`, `ryczalt-ksef.md`,
  `najem-lokalu-ksef.md`, `limit-zwolnienia-vat-2027.md`, `aplikacja-mobilna-ksef.md`,
  `pusta-faktura-pdf-xml.md`, `numer-ksef-w-przelewie.md`, `awaria-ksef-offline.md` (fact 6: the
  art. 106nh ust. 4 widening is enacted, from 31.12.2026), `biuro-rachunkowe-ksef-kto-co-robi.md`,
  `mpp-split-payment-ksef.md` (art. 108a confirmed unchanged on the published text; art. 145h link),
  `kalendarz-jdg-2027.md`; triggers in `jak-odebrac-fakture-ksef.md`,
  `korekta-faktury-spoza-ksef-2027.md`, `nota-korygujaca-ksef.md`. `WATCHLIST.md` UD477 row; root
  `CLAUDE.md` „What is KSeF”. Posts and i18n (apps/web) are updated separately. Validator: none (no
  FA(3) schema or semantic rule depends on these provisions).

### MF guidance and documentation

- Not re-checked in this update: MF FAQ „Najczęstsze pytania” Q2/Q3 still say penalties from 1
  January 2027 as of the KB record; the consolidated VAT Act (poz. 1263) still shows the 2027
  footnote on art. 106ni until a new tekst jednolity is published.

---

## 2026-12-17 (targeted update from `pnpm check:sources`: new AP, AP pages moved, JPK_ST exemption; `Last checked` updated)

Verified live from a local run on 2026-12-17 (curl, pdftotext, api.sejm.gov.pl, Wayback Machine
copies for the before-state of the moved pages). Scope: the three changes reported by the source
check; not a full weekly run.

### Law

- **Dz.U. 2026 poz. 1695 and 1697** (Rozporządzenia MFiG z 10.12.2026, in force 16.12.2026): PIT
  taxpayers (PKPIR / księgi rachunkowe) and ryczałt taxpayers are exempt from keeping with software
  and sending the fixed-asset register (ewidencja / wykaz środków trwałych oraz WNiP; JPK_ST; for
  PIT księgi rachunkowe also the fixed-asset part) „za lata 2026–2028”. JPK_PKPIR and JPK_EWP are
  not affected. https://dziennikustaw.gov.pl/DU/2026/1695,
  https://dziennikustaw.gov.pl/DU/2026/1697. Impact: new brief `jpk-st-zwolnienie-2026-2028.md`; no
  post covers e-księgi (none to update). Validator: none.
- **Dz.U. 2026 poz. 1705** (jednolity tekst, ustawa o ograniczeniu prowadzenia działalności
  gospodarczej przez osoby pełniące funkcje publiczne): not relevant (title only; no text file in
  the ELI API). Impact: none.
- Dz.U. scanned to poz. 1713 (2026-12-16): UD477 (art. 106ni deferral) still not published.
- UD477 (druk 3245) signed by the President on 2026-12-16 (prezydent.pl, "Ustawy podpisane w grudniu
  2026 r.", item 17); not in Dz.U. as of 2026-12-17. `sankcje-ksef-ud477.md`, root CLAUDE.md and the
  dependent PL/EN/UK posts now say signed, awaiting publication.
- MF removed the "niezależne od MCU" wording from the test and Demo pages; the test-environment
  guides (PL/EN/UK) no longer state that production MCU permissions are unavailable in DEMO.

### MF guidance and documentation

- **Nowa Aplikacja Podatnika KSeF** (new AP): TEST since 16.12.2026 at
  https://nowa-ap-test.ksef.mf.gov.pl; DEMO planned 30.12.2026; „w wersji produkcyjnej będzie
  dostępna od 1 stycznia 2027 r.” (https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/). The
  old AP stays: „nie oznacza jednoczesnego zakończenia funkcjonowania dotychczasowej aplikacji”
  (https://www.podatki.gov.pl/aktualnosci/testowa-wersja-nowej-aplikacji-podatnika-ksef-juz-dostepna,
  16.12.2026). No DEMO/PROD host and no new manual published.
- **Test-login instruction v1.1** (16.12.2026, 15 pp.)
  https://ksef.podatki.gov.pl/media/l4wh2kel/instrukcja-uwierzytelnienia-testowego-w-nowej-aplikacji-podatnika-ksef.pdf
  (new section „Nowa Aplikacja Podatnika KSeF” on „Pliki do pobrania”): next version of the v1.0
  instruction (03.11.2025, `media/jxgjepcn`), rewritten for the new AP: tile „Logowanie testowe”,
  button „Zaloguj się”, mandatory statement on fictitious data, fingerprint as SHA-256 „skrót” with
  a „Generuj nowy certyfikat” button (v1.0: six-character identifier), Profil Zaufany chapter
  removed. v1.0 still linked from the old test-AP page and resolving (unchanged hash).
- **AP pages moved** (menu „Aplikacja Podatnika KSeF 2.0” → „Aplikacja Podatnika KSeF”):
  `/aplikacja-podatnika-ksef-20/` → `/aplikacja-podatnika-ksef/`, test and DEMO subpages likewise
  (old URLs 404). Removed or changed on these pages: „2.0” in names; tokens „(do 31 grudnia 2026
  r.)” → „z określoną datą obowiązywania tokena”; „XML, HTML lub PDF” → „XML lub PDF”; MCU
  independence paragraphs (test and DEMO pages) and 2025/2026 launch dates gone; hotline now
  „całodobowo”. ap-test, ap-demo, ap hosts unchanged (HTTP 200).
- Impact: briefs `srodowisko-testowe-ksef.md` (new section „Update 2026-12-17”, facts N1–N10, plus
  facts 6, 7, 25, verification, questions, sources, misconceptions, freshness),
  `kontekst-logowania-ksef.md` (fact 26 URL, new fact 26a, sources), `logowanie-ksef.md` (update
  note), `aplikacja-podatnika-ksef-pierwsza-faktura.md` (fact 19, freshness),
  `zwolniony-z-vat-ksef.md` (fact 15 URL). `sources.json`: `ksef-ap-test-version` URL moved; new
  page source `ksef-new-ap`; `ksef-downloads`, `ksef-ap-test-version`, `ksef-new-ap`, `sejm-eli-du`
  accepted with `--update`. Posts citing `/aplikacja-podatnika-ksef-20/` URLs (dead links) and the
  test-login wording: `srodowisko-testowe-ksef` guide (PL/EN/UK), `zwolniony-z-vat-ksef` (PL/EN/UK),
  `kontekst-logowania-ksef` (PL/EN/UK); test-login wording („Zaloguj uwierzytelnieniem testowym”,
  Profil Zaufany not on TEST) also in `pierwsza-faktura-fa3` (PL/EN/UK) — still accurate for the old
  AP TEST, not for the new one; not edited here. Validator: none.

---

## 2026-12-16 (targeted update: new Wykaz Podatników VAT addresses; `Last checked` not updated)

Verified live from a local run on 2026-12-16 (curl): the podatki.gov.pl notice, the new hosts and
the API documentation. Not a full weekly run.

### MF guidance and documentation

- **Old white-list hosts retired** (notice „Wygaszanie starych adresów Wykazu Podatników VAT”,
  11.12.2026): `wl-api.mf.gov.pl`, `wl-test.mf.gov.pl`, `plikplaski.mf.gov.pl` are being switched
  off; new service https://wykazpodatnikowvat.mf.gov.pl/ (API `/api`, test API
  https://wykazpodatnikowvat-test.mf.gov.pl/api, flat file `/plik-plaski`).
  https://www.podatki.gov.pl/aktualnosci/wygaszanie-starych-adresow-wykazu-podatnikow-vat-111226. On
  2026-12-16 `wl-api` and `wl-test` no longer resolved (DNS), `plikplaski` refused connections; the
  four new addresses return 200, and https://www.podatki.gov.pl/wykaz-podatnikow-vat-wyszukiwarka
  still redirects to the new service. API docs now version 1.6.2 (brief had 1.6.1), same endpoints;
  a live `check/nip` call returned `accountAssigned`, `requestDateTime`, `requestId`. Impact: brief
  `biala-lista-vat-przelew-15000-zl.md` (S10 and a dated note); posts
  `biala-lista-vat-przelew-15000-zl` (PL/EN/UK): API source URL in frontmatter and the body
  `<Source>`, prose unchanged. Fake-invoice posts and `faktury-scamowe.md` /
  `falszywe-faktury-ksef.md` cite only the podatki.gov.pl search URL, which still works: none.
  Validator: none.

---

## 2026-10-07 → 2026-12-14 (full run of the MF downloads page, FAQ, law and CIRFMF; `Last checked` updated)

All official hosts reachable from a local machine (curl, pdftotext, `gh api`, api.sejm.gov.pl).
Scope of this entry: MF downloads page (except Podręcznik cz. I, II, IV and the AP manual, handled
in a parallel run), FAQ pages, portal news, law, CIRFMF.

### Law

- **UD477** (druk 3245): still „Ustawę przekazano Prezydentowi do podpisu” (2026-11-27); not on the
  President's December list (page of 2026-12-11), not vetoed, not in Dz.U. (ELI to poz. 1661,
  2026-12-10). Not law. The 21-day signature period ends about 2026-12-18. Impact: root `CLAUDE.md`
  unchanged; brief `sankcje-ksef-ud477.md` (live check added).
- **New VAT-Act amendments since 2026-10-07:** Dz.U. 2026 poz. 1446 (act of 8.10.2026: export,
  import art. 33a/33b, art. 41, 138i) and poz. 1509 (act of 22.10.2026: art. 2, 7a, 19a, 22a, 28k,
  109 ust. 11b–11e, 145o; mostly from 2027-01-01 / 2028-07-01). Neither touches art. 106a–106s, 108g
  or 145m/145n. Impact: none for KSeF briefs.
- **Token regulation draft RCL 12416152:** unchanged (stages 2–4 dated 27-10-2026); KSeF regulation
  still amended only by Dz.U. 2026 poz. 169. Impact: `rozporzadzenie-ksef-i-tokeny.md` (re-check
  line).
- **JPK_VAT markers, Tier 1, first extracted:** Dz.U. 2025 poz. 1800 (regulation of 12.12.2025): OFF
  (art. 106nf ust. 1, no KSeF number on the filing day), BFK (electronic or paper invoice), DI
  (dowód inny niż faktura); załącznik cz. II pkt 15: DI and later correction for offline24 / 106nh
  invoices „udostępniana nabywcy w sposób inny niż przy użyciu Krajowego Systemu e-Faktur”. Impact:
  new brief `jpk-vat-znaczniki-ksef.md`.

### MF guidance and documentation

- **JPK_VAT marker guide v1.1** (2026-07-30, never processed): full sales/purchase case lists for
  NrKSeF, OFF, BFK, DI; v1.1 removed BFK for import of goods (art. 33a). FAQ „Najczęstsze pytania”
  pyt. 9 (2026-04-29) still lists that case (contradiction logged in the brief). Impact: new brief
  `jpk-vat-znaczniki-ksef.md`; `awaria-ksef-offline.md` fact 7 verified (correct but incomplete: OFF
  for tryb awaryjny and the correction condition were missing); pointers in
  `faktura-poza-ksef-odliczenie-vat.md` (25), `numer-ksef-gdzie-znalezc.md` (21),
  `korekta-faktury-spoza-ksef-2027.md` (22). Posts: guide `awaria-ksef-offline` (PL/EN/UK l. 88)
  matches the sources except the DI-correction condition.
- **Podręcznik KSeF 2.0 cz. III, file 06.11.2026** (cover „październik 2026”): change log lists only
  chapter 6 (identyfikator zbiorczy). New: 2–500 invoices per identifier (more on request), 50 in
  Aplikacja Podatnika, max 132 identifiers per invoice per context, optional
  amount/currency/description (512 chars), permission „obsługa identyfikatorów zbiorczych” from
  draft RCL 12416152. The 06.08.2026 file is gone (404). Impact: `numer-ksef-w-przelewie.md` (update
  section); post `numer-ksef-w-przelewie` (PL/EN l. 67, „limit not stated”) is outdated.
- **FAQ KSeF 2.0 modified 2026-11-10** (vs 2026-09-11): new section on payments with KSeF number /
  identifier (25 Q&A, also published as page „Identyfikator zbiorczy”, 2026-12-10), incl. „nie jest
  planowane odroczenie” of art. 108g; general pyt. 24–25; invoicing pyt. 46–50 (optional fields, no
  „do zera” correction for missing optional data, no duty to send XML/visualisation in parallel to a
  NIP buyer); offline pyt. 11. „Numer KSeF i zbiorczy identyfikator” modified 2026-11-10. Impact:
  `numer-ksef-w-przelewie.md`.
- **New page „Dobre praktyki w KSeF” (2026-12-10):** corrective invoices („do zera” also for wrong
  currency; differences not 0,00; non-amount correction P_15 = 0,00 without P_13/P_14), no notes,
  templates. Impact: `faktura-korygujaca-ksef.md` (update section).
- **FA_RR(1) information sheet „listopad 2026”** (2026-11-16, never processed): consistent with the
  VAT RR brief except Tabela 2 s. 8 „wersjaSchemy: 1-0E” vs XSD 14189 fixed „1-1E”. Impact:
  `faktura-vat-rr-ksef.md` (update section).
- **Mobile app manual 2026-10-29 (v2.4.0):** already read in `aplikacja-mobilna-ksef.md` (local
  verification 2026-11-11); recorded in WATCHLIST now.
- **Unchanged:** FA(3) information sheet PL (2026-08-26, 173 pp.) and EN (174 pp.); Tabela trybów
  24.02.2026; UPO graphic v01/2026; collective identifier graphic (file 09.11.2026, content as in
  `numer-ksef-w-przelewie.md` fact 6); „Najczęstsze pytania” 29.04.2026; legal-basis page
  29.05.2026. Technical notices since 2026-10-07: 13.10 (download outage, already in
  `awaria-ksef-offline.md`), 18.11 (TEST/DEMO certificate service maintenance 19.11). Never
  referenced in the repo but older than the baseline: graphic „elementy numeru KSeF” (2025-11-05),
  QR graphics (2025-10-02), NGO manual v1.0 (2026-02-19), „KSeF w pigułce” (2026-01-15), leaflets
  (January 2026), Środy z KSeF modules, sample FA(3) files ZIP.

### Technical (API/schemas/GitHub)

- ksef-api: no version after 2.11.0; 2026-12-07 commits add a `pattern` for the `rev2` token string
  to the 2.11.0 entry and clarify CSR text. No other CIRFMF repo changed after 2026-12-03. Impact:
  `api-ksef-zmiany-cirfmf.md`; validator: none.

---

## 2026-12-03 → 2026-12-07 (partial run, GitHub only; `Last checked` not updated)

Official hosts were unreachable (proxy refused CONNECT with HTTP 403 from the shell; WebFetch could
not resolve them): ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl,
dziennikustaw.gov.pl, isap.sejm.gov.pl, www.sejm.gov.pl, www.gov.pl, eureka.mf.gov.pl, crd.gov.pl
(`pnpm update-schemas`: every download `fetch failed`, bundled schemas kept). Law, MF guidance and
schemas were not checked; this is not a "no changes" entry. UD477 (President's signature, Dz.U.) and
the token regulation draft RCL 12416152 remain unverified since 2026-12-03. CIRFMF issues were not
readable (GitHub API refused for unattached repos); git history was read.

Local verification 2026-12-07: csharp 2.11.0 release notes fetched live and confirmed. UD477:
api.sejm.gov.pl process 3245 still ends at „Ustawę przekazano Prezydentowi do podpisu” (2026-11-27);
the act is not in Dz.U. 2026 up to poz. 1618 (promulgated 2026-12-04). Still not law.

### Technical (API/schemas/GitHub)

- ksef-client-csharp **2.11.0** (commit 2026-12-03, tracks API 2.11.0): context-restricted
  certificates, `/internal-ids`, `GET /tokens/limits`, invoice download with `x-ms-meta-*` headers;
  `[Obsolete]` removed from the old token methods until `/tokens/rev2` reaches production.
  https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md. Impact: briefs
  `api-ksef-zmiany-cirfmf.md` (fact 11), `tokeny-ksef-po-2026.md` (fact 17(f)); posts: none;
  validator: none.
- ksef-api: no commits after 2026-12-02 (2.11.0, already recorded). ksef-client-java (3.0.30,
  2026-11-10), ksef-pdf-generator (1.1.48, 2026-11-06), ksef-schematy (2026-05-11), ksef-latarnia
  (2026-01-23): no new commits. Impact: none.

---

## 2026-12-03 (local verification of the 2026-11-30 run; `Last checked` not updated)

Verified live: api.sejm.gov.pl process 3245 and ELI, legislacja.gov.pl, CIRFMF/ksef-api changelog,
git history and issues #718, #885.

- **UD477**: Senate made no amendments (2026-11-26, „nie wniósł poprawek”); act sent to the
  President 2026-11-27. No signature recorded and not in Dz.U. 2026 as of 2026-12-03 (ELI). Not law.
  Impact: root `CLAUDE.md`, WATCHLIST, brief `sankcje-ksef-ud477.md`.
- **Token regulation draft RCL 12416152**: still at uzgodnienia/konsultacje/opiniowanie (last
  modified 27-10-2026); no amendment to poz. 1815 in Dz.U. Impact: none.
- ksef-api 2.10.1 headers renamed on 2026-12-01 (commit 693ec56): `x-ms-meta-acquisition-date`,
  `x-ms-meta-permanent-storage-date`, new `x-ms-meta-hash`. Corrected below and in both briefs.
- ksef-api **2.11.0** (2026-12-02; TEST 02.12, DEMO 08.12, PROD 10.12.2026): KSeF certificates
  restrictable to one context (DEMO 30.12.2026, PROD 01.01.2027, „ze względu na obowiązujące
  rozporządzenie”), `/internal-ids` management, seal authentication to own `InternalId`, GET
  `/tokens/limits`. Impact: brief `api-ksef-zmiany-cirfmf.md`; validator: none.
- #718 (strict XML): no new MF comment since 2026-06-24. #885: open; MF (2026-12-03) says GET
  `/tokens/rev2` lists tokens of both revisions.

---

## 2026-11-23 → 2026-11-30 (partial run, GitHub only; `Last checked` not updated)

Official hosts were unreachable again (proxy refused CONNECT with HTTP 403): ksef.podatki.gov.pl,
api.sejm.gov.pl, legislacja.rcl.gov.pl, dziennikustaw.gov.pl, www.gov.pl, isap.sejm.gov.pl,
www.sejm.gov.pl; eureka.mf.gov.pl, www.podatki.gov.pl and crd.gov.pl did not connect
(`pnpm update-schemas`: every download `fetch failed`, bundled schemas kept). Law, MF guidance and
schemas were not checked; this is not a "no changes" entry. The UD477 Senate vote (69th sitting,
25–26.11.2026) and the token regulation draft (RCL 12416152) remain unverified. CIRFMF issues were
not readable (GitHub API refused for repos not attached); git history was read.

### Technical (API/schemas/GitHub)

- ksef-api **2.10.1** (TEST 25.11, DEMO 26.11, PROD 01.12.2026): `rev2` token endpoints on DEMO
  30.12.2026 and PROD 01.01.2027 „ze względu na obowiązujące rozporządzenie”; GET
  `/invoices/ksef/{ksefNumber}` returns `x-ms-meta-acquisition-date`,
  `x-ms-meta-permanent-storage-date` and `x-ms-meta-hash` headers (names as of 2026-12-01);
  `collectiveIdentifierNumbers` 1–10 items in OpenAPI; token endpoint descriptions/examples edited
  (2026-11-24, no value changes). https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md.
  Impact: briefs `tokeny-ksef-po-2026.md` (fact 18), `api-ksef-zmiany-cirfmf.md` (fact 12),
  WATCHLIST, root `CLAUDE.md` token bullet; posts: blog/tokeny-ksef-po-2026 flagged in the backlog;
  validator: none.
- ksef-client-java, ksef-client-csharp, ksef-pdf-generator, ksef-schematy, ksef-latarnia: no commits
  since 2026-11-23 (newest: csharp 2.10.0 of 2026-11-18, java 3.0.30 of 2026-11-10, pdf 1.1.48 of
  2026-11-06). Impact: none.

---

## 2026-11-23 (targeted update: KSeF API 2.10.0 tokens, UD477 status; `Last checked` not updated)

Verified live from a local run on 2026-11-23: ksef-api `api-changelog.md` and `open-api.json`, issue
#885, ksef-client-csharp `RELEASE_NOTES.md`, RCL 12416152, ELI `DU/2025/1815`, the Sejm API for druk
3245 and senat.gov.pl. Not a full weekly run.

### Technical (API/schemas/GitHub)

- ksef-api **2.10.0** (TEST 16.11.2026, DEMO/PROD „-”): `POST`/`GET /tokens/rev2`,
  `GET /tokens/rev2/{referenceNumber}` with validity period (default 90 days, max 365), approval
  `POST /tokens/{referenceNumber}/approve` (24 h), 100 tokens per context; old token endpoints
  deprecated, withdrawn 30.09.2027; `26004` on token revocation; TEST-only `expire-approval`; old
  `GET /auth/{referenceNumber}` and `/auth/sessions` kept until 15.06.2027 with
  `authenticationMethod` (the announced 2026-11-16 removal is cancelled), `rev2` versions use
  `authenticationMethodInfo`; `Deprecation`/`Sunset` headers, `410 Gone` after withdrawal; `21405`
  for an invalid KSeF number checksum in `GET /collective-identifiers/ksef/{ksefNumber}` (not a
  token change). https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md. Issue #885 still
  open, last maintainer comment 2026-11-16; a 2026-11-06 comment shows an `exp-YYYYMMDD` segment in
  tokens created in 2027. Impact: brief `tokeny-ksef-po-2026.md` (fact 17 added, freshness),
  `api-ksef-zmiany-cirfmf.md` (fact 8 `authenticationMethod`), WATCHLIST token row, root `CLAUDE.md`
  token bullet. Posts: none (the token post was already updated to 2.10.0 on 2026-11-23 in all
  locales; other token mentions are not made wrong by a TEST-only release). Validator: none.
- ksef-client-csharp **2.10.0** (commit 2026-11-18): `rev2` token and auth methods, old ones
  `[Obsolete]` (30.09.2027 / 15.06.2027):
  https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md. Impact: brief only.

### Law

- UD477 (Sejm druk 3245): passed by the Sejm 2026-11-06 without amendments (amendments 1-2 rejected,
  final vote 437/1/1), https://api.sejm.gov.pl/sejm/term10/processes/3245. Senate druk 922, on the
  agenda of the 69th Senate sitting (25–26.11.2026), not yet voted as of 2026-11-23,
  https://www.senat.gov.pl/prace/posiedzenia/. Not law. Impact: WATCHLIST UD477 rows.
- Token regulation draft RCL 12416152: still „otwarty”, last modified 27-10-2026, no stage past
  consultation; ELI `DU/2025/1815` still lists only `DU/2026/169`. Impact: none.

---

## 2026-11-09 → 2026-11-16 (partial run, GitHub only; `Last checked` not updated)

Official hosts were unreachable from the run environment for the fourth run in a row (proxy refused
CONNECT with HTTP 403): ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl,
dziennikustaw.gov.pl, isap.sejm.gov.pl, www.sejm.gov.pl, www.gov.pl, www.podatki.gov.pl,
eureka.mf.gov.pl, crd.gov.pl, api.nbp.pl. Law, MF guidance and schemas were not checked; this is not
a "no changes" entry. The UD477 Senate stage and the token regulation draft (RCL 12416152) remain
unverified. The GitHub REST API for CIRFMF repos was also refused this run (repos not attached to
the session), so issues (#718, #885 comments to 2026-11-20) were not read; only git history was.
Open issue: https://github.com/ksefuj/ksefuj/issues/127.

### Technical (API/schemas/GitHub)

- ksef-client-java 3.0.30 (2026-11-10, API 2.9.0): `CollectiveIdentifierManage` permission enum
  value, `ownerPermissions` in personal-grants query, `ResponseHeaderObserver` for per-call
  `X-System-Warning` capture: https://github.com/CIRFMF/ksef-client-java/blob/main/RELEASE_NOTES.md.
  Impact: brief `api-ksef-zmiany-cirfmf.md`; posts none; validator none.
- ksef-client-csharp 2.9.0.1 (2026-11-09): dependency and vulnerability updates only:
  https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md. Impact: brief only.
- ksef-api / ksef-docs (HEAD `ce3670e`, 2.9.0 of 2026-10-14), ksef-pdf-generator (1.1.48),
  ksef-schematy (`cd826b8`, 2026-05-11), ksef-latarnia (`b3d8196`, 2026-01-23): no commits since the
  2026-11-09 run at the time of this run. Impact: none.
- **Added in local verification 2026-11-23, NOT yet processed:** later on 2026-11-16 (commits 16:15
  UTC) ksef-api released **2.10.0** (TEST 16.11.2026, DEMO/PROD not yet): `rev2` token endpoints
  with validity period and approval (`POST /tokens/{referenceNumber}/approve`), old token endpoints
  deprecated and withdrawn 30.09.2027; `GET /auth/rev2/...` and `/auth/sessions/rev2`, old ones kept
  until 15.06.2027 (the announced 2026-11-16 removal of `authenticationMethod` will not happen);
  `Deprecation`/`Sunset` headers, `410 Gone` after withdrawal. ksef-client-csharp 2.10.0 followed on
  2026-11-18. https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md. Next run: update this
  brief and `tokeny-ksef-po-2026.md`.
- `pnpm update-schemas`: crd.gov.pl unreachable, every download `fetch failed`, script fell back to
  bundled files (and still printed "All schemas are up to date"); schemas not verified.

---

## 2026-10-19 → 2026-11-09 (partial run, GitHub only; `Last checked` not updated)

Official hosts were unreachable from the run environment again (proxy refused CONNECT with HTTP
403): ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl, dziennikustaw.gov.pl,
isap.sejm.gov.pl, www.sejm.gov.pl, www.senat.gov.pl, www.gov.pl, eureka.mf.gov.pl, crd.gov.pl. Law,
MF guidance and schemas were not checked by this run; this is not a "no changes" entry. (The Sejm
vote on UD477 of 2026-11-06 was recorded separately in `sankcje-ksef-ud477.md` on 2026-11-07.) Open
issue: https://github.com/ksefuj/ksefuj/issues/127.

### Technical (API/schemas/GitHub)

- Draft of new KSeF token rules published for discussion by the API team (2026-11-06, comments to
  2026-11-20): `rev2` endpoints from 2027-01-01, validity default 90 days / max 365, approval of
  tokens requested after a token login, 100 tokens per context, old-endpoint tokens valid 90 days
  from 2027-01-01, pre-2027 tokens valid to 2027-11-30, old endpoints withdrawn 2027-09-30:
  https://github.com/CIRFMF/ksef-api/issues/885. Issues #834 and #461 closed the same day. Impact:
  briefs `tokeny-ksef-po-2026.md`, `rozporzadzenie-ksef-i-tokeny.md`, `api-ksef-zmiany-cirfmf.md`;
  posts `tokeny-ksef-po-2026` (backlog UPDATE); validator none.
- ksef-pdf-generator 1.1.48 (changelog 2026-11-06): PDF `Producer`/`Creator` metadata, watermark on
  PEF invoices and UPO: https://github.com/CIRFMF/ksef-pdf-generator/blob/main/changelog.md. Impact:
  brief only.
- ksef-api / ksef-docs (HEAD `ce3670e`, 2.9.0 of 2026-10-14), ksef-client-csharp (2.9.0),
  ksef-client-java (3.0.29), ksef-schematy, ksef-latarnia: no commits or releases since the
  2026-10-19 run. Impact: none.
- `pnpm update-schemas`: crd.gov.pl unreachable, every download `fetch failed`, script fell back to
  bundled files (and still printed "All schemas are up to date"); schemas not verified.

---

## 2026-10-07 → 2026-10-19 (partial run, GitHub only; `Last checked` not updated)

Official hosts were unreachable from the run environment (proxy refused CONNECT with HTTP 403):
ksef.podatki.gov.pl, api.sejm.gov.pl, legislacja.rcl.gov.pl, www.gov.pl, dziennikustaw.gov.pl,
isap.sejm.gov.pl, eureka.mf.gov.pl, www.sejm.gov.pl, crd.gov.pl. Law, MF guidance and schemas were
not checked; this is not a "no changes" entry. Open issue:
https://github.com/ksefuj/ksefuj/issues/127.

### Technical (API/schemas/GitHub)

- ksef-api 2.9.0 (PROD 2026-10-15): `OwnerPermissionScope` in POST
  /permissions/query/personal/grants; error 21001 documented in OpenAPI (code existed before):
  https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md. Impact: brief
  `api-ksef-zmiany-cirfmf.md`; posts none; validator none.
- ksef-client-csharp 2.9.0 (2026-10-14), return type change for personal permission search:
  https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md. Impact: brief only.
- ksef-pdf-generator 1.1.46 (2026-10-14), visualisation fixes (number formatting, decimal
  separators, rounding): https://github.com/CIRFMF/ksef-pdf-generator/blob/main/changelog.md.
  Impact: brief only.
- `faktury/weryfikacja-faktury.md` (strict XML rules, PROD 2026-10-19): no commits since 2026-09-22.
  ksef-client-java (last 3.0.29, 2026-09-25), ksef-schematy, ksef-latarnia: no commits since
  2026-10-07. Impact: none.
- `pnpm update-schemas`: crd.gov.pl unreachable, script fell back to bundled files; schemas not
  verified.

---

## 2026-04-01 → 2026-10-07 (catch-up run, checked 2026-10-07)

### Law in force

- No KSeF-relevant statute or regulation entered into force in the period beyond the VAT Act
  consolidated text, Dz.U. 2026 poz. 1263 (https://api.sejm.gov.pl/eli/acts/DU/2026/1263): art.
  106ni penalty from 2027-01-01; art. 145m (10 000 zł) and art. 145n (cash registers) until
  2026-12-31; art. 113 threshold 240 000 zł. Impact: briefs, posts (see PR CONTENT IMPACT).
- Dz.U. 2026 poz. 1270 (act of 2026-09-04, mostly in force 2027-01-01): not KSeF (adds art. 113 ust.
  1a, admin relief). https://api.sejm.gov.pl/eli/acts/DU/2026/1270. Impact: none.
- Regulation Dz.U. 2026 poz. 169 (2026-02-13) changed §13 ust. 1 pkt 2 and §15 pkt 2 dates of Dz.U.
  2025 poz. 1815: https://api.sejm.gov.pl/eli/acts/DU/2026/169. Impact: brief
  `rozporzadzenie-ksef-i-tokeny.md`.

### Drafts in progress

- UD477 (draft 2026-09-22; uzgodnienia/konsultacje 2026-09-23, comments to 2026-09-30; planned in
  force 2026-12-31): art. 106ni ust. 1–3, 5–7 from 2028-01-01, art. 145e reverse charge to
  2030-06-30. https://legislacja.rcl.gov.pl/projekt/12414954. Impact: new brief
  `sankcje-ksef-ud477.md`, posts, validator none.
- MF announcement 2026-09-16, penalties deferred to end of 2027:
  https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r.
  Impact: briefs, posts.
- Amending regulation to keep KSeF tokens: announced (MF consultation summary 2026-06-11), no draft
  found yet.
  https://ksef.podatki.gov.pl/wyjasnienia/pierwsze-konsultacje-po-czesciowym-wdrozeniu-ksef-podsumowanie.
  Impact: brief `rozporzadzenie-ksef-i-tokeny.md`, `certyfikaty-tokeny.md`, posts.

### MF guidance & docs

- FAQ "Najczęstsze pytania" (2026-04-15, modified 2026-04-29), 25 Q&A (deduction kept, formal
  defect, no 2026 sanctions, limit counting):
  https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/. Impact: brief
  `mf-faq-podreczniki-2026.md`, posts.
- FAQ KSeF 2.0 (modified 2026-09-11): Q10 VAT-exempt taxpayers are in KSeF; art. 108g / 108a ust. 3
  pkt 3 from 2027-01-01: https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20. Impact: briefs
  `ksef-dla-jdg.md`, `limit-10000-zl.md` corrected; posts.
- Podręcznik KSeF 2.0 cz. I–IV and AP manual re-issued 2026-08-06, mobile app manual 2026-08-31:
  https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/. Impact: briefs (cz. II note), none
  otherwise.
- FA(3) broszura (Aug 2026 file, 173 pp.) vs repo conversion (March 2026, 174 pp.), no changelog
  entry:
  https://ksef.podatki.gov.pl/media/nuclnu0w/broszura-informacyjna-dotyczaca-struktury-logicznej-fa-3.pdf
  Diff done 2026-10-08: no content changes, see `briefs/broszura-fa3-wydania.md`. Impact: none.
- Technical notices (Profil Zaufany outages May 2026, node certificate change 2026-07-03, AP prod
  difficulties 2026-09-25): https://ksef.podatki.gov.pl/komunikaty-techniczne/. Impact: none.
- Legal-basis page modified 2026-05-29:
  https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/.
  Impact: none (consistent).

### Technical (API/schemas/GitHub)

- FA(3) XSD and 3 dependent XSDs on crd.gov.pl: identical to bundled files (`pnpm update-schemas`
  reported no changes). Impact: none.
- ksef-api 2.4.0 to 2.8.1 (strict XML validation, PROD enforcement 2026-10-19; 410 Gone;
  publicKeyId; TarGz; collective identifiers; 100-day date range; new limit groups; error 21184):
  https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md. Impact: brief
  `api-ksef-zmiany-cirfmf.md`, posts, validator (XML-level rules possible).
- Issue #834, tokens issued by 2026-12-31 valid to 2027-11-30 (maintainer):
  https://github.com/CIRFMF/ksef-api/issues/834. Impact: briefs, posts.
- Issue #875, `authenticationMethod` removal via new operation revision, 12-month transition:
  https://github.com/CIRFMF/ksef-api/issues/875. Impact: brief only.
- ksef-docs merged into ksef-api; SDK releases (C# 2.6.0–2.8.1, Java 3.0.24–3.0.29, pdf-generator
  1.1.40): https://github.com/CIRFMF/ksef-pdf-generator. Impact: none.
