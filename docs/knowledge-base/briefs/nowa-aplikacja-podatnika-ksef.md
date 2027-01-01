# Research Brief: Nowa Aplikacja Podatnika KSeF

**Requested by:** Orchestrator **Date:** 2026-12-22 **For content:** PL blog post, slug
`nowa-aplikacja-podatnika-ksef` **Persona:** Ania (JDG, a few invoices a month in MF's free
Aplikacja Podatnika KSeF)

**Target query:** „nowa aplikacja podatnika KSeF”

**Reader's question:** „MF wypuszcza Nową Aplikację Podatnika KSeF. Co się zmienia od 1 stycznia
2027 r. i czy muszę na nią przechodzić?”

**Answer in two sentences:** Nowa Aplikacja Podatnika KSeF to „kolejna odsłona” darmowej aplikacji
MF do wystawiania, odbierania i przeglądania faktur w KSeF 2.0: wersja testowa działa od 16.12.2026,
wersja przedprodukcyjna (Demo) od 30.12.2026 (https://nowa-ap-demo.ksef.mf.gov.pl), a wersja
produkcyjna od 1.01.2027 pod adresem **https://nowa-ap.ksef.mf.gov.pl** („Od 1 stycznia 2027 r.
udostępniamy Nową Aplikację Podatnika KSeF w wersji produkcyjnej.”,
https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/, zmodyfikowano 31.12.2026; Podręcznik
użytkownika Nowej Aplikacji Podatnika KSeF v1.0, pkt 4, s. 16; update 2027-01-01). Nie trzeba
przechodzić od razu: MF pisze, że udostępnienie nowej aplikacji „nie oznacza jednoczesnego
zakończenia funkcjonowania dotychczasowej aplikacji”, a przejście jest „realizowane stopniowo”
(podatki.gov.pl, 16.12.2026); stara aplikacja (https://ap.ksef.mf.gov.pl) działa i dostała nową
edycję podręcznika 1.01.2027, a żadne źródło nie podaje daty jej wyłączenia (sprawdzone 2027-01-01).

**What changes the answer:**

- **An end date for the old AP.** None announced as of 2027-01-01 (facts 6, 38). If MF publishes
  one, "nie musisz przechodzić" gets a deadline.
- ~~**Slippage of PROD (1.01.2027).**~~ Resolved 2027-01-01: MF writes „udostępniamy” for PROD and
  links https://nowa-ap.ksef.mf.gov.pl (facts 28–30). DEMO likewise since 30.12.2026 (facts 23–25).
- **1 January 2027 is a separate change.** From that day art. 145m (paper/PDF invoices up to 10 000
  zł a month) no longer applies, so Ania's B2B invoices must go through KSeF in some tool (fact 17).
  That obligation does not depend on which AP she uses.
- **Tokens.** If Ania logs in with a KSeF token (rare for AP users), token rules change around
  1.01.2027 independently of the new AP (facts 13–15).

**Method and provenance.** Built only from the KB. Official hosts were blocked from this environment
on 2026-12-22 (one attempt: ksef.podatki.gov.pl → proxy 403). Underlying facts were read live on
2026-12-17 (MF pages, news, instruction PDF) and the new-AP DEMO date re-checked live on 2026-12-21
(`CHANGELOG.md`). Main KB sources: `sources-text/ksef-new-ap.txt` (text snapshot of the new-AP page,
published and modified 16.12.2026), `briefs/srodowisko-testowe-ksef.md` („Update 2026-12-17”, facts
N1–N10), `CHANGELOG.md` (2026-12-17 and 2026-12-17→21 entries), `WATCHLIST.md`. **Update
2027-01-01:** read live from a local machine: the new-AP page, the downloads page, both AP manuals
of 1.01.2027 (PDF text via `pdftotext -layout`, screenshots spot-checked), the old-AP pages, the six
AP hosts (HTTP status), komunikaty techniczne and podatki.gov.pl Aktualności (section I).

## Key Facts (ready to use)

### A. What it is

1. **MF definition.** „Nowa Aplikacja Podatnika KSeF to kolejna odsłona Aplikacji Podatnika KSeF.
   Nowa Aplikacja Podatnika KSeF jest udostępniana przez Ministerstwo Finansów jako bezpłatne
   narzędzie umożliwiające wystawianie, odbieranie oraz przeglądanie faktur zgodnych z wymogami
   Krajowego Systemu e-Faktur 2.0 (KSeF 2.0).” —
   https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ (KB snapshot
   `sources-text/ksef-new-ap.txt` l. 4). Tier 3. Confidence: HIGH. Ania: yes. Note: it is a new
   version of the app for KSeF 2.0, not a new KSeF.
2. **Audience and positioning.** „Może stanowić pełnoprawną alternatywę dla dowolnego komercyjnego
   programu do fakturowania, który integruje się z API KSeF 2.0.” „Aplikacja jest przeznaczona dla
   podatników, jednostek sektora finansów publicznych, członków grup VAT oraz wszystkich podmiotów
   korzystających z KSeF 2.0.” — same page (snapshot l. 5–6). Tier 3. HIGH. Ania: yes. Portal
   wording for the two apps: „Aplikacja Podatnika KSeF to dotychczas obowiązująca wersja aplikacji.
   Nowa wersja Aplikacji Podatnika KSeF to udoskonalona wersja aplikacji w nowej odsłonie
   zawierająca zmiany funkcjonalne i wizualne oraz zgłaszane prze użytkowników postulaty.” (sic,
   „prze”) — https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-1/ (16.12.2026; per
   `srodowisko-testowe-ksef.md` „Update 2026-12-17”). Tier 3. HIGH.

### B. Dates and addresses

3. **TEST 16.12.2026, DEMO planned 30.12.2026, PROD from 1.01.2027.** „Od 16 grudnia 2026 r.
   udostępniamy Nową Aplikację Podatnika KSeF w wersji testowej.” „Od 30 grudnia 2026 r. planujemy
   udostępnienie Nowej Aplikacji Podatnika KSeF w wersji przedprodukcyjnej (Demo).” „Nowa Aplikacja
   Podatnika KSeF w wersji produkcyjnej będzie dostępna od 1 stycznia 2027 r.” —
   https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ (snapshot l. 29–31; DEMO wording
   unchanged when re-checked live 2026-12-21, `CHANGELOG.md`). Tier 3. Confidence: HIGH (TEST,
   done), MEDIUM (DEMO, „planujemy”), HIGH wording / future date (PROD). Ania: yes. **SUPERSEDED for
   DEMO 2026-12-31** (read live; page „Zmodyfikowano: 30.12.2026”): „Od 30 grudnia 2026 r.
   udostępniamy Nową Aplikację Podatnika KSeF w wersji przedprodukcyjnej (Demo).” PROD sentence
   unchanged: „Nowa Aplikacja Podatnika KSeF w wersji produkcyjnej będzie dostępna od 1 stycznia
   2027 r.” New paragraph and link: „Jeśli chcesz przetestować Nową Aplikację Podatnika KSeF
   udostępniamy wersję przedprodukcyjną (Demo), która pozwala sprawdzić poprawność integracji
   systemów i przesyłania faktur przed uruchomieniem jej w środowisku produkcyjnym.” → „Przejdź do
   Nowej Aplikacji Podatnika KSeF wersja przedprodukcyjna (Demo)” (links the DEMO subpage, fact 23).
   Confidence: HIGH (DEMO, stated as available), HIGH wording / future date (PROD). **SUPERSEDED for
   PROD 2027-01-01** (read live; page „Zmodyfikowano: 31.12.2026”): „Od 1 stycznia 2027 r.
   udostępniamy Nową Aplikację Podatnika KSeF w wersji produkcyjnej.” (list at the top and the dates
   paragraph). Confidence: HIGH. Fact 28.
4. **TEST address: https://nowa-ap-test.ksef.mf.gov.pl** (link „Przejdź do Nowej Aplikacji Podatnika
   KSeF - wersja testowa” on
   https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-testowa/;
   HTTP 200 on 2026-12-17). — `srodowisko-testowe-ksef.md` N2. Tier 3. HIGH. Ania: yes.
5. **DEMO and PROD addresses of the new AP: NOT PUBLISHED.** No MF page or document in the KB states
   them (checked 2026-12-17; DEMO page text re-checked 2026-12-21). Do not write or guess a host
   (e.g. do not infer `nowa-ap.ksef.mf.gov.pl` or `nowa-ap-demo.ksef.mf.gov.pl`). —
   `srodowisko-testowe-ksef.md` N2; `WATCHLIST.md` row „KSeF portal: Nowa Aplikacja Podatnika”.
   Confidence: HIGH (absence as of 2026-12-21). Ania: yes (tell her to go via the MF page).
   **SUPERSEDED for DEMO 2026-12-31:** the DEMO address is now published:
   **https://nowa-ap-demo.ksef.mf.gov.pl** (link „Przejdź do Nowej Aplikacji Podatnika KSeF - wersja
   przedprodukcyjna (Demo)” on
   https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-przedprodukcyjna-demo/;
   host answered HTTP 200 with the „Krajowy System e-Faktur” web-app shell on 2026-12-31). Tier 3.
   HIGH. **PROD address of the new AP: still NOT PUBLISHED** (no MF page names it as of 2026-12-31;
   do not infer `nowa-ap.ksef.mf.gov.pl`). **SUPERSEDED 2027-01-01:** PROD address published:
   **https://nowa-ap.ksef.mf.gov.pl** (button „Przejdź do Nowej Aplikacji Podatnika KSeF wersja
   produkcyjna” on https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/; the new-AP manual
   v1.0, pkt 4, s. 16: „należy w pasku adresu przeglądarki internetowej wprowadzić adres:
   https://nowa-ap.ksef.mf.gov.pl”). HTTP 200 with the „Krajowy System e-Faktur” web-app shell on
   2027-01-01 (no maintenance placeholder). Tier 2/3. HIGH. Fact 28.

### C. Old app keeps running

6. **No switch-off, gradual transition.** „Udostępnienie nowej Aplikacji Podatnika KSeF nie oznacza
   jednoczesnego zakończenia funkcjonowania dotychczasowej aplikacji. Proces przechodzenia na nowe
   rozwiązanie jest realizowany stopniowo.” — podatki.gov.pl news „Testowa wersja nowej Aplikacji
   Podatnika KSeF już dostępna” (16.12.2026),
   https://www.podatki.gov.pl/aktualnosci/testowa-wersja-nowej-aplikacji-podatnika-ksef-juz-dostepna
   (`srodowisko-testowe-ksef.md` N3). Tier 3. HIGH. Ania: yes, the core answer. **No end date for
   the old AP in any source read.**
7. **The new AP points back to the old one.** The new AP's TEST login screen shows a banner
   „Poprzednia wersja Aplikacji Podatnika KSeF jest nadal dostępna” with a button „Przejdź do
   poprzedniej wersji aplikacji” — Instrukcja uwierzytelnienia testowego w Nowej Aplikacji Podatnika
   KSeF v1.1, screenshots pp. 5 and 8 (N3). The old AP hosts are still linked from MF pages and
   answered HTTP 200 on 2026-12-17: PROD https://ap.ksef.mf.gov.pl/, TEST
   https://ap-test.ksef.mf.gov.pl/web/, DEMO https://ap-demo.ksef.mf.gov.pl/. Tier 2 (instruction) /
   Tier 3 (pages). HIGH. Ania: yes. Whether the banner also appears in the new AP PROD: NOT FOUND.
   Update 2027-01-01: all six hosts (old and new AP, PROD/TEST/DEMO) answered HTTP 200; the new-AP
   manual v1.0 neither mentions the banner nor the old app (fact 38).
8. **MF page about the old AP moved.** `https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-20/`
   returns 404 since 16.12.2026; now https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/ („2.0”
   dropped from names). — `srodowisko-testowe-ksef.md` „Update 2026-12-17” table. Tier 3. HIGH.
   Ania: marginal (old links in other articles break).

### D. Features and what is new

9. **Same functions as the old AP plus unspecified new ones.** „Nowa Aplikacja Podatnika KSeF
   zapewnia funkcjonalności dostępne w dotychczasowej wersji Aplikacji Podatnika KSeF, a dodatkowo
   oferuje nowe rozwiązania funkcjonalne i wizualne. Aplikacja częściowo uwzględnia postulaty
   zgłaszane przez przedsiębiorców. W kolejnych etapach Nowa Aplikacja Podatnika KSeF będzie
   systematycznie rozwijana.” — new-AP page (snapshot l. 27). Tier 3. HIGH (wording). **MF publishes
   no list of differences**; the feature bullets match those on the old-AP pages as updated on
   16.12.2026 (N4, N10). Ania: yes. Update 2027-01-01: still no MF list of differences, but the two
   manuals of 1.01.2027 can now be compared screen by screen (facts 34–37; Confidence HIGH for each
   documented difference, not for „what is new” overall).
10. **Feature list (verbatim, new-AP page, snapshot l. 7–26).** Tier 3. HIGH.
    - Obsługa faktur: „wystawianie, odbieranie i przeglądanie faktur oraz faktur korygujących
      zgodnych ze strukturą FA(3)”; „wystawianie, odbieranie i przeglądanie faktur VAT_RR oraz
      faktur VAT_RR korekta zgodnych z strukturą FA_RR(1)”; „wyszukiwanie i pobieranie wystawionych
      dokumentów w formatach XML lub PDF”; „wizualizacja i pobieranie faktur PEF”; „dostęp do faktur
      wystawionych w trybie offline, przesyłanych następnie do KSeF”; „obsługa kodów QR, w tym
      dostęp do faktury za pomocą kodu QR”.
    - Uprawnienia: „zarządzanie uprawnieniami użytkowników”; „obsługa jednostek zależnych (jednostki
      wewnętrzne, JST jednostki podrzędne, członkowie grup VAT)”; „obsługa identyfikatorów złożonych
      (model samofakturowania UE)”; „generowanie i obsługę tokenów z określoną datą obowiązywania
      tokena”; „obsługa anonimowego dostępu do faktury”.
    - Potwierdzenia: „pobieranie Urzędowego Poświadczenia Odbioru (UPO) dla pojedynczej lub wielu
      faktur”; „wyświetlanie historii sesji”; „wnioskowanie o certyfikaty w tym certyfikaty zawężone
      oraz pobieranie wydanych certyfikatów”.
    - „generowanie i obsługę zbiorczego identyfikatora płatności”.
11. **What changed on the old-AP pages the same day (16.12.2026)**, diff vs Wayback copies: tokens
    „(do 31 grudnia 2026 r.)” → „z określoną datą obowiązywania tokena”; downloads „XML, HTML lub
    PDF” → „XML lub PDF” (test and DEMO pages); added „certyfikaty zawężone” and „zbiorczego
    identyfikatora płatności”; hotline now „całodobowo”. — `srodowisko-testowe-ksef.md` N10. Tier 3.
    HIGH (diff of captured texts). So these items are not evidence of a new-AP-only feature.
12. **Offline: "access to", not "issue in".** The list says „dostęp do faktur wystawionych w trybie
    offline, przesyłanych następnie do KSeF”. For the old AP, MF FAQ Q11: „W Aplikacji Podatnika
    KSeF 2.0 wystawiamy jedynie faktury w trybie online.”
    (https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/, modified 2026-04-29, per
    `aplikacja-mobilna-ksef.md` fact 7). Whether the new AP can issue offline: NOT FOUND.
    Confidence: HIGH (wording), issuing offline unsettled. Update 2027-01-01: the new-AP manual v1.0
    does not describe offline issuing, QR codes or PEF visualisation at all („offline” appears only
    in the glossary entry „Certyfikat KSeF”, s. 7–8); still NOT FOUND.

### E. Tokens (only for Ania if she uses one)

13. **Regulation in force still ends tokens on 31.12.2026** (Dz.U. 2025 poz. 1815 § 13 ust. 1 pkt 1,
    https://api.sejm.gov.pl/eli/acts/DU/2025/1815); amending regulation (RCL 12416152, draft of
    7.12.2026) not published as of 2026-12-21. — `rozporzadzenie-ksef-i-tokeny.md` facts 1–2, 7,
    „Re-checked live 2026-12-21”. Tier 1. HIGH. Re-checked live 2026-12-22: § 13 ust. 1 pkt 1
    unamended (only amending act Dz.U. 2026 poz. 169 changed pkt 2); RCL 12416152 at stage 9
    „Komisja Prawnicza” (16.12.2026), not signed or published. **SUPERSEDED 2026-12-28:** signed
    21.12.2026, published 23.12.2026 as Dz.U. 2026 poz. 1771; § 13 ust. 1 pkt 1 now „29 grudnia 2027
    r.” (in force 31.12.2026). `rozporzadzenie-ksef-i-tokeny.md` E1–E3.
14. **API: `rev2` token endpoints on PROD from 1.01.2027;** default validity „do końca 90. dnia od
    dnia `validFrom`”, max „koniec 365. dnia od dnia `validFrom`” (OpenAPI after commit `816b174`,
    2026-12-18); old token endpoints withdrawn 30.09.2027. —
    https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md (2.10.0, 2.10.1);
    `rozporzadzenie-ksef-i-tokeny.md` „Confirmed live” facts 1, 2, 4. Tier 2/3 (technical schedule,
    not law). HIGH. Ania: marginal.
15. **Link to the new AP is NOT stated.** The new AP lists „generowanie i obsługę tokenów z
    określoną datą obowiązywania tokena”, but the same wording now appears on the old-AP pages (fact
    11). No source says which app uses `rev2` or how long a token generated in either app is valid.
    Confidence: LOW for any link. Draft rule (RCL 7.12.2026, not law): tokens generated before
    1.01.2027 valid until 30.11.2027. Update 2026-12-28: that rule is now law (Dz.U. 2026 poz. 1771,
    § 13 ust. 3 pkt 1); the app link is still not stated. — `rozporzadzenie-ksef-i-tokeny.md`,
    `CHANGELOG.md` 2026-12-21.

### F. Test version and login

16. **TEST: no legal effect, fictitious data, periodic purge.** „W środowisku testowym użytkownik
    może posługiwać się dowolnymi, fikcyjnymi danymi. Żadna z czynności nie niesie za sobą skutków
    prawnych. Dane w testowej wersji Nowej Aplikacji Podatnika będą okresowo usuwane.” „Aplikacja
    Podatnika KSeF udostępniona w wersji testowej jest zintegrowana ze środowiskiem testowym
    (integracyjnym) interfejsu programistycznego API KSeF 2.0.” —
    https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-testowa/
    (N5). Tier 3. HIGH. Ania: yes. Related: TEST data are not isolated, „mogą być współdzielone
    między integratorami” (CIRFMF `srodowiska.md`, `srodowisko-testowe-ksef.md` fact 16).
17. **Test login (instruction v1.1, 16.12.2026).** Tiles „Logowanie testowe” and „Certyfikat
    kwalifikowany”; a mandatory statement „Jestem świadomy(a), że uwierzytelniam się do
    ogólnodostępnego środowiska testowego KSeF, w którym należy posługiwać się zanonimizowanymi,
    fikcyjnymi danymi.”; then context „Typ identyfikatora” + value, signer type („Pieczęć NIP”,
    „Podpis NIP”, „Podpis PESEL”, „Fingerprint”), „Zaloguj się”; signing is done „po stronie
    serwera” (pp. 5–8). „Na środowisku przedprodukcyjnym oraz produkcyjnym opcja uwierzytelnienia
    testowego nie będzie dostępna.” (p. 5). —
    https://ksef.podatki.gov.pl/media/l4wh2kel/instrukcja-uwierzytelnienia-testowego-w-nowej-aplikacji-podatnika-ksef.pdf
    (N6–N7). Tier 2. HIGH. Ania: yes (simplified).
18. **Differences vs the old test instruction v1.0 (03.11.2025):** tile „Zaloguj uwierzytelnieniem
    testowym” → „Logowanie testowe”; button → „Zaloguj się”; fingerprint entered as SHA-256 „skrót”
    with a „Generuj nowy certyfikat” button (v1.0: six-character identifier); Profil Zaufany chapter
    removed (glossary now says „login.gov.pl”); stricter warning against testing certificate
    requests with a real qualified signature (p. 11). — N8. Tier 2. HIGH. Ania: partly.
19. **Login options in the new AP PROD: NOT DOCUMENTED.** v1.1 covers TEST only; login.gov.pl in the
    new AP PROD is NOT FOUND (`logowanie-ksef.md` update note). Old AP login options (login.gov.pl,
    qualified signature, token, KSeF certificate) are in the old AP manual 06.08.2026
    (`koniec-limitu-10000-zl.md` fact 10). Confidence: n/a. **SUPERSEDED 2027-01-01:** the new-AP
    manual v1.0 documents the login (fact 31): „Zaloguj się przez login.gov.pl” or „Zaloguj się
    certyfikatem” (qualified certificate), as in the old AP. **KB correction:** the old AP manual
    (06.08.2026 and 01.01.2027, pkt 4.1) also offers only login.gov.pl and a qualified certificate;
    token and KSeF certificate are general KSeF authentication means (cz. I), not AP login buttons
    (`logowanie-ksef.md` facts 1, 3). The sentence above listing „token, KSeF certificate” as old-AP
    login options was wrong.

### G. Why 1 January 2027 matters to Ania (context only)

20. **Art. 145m ends 31.12.2026.** Paper/electronic invoices outside KSeF only „w okresie od dnia 1
    kwietnia 2026 r. do dnia 31 grudnia 2026 r.” when monthly sales on them ≤ 10 000 zł (Dz.U. 2026
    poz. 1263, art. 145m; `koniec-limitu-10000-zl.md` fact 1; not amended by Dz.U. 2026 poz. 1745).
    Tier 1. HIGH. Ania: yes; this, not the new AP, is what forces her into KSeF.
21. **MF's free tools can be the target tool from 2027.** Free MF tools (AP, Aplikacja Mobilna KSeF,
    e-mikrofirma) „mogą być docelowym narzędziem” — Podręcznik KSeF 2.0 cz. I s. 21; cz. II s. 96
    (06.08.2026 eds., per `koniec-limitu-10000-zl.md` fact 9; quote fragment only). Tier 2. HIGH.
22. **Other 1.01.2027 changes on the same day** (do not mix up with the new AP): `rev2` tokens on
    PROD (fact 14); KSeF certificates restrictable to one context on PROD (API 2.11.0); art. 106ni
    penalties moved to 1.01.2028 (Dz.U. 2026 poz. 1745). — `kalendarz-jdg-2027.md` fact 24,
    `sankcje-ksef-ud477.md`. Tier 1/2. HIGH.

### H. Pre-production (Demo) version (added 2026-12-31, read live)

Source for facts 23–27: MF, „Nowa Aplikacja Podatnika KSeF - wersja przedprodukcyjna (Demo)”,
https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-przedprodukcyjna-demo/
(page footer „Opublikowano: 30.12.2025 Zmodyfikowano: 30.12.2026”, sic; the test subpage likewise
reads „Opublikowano: 16.12.2025”). Tier 3.

23. **DEMO is available, at https://nowa-ap-demo.ksef.mf.gov.pl.** Subheading „Udostępniamy wersję
    przedprodukcyjną (Demo) Nowej Aplikacji Podatnika KSeF”; link „Przejdź do Nowej Aplikacji
    Podatnika KSeF - wersja przedprodukcyjna (Demo)” → https://nowa-ap-demo.ksef.mf.gov.pl, with the
    warning „Pamiętaj przechodzisz do środowiska przedprodukcyjnego (Demo) i wszystkie wystawione
    faktury muszą zawierać fikcyjne dane.” Confidence: HIGH. Ania: yes.
24. **DEMO = fictitious invoice data, real login data and real permissions.** „Jeśli chcesz
    przetestować KSeF 2.0 korzystając jedynie z fikcyjnych danych na fakturach oraz fikcyjnych
    danych uwierzytelniających – użyj środowiska testowego. Natomiast jeżeli chcesz przetestować
    KSeF 2.0 korzystając z fikcyjnych danych na fakturach, ale już prawdziwych danych
    uwierzytelniających – użyj środowiska przedprodukcyjnego (Demo).” „W praktyce oznacza to, że aby
    zalogować się do środowiska przedprodukcyjnego należy użyć prawdziwych danych
    uwierzytelniających i korzystać z nadanych uprawnień.” Confidence: HIGH. Ania: yes. Consistent
    with the old-AP DEMO rules (`srodowisko-testowe-ksef.md` fact 13, cz. II §3.2.2 „Oparte o
    faktyczne dane uwierzytelniające”).
25. **What DEMO lets you do (verbatim purpose list).** „zapoznawać się z udostępnionym
    oprogramowaniem, testować w nieograniczony sposób funkcjonalności aplikacji, zgłaszać
    potencjalne błędy w aplikacji.” The DEMO „może różnić się od finalnego produktu, a jej działanie
    będzie optymalizowane.” Errors and feedback via „formularza zgłoszeniowego KSeF”; KAS hotline
    „dostępna całodobowo” 22 330 03 30 / 801 055 055. Feature list on the DEMO page matches fact 10
    except that it does not list FA_RR(1) / VAT_RR invoices (DEMO page: „wystawianie, odbieranie i
    przeglądanie faktur (oraz korekt) zgodnie ze strukturą logiczną FA(3)”). Confidence: HIGH
    (wording); whether DEMO lacks VAT_RR: not stated, omission only.
26. **Which API environment the DEMO app uses: AMBIGUOUS.** The DEMO page says: „Aplikacja Podatnika
    KSeF udostępniona w wersji przedprodukcyjnej (Demo) jest zintegrowana ze środowiskiem testowym
    (integracyjnym) interfejsu programistycznego API KSeF 2.0.” The test subpage uses the same
    sentence for the test version (fact 16). The API documentation lists TEST and DEMO as separate
    environments (`srodowisko-testowe-ksef.md` fact 1), and the DEMO page itself requires real login
    data. Not resolved by inference. Confidence: MEDIUM.
27. **No purge sentence on the DEMO page.** Unlike the test subpage („Dane w testowej wersji … będą
    okresowo usuwane”, fact 16), the DEMO page says nothing about deleting data and nothing about
    legal effect; the „fikcyjne dane” rule (fact 23) is the only data rule. Confidence: HIGH
    (absence).

### I. Production and the new-AP manual (added 2027-01-01, read live)

Sources for facts 28–38: MF page https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/
(„Opublikowano: 16.12.2026, Zmodyfikowano: 31.12.2026”, Tier 3); „Podręcznik użytkownika Nowej
Aplikacji Podatnika KSeF” (cover „KRAJOWY SYSTEM E-FAKTUR – APLIKACJA PODATNIKA, WERSJA 1.0,
Styczeń, 2027”, 189 pp., „Historia zmian”: „1.0 31.12.2026 Utworzenie dokumentu”),
https://ksef.podatki.gov.pl/media/bnwbx5di/podrecznik-uzytkownika-nowej-aplikacji-podatnika-ksef_01012027.pdf
(Tier 2, below „[NAP]”); for comparison the old-AP manual „Podręcznik użytkownika Aplikacji
Podatnika KSeF” v2.7 („Grudzień, 2026”, 196 pp.),
https://ksef.podatki.gov.pl/media/tbtlt1yw/podrecznik-uzytkownika-aplikacji-podatnika-ksef-20-01012027.pdf
(Tier 2, below „[AP]”). Page numbers = printed page numbers.

28. **PROD is live at https://nowa-ap.ksef.mf.gov.pl.** Page: „Od 1 stycznia 2027 r. udostępniamy
    Nową Aplikację Podatnika KSeF w wersji produkcyjnej.”; heading „Nowa Aplikacja Podatnika KSeF -
    wersja produkcyjna”; button „Przejdź do Nowej Aplikacji Podatnika KSeF wersja produkcyjna” →
    https://nowa-ap.ksef.mf.gov.pl/. [NAP] pkt 4, s. 16: „W celu uruchomienia Aplikacji Podatnika
    KSeF należy w pasku adresu przeglądarki internetowej wprowadzić adres:
    https://nowa-ap.ksef.mf.gov.pl”. Host: HTTP 200, web-app shell, 2027-01-01. Confidence: HIGH.
    Ania: yes.
29. **PROD = real data, legal effect.** „WAŻNE!!! Środowisko produkcyjne wymaga użycia danych
    uwierzytelniających zgodnie z rejestrem informacji o właścicielach firm. W celu zalogowania się
    do usługi konieczne jest posiadanie faktycznych uprawnień.” „Pamiętaj, każda faktura przesłana
    do KSeF w środowisku produkcyjnym jest dokumentem wprowadzonym do obiegu prawnego.” — MF page.
    The same two sentences are on the old-AP page
    https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/ (read 2027-01-01). Tier 3. HIGH. Ania: yes
    (contrast with TEST/DEMO, facts 16, 23–24).
30. **Downloads and support.** „Zachęcamy do zapoznania się z Podręcznikiem użytkownika Nowej
    Aplikacji Podatnika KSeF oraz instrukcją logowania, które udostępniliśmy w zakładce Pliki do
    pobrania KSeF 2.0 w sekcji Nowa Aplikacja Podatnika KSeF.” The section on
    https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/ lists two files: the manual „(PDF, 7,6
    MB)” and „Instrukcja uwierzytelnienia testowego w Nowej Aplikacji Podatnika KSeF (PDF, 819,63
    KB)” = `media/l4wh2kel`, v1.1 of 16.12.2026, already in the KB (facts 17–18; re-downloaded
    2027-01-01, still v1.1, TEST-only). So the „instrukcja logowania” is the TEST instruction; there
    is no separate PROD login instruction. Support: „formularza zgłoszeniowego KSeF” or „infolinią
    KAS” („dostępna całodobowo”, 22 330 03 30, 801 055 055). Tier 3. HIGH.
31. **Login methods in the new AP PROD = same as old AP.** [NAP] pkt 4.1, s. 16–19: „Aby
    uwierzytelnić się poprzez serwis login.gov.pl należy kliknąć przycisk Zaloguj się przez
    login.gov.pl, aby uwierzytelnić się poprzez certyfikat kwalifikowany należy kliknąć przycisk
    Zaloguj się certyfikatem” (sic „sięcertyfikatem”); login.gov.pl: „Profil zaufany, Aplikacja
    mObywatel, Bankowość elektroniczna, E-dowód”; „Nie jest obsługiwane potwierdzenie tożsamości za
    pomocą eID (środka, który został wydany w innym państwie Unii Europejskiej).” Context: „NIP
    podmiotu, Identyfikator wewnętrzny, Identyfikator złożony (samofakturowanie VAT-UE)” → „Przejdź
    dalej”. Certificate: „Pobierz żądanie autoryzacyjne”, sign with a qualified signature or seal,
    upload via „Dodaj plik lub upuść tutaj” („.xml lub .xades”), „Zaloguj się” (s. 18–19; old AP:
    „Dodaj plik”, „Dalej”). Fingerprint helper pkt 4.1.1, s. 20–21. No token or KSeF-certificate
    login. Tier 2. HIGH. Ania: yes.
32. **Ambiguity: a „Logowanie testowe” tile in the PROD manual.** The login screenshot [NAP] s. 16
    shows tiles „Logowanie testowe” („Podpisz się dedykowanym mechanizmem na potrzeby testów”) and
    „Login.gov.pl” (badge „Zalecany”); the text describes only login.gov.pl and the qualified
    certificate. The TEST instruction v1.1 (s. 5): „Na środowisku przedprodukcyjnym oraz
    produkcyjnym opcja uwierzytelnienia testowego nie będzie dostępna.” The screenshot appears to
    come from TEST; not resolved. Confidence: MEDIUM. Do not tell Ania there is a test login on
    PROD.
33. **Anonymous invoice search without login** (pkt 4.2.1, s. 23–25): button „Wyszukaj fakturę”;
    step 1 „Numer KSeF”; step 2 „Numer faktury nadany przez sprzedawcę”, „Identyfikator podatkowy
    nabywcy” (NIP, Numer VAT UE, Identyfikator podatkowy inny, Brak identyfikatora), name („należy
    zaznaczyć „Nie” w polu Faktura zawiera imię i nazwisko lub nazwę nabywcy” if missing, new vs old
    AP), „Kwota należności ogółem”, „Dalej”; download „XML lub PDF”. Tier 2. HIGH. Ania: yes.
34. **Issuing in short mode** (pkt 5.2.1–5.2.1.1, s. 29–41). Same scope as the old AP (domestic
    standard invoice; issue date auto-filled, „Nie ma możliwości zmiany w tym zakresie”; buyer
    identifier NIP or „Brak identyfikatora”; rates 23%, 8%, 5%, 4%, „zwolnione z opodatkowania”, „0%
    - krajowe”). Differences vs [AP] pkt 5.2.1.1: Adnotacje moved before the party data; data
      fetched with button „GUS” (old: „Pobierz dane”); extra column „Towar lub usługa z załącznika
      15” (s. 36); „Dodatkowe sekcje faktury” with „Dodaj” and a side panel (Stopka, Rejestry)
      instead of „Pozostałe informacje na fakturze”; send button „Wystaw fakturę” (old: „Wyślij do
      KSeF”); „Podgląd faktury” side panel with „Pobierz PDF” and „Pobierz XML” (s. 41; old:
      „Pozostałe akcje” → Pobierz XML, Podgląd, Zrezygnuj); switching back from extended to short
      mode is possible, „jedynie część danych zostanie przeniesiona” (s. 30). After sending: KSeF
      number with a copy icon, „Powrót do listy faktur”. Tier 2. HIGH. Ania: yes (button names
      matter for a how-to).
35. **Extended mode finalisation** (pkt 5.2.1.2.9, s. 96–98): „Pobierz XML faktury”, „Podgląd
    faktury”, „Wystaw fakturę”; „System automatycznie zwaliduje wprowadzone dane pod kątem
    poprawnosci semantycznej, zgodności formatu danych ze schemą oraz wypełnienia pół wymaganych”
    (sic); errors shown; success shows the KSeF number („Kopiuj”). Tier 2. HIGH.
36. **Lists, UPO, abuse reports, tokens, certificates, collective identifier.**
    - Invoice list (pkt 5.3.1–5.3.2, s. 106–114): tabs Podmiot1/Podmiot2/Podmiot3/podmiot
      upoważniony, default last 30 days; „W jednej operacji można pobrać od 1 do 50 faktur” (s. 113;
      old AP: „od 1 do 10”); selected invoices → „Generuj zbiorczy identyfikator płatności”.
    - UPO (pkt 5.4, s. 121–124): „Pobierz UPO zbiorcze” XML or PDF only for closed sessions; single
      invoice UPO from the context menu. Same as old AP.
    - Abuse report (pkt 5.3.3, s. 114–121): for „faktur zakupowych, faktur podmiotu innego oraz
      faktur podmiotu upoważnionego” (old AP: purchase and Podmiot3 invoices only); reasons „Próba
      wyłudzenia nienależnej zapłaty”, „Niechciane treści reklamowe”, „Podejrzane linki”, „Masowa
      wysyłka faktur”, „Podszywanie się pod instytucję”, „Inny powód” (s. 116); after two
      withdrawals no new report; new sentence: the app checks whether „od daty nadania fakturze
      numeru KSeF nie upłynął termin dopuszczający zgłoszenie oraz wycofanie nadużycia” (s. 121; the
      period is not stated).
    - Tokens (pkt 5.7, s. 162–166): field „Data ważności tokena –” with no description (s. 163);
      scope incl. „obsługa identyfikatorów zbiorczych”; shown once; revoked token „znika z listy
      tokenów” (s. 166). Old AP v2.7 differs (start/end dates 60/90/365 days, revoked token stays
      with status „Unieważniony”): `tokeny-ksef-po-2026.md` fact 10. Column „[11] Ważny do” is
      described as „Data ostatniego wykorzystania tokenu do uwierzytelnienia” (s. 166, apparent copy
      error). MEDIUM.
    - Certificates (pkt 5.8, s. 167–174): „Certyfikat KSeF będzie ważny przez 2 lata od wskazanej
      daty.” (s. 168); option to restrict to one identifier („Tak”/„Nie”; internal identifier only
      from the list); password 15–32 characters (s. 169), „nie będzie można go zresetować”.
    - Internal identifiers (pkt 5.6, s. 160–161) and collective payment identifier (pkt 5.9, s.
      175–181): „Funkcjonalność generowanie identyfikatorów zbiorczych płatności uniemożliwia
      wskazanie faktur pochodzących od różnych sprzedawców.” (s. 177); amounts of invoices the
      context is not a party to are shown as „Dane ukryte” (s. 181). Tier 2. HIGH (wording). Ania:
      partly (list, UPO, IZ).
37. **What the new-AP manual does not cover.** „Wczytaj fakturę” appears only as menu item [3] (s.
    28), with no section (old AP: pkt 5.2.3). VAT RR: only „Dane faktury – faktura pierwotna” (pkt
    5.2.2.1, s. 100–105); the intro says seller, buyer and Podmiot inny „został opisany w
    dedykowanych podrozdziałach” and corrections „w osobnym podrozdziale” (s. 99), but those
    subsections are missing (old AP: pkt 5.2.2.2–5.2.2.6). No description of offline issuing, QR
    codes or PEF visualisation (listed on the MF page). Confidence: HIGH (absence in v1.0). Do not
    conclude the functions are missing from the app.
38. **Old AP: still running, new manual, no end date.** Old-AP page
    https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/ still „Aplikacja Podatnika KSeF - wersja
    produkcyjna” with „Przejdź do Aplikacji Podatnika KSeF” → https://ap.ksef.mf.gov.pl (HTTP 200 on
    2027-01-01); https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-1/ unchanged („Udostępniamy
    Aplikację Podatnika KSeF oraz Nową Aplikację Podatnika KSeF”). The old-AP manual v2.7 (pkt 4, s.
    14: „https://ap.ksef.mf.gov.pl”) adds collective identifiers (pkt 5.8), internal identifiers
    (pkt 5.5.5), token validity dates and restricted certificates. Neither manual names the other
    app or an end date; no MF notice or news item of 2027-01-01 announces one (komunikaty
    techniczne: latest 25.09.2026; podatki.gov.pl Aktualności checked). Confidence: HIGH (absence as
    of 2027-01-01). Ania: yes.

## Unsettled Questions (do not answer definitively)

- **Do invoices, permissions and tokens carry over between the apps?** Not stated by MF. Documented
  only: both apps work on KSeF 2.0 (fact 1); the new AP TEST is „zintegrowana ze środowiskiem
  testowym … API KSeF 2.0” (fact 16); invoices „są przechowywane w systemie przez okres 10 lat” (cz.
  II pkt 1.6.3, s. 19, per `przechowywanie-faktur-ksef.md` fact 1), i.e. in KSeF, not in the app.
  That invoices and permissions issued in the old AP are visible in the new one is an inference
  (Confidence: LOW). Same for old-AP TEST vs new-AP TEST data (`srodowisko-testowe-ksef.md`
  „Unsettled”).
- Concrete differences between old and new AP (fact 9). Partly resolved 2027-01-01 by the two
  manuals (facts 34–37); MF still publishes no list.
- ~~New AP PROD host (fact 5).~~ Resolved 2027-01-01: https://nowa-ap.ksef.mf.gov.pl (fact 28). DEMO
  host and start resolved 2026-12-31 (facts 3, 5, 23).
- Whether the new AP DEMO talks to the API DEMO or the API TEST environment (fact 26).
- End date for the old AP, or whether there will be one (facts 6, 38; none as of 2027-01-01).
- ~~Login methods in the new AP PROD (fact 19).~~ Resolved 2027-01-01: login.gov.pl or qualified
  certificate (fact 31). Open: the „Logowanie testowe” tile on the PROD manual screenshot (fact 32).
- Which token revocation behaviour applies (old-AP manual: status „Unieważniony”; new-AP manual:
  „znika z listy”) and what the new AP's single „Data ważności tokena” field allows (fact 36).
- Period within which an abuse report can be filed or withdrawn (fact 36: „termin dopuszczający”,
  not stated).
- Whether the new AP supports „Wczytaj fakturę”, VAT RR seller/buyer/corrections, offline, QR and
  PEF as the MF page says: listed there, not described in the manual v1.0 (fact 37).
- Whether the new AP issues invoices offline (fact 12).
- ~~User manual for the new AP: not published~~ Resolved 2027-01-01: v1.0 published (section I).
- Relation to Aplikacja Mobilna KSeF: no source mentions the mobile app in the new-AP context.
- Which token rules apply to tokens generated in either AP from 1.01.2027 (fact 15).

## Warning: Common Misconceptions

- **„Od 1 stycznia 2027 stara aplikacja przestaje działać / trzeba się przenieść.”** Not stated; MF:
  „nie oznacza jednoczesnego zakończenia funkcjonowania dotychczasowej aplikacji” (fact 6).
- **„Nowa aplikacja = nowy KSeF (3.0).”** MF: „kolejna odsłona Aplikacji Podatnika KSeF” for KSeF
  2.0 (fact 1).
- ~~**„Adres to nowa-ap.ksef.mf.gov.pl.”**~~ Correct since 1.01.2027: MF links
  https://nowa-ap.ksef.mf.gov.pl as PROD (fact 28). Until 31.12.2026 it was not published
  (maintenance placeholder on 2026-12-22). TEST https://nowa-ap-test.ksef.mf.gov.pl, DEMO
  https://nowa-ap-demo.ksef.mf.gov.pl (facts 4–5, 23).
- **„Nowa wersja produkcyjna dopiero od jakiejś daty / jeszcze nie działa.”** Stale since 1.01.2027:
  MF „udostępniamy … w wersji produkcyjnej” (fact 28).
- **„Od 1 stycznia stara aplikacja ap.ksef.mf.gov.pl została wyłączona.”** Not true as of
  2027-01-01: still linked, HTTP 200, new manual edition (fact 38).
- **„W nowej aplikacji zalogujesz się tokenem / certyfikatem KSeF.”** Manual: login.gov.pl or
  qualified certificate only (fact 31).
- **„W nowej aplikacji można się logować testowo.”** PROD: no (instruction v1.1 p. 5); only a
  screenshot in the manual shows the test tile (fact 32).
- **„Wersja demo jest dopiero planowana.”** Stale since 30.12.2026: MF „udostępniamy” DEMO (fact 3).
- **„W Demo logujesz się fikcyjnymi danymi jak w teście.”** DEMO needs real login data and
  permissions; only invoice data must be fictitious (fact 24).
- **„Faktury z wersji testowej są ważne / zostaną.”** No legal effect; data „okresowo usuwane” (fact
  16).
- **„Nowa aplikacja ma tryb offline.”** The list says „dostęp do faktur wystawionych w trybie
  offline” (fact 12).
- **„Tokeny z określoną datą to nowość tylko w nowej aplikacji.”** Same wording on the old-AP pages
  since 16.12.2026 (fact 11).
- **„W wersji testowej zalogujesz się Profilem Zaufanym.”** v1.1 shows only „Logowanie testowe” and
  „Certyfikat kwalifikowany” on TEST (fact 17).
- **Stale link:** `ksef.podatki.gov.pl/aplikacja-podatnika-ksef-20/` → 404 (fact 8).
- **„Nowa aplikacja jest obowiązkowa od 1.01.2027.”** What becomes mandatory is KSeF for all B2B
  invoices (end of art. 145m), in any tool (facts 20–21).

## Suggested Sources Section

- MF: Nowa Aplikacja Podatnika KSeF — https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/
- MF: Nowa Aplikacja Podatnika KSeF – wersja testowa —
  https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-testowa/
- MF: Nowa Aplikacja Podatnika KSeF – wersja przedprodukcyjna (Demo) (zmodyfikowano 30.12.2026) —
  https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-przedprodukcyjna-demo/
- MF: Testowa wersja nowej Aplikacji Podatnika KSeF już dostępna (16.12.2026) —
  https://www.podatki.gov.pl/aktualnosci/testowa-wersja-nowej-aplikacji-podatnika-ksef-juz-dostepna
- MF: Instrukcja uwierzytelnienia testowego w Nowej Aplikacji Podatnika KSeF, wersja 1.1
  (16.12.2026) —
  https://ksef.podatki.gov.pl/media/l4wh2kel/instrukcja-uwierzytelnienia-testowego-w-nowej-aplikacji-podatnika-ksef.pdf
- MF: Aplikacja Podatnika KSeF (dotychczasowa) —
  https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/
- MF: Podręcznik użytkownika Nowej Aplikacji Podatnika KSeF, wersja 1.0 (01.01.2027) —
  https://ksef.podatki.gov.pl/media/bnwbx5di/podrecznik-uzytkownika-nowej-aplikacji-podatnika-ksef_01012027.pdf
- MF: Podręcznik użytkownika Aplikacji Podatnika KSeF, wersja 2.7 (01.01.2027) —
  https://ksef.podatki.gov.pl/media/tbtlt1yw/podrecznik-uzytkownika-aplikacji-podatnika-ksef-20-01012027.pdf
- Nowa Aplikacja Podatnika KSeF (produkcja) — https://nowa-ap.ksef.mf.gov.pl
- Aplikacja Podatnika KSeF (produkcja) — https://ap.ksef.mf.gov.pl/
- Nowa Aplikacja Podatnika KSeF (test) — https://nowa-ap-test.ksef.mf.gov.pl
- Nowa Aplikacja Podatnika KSeF (Demo) — https://nowa-ap-demo.ksef.mf.gov.pl
- Ustawa o VAT, art. 145m (Dz.U. 2026 poz. 1263) — via https://isap.sejm.gov.pl/
- Optional (tokens): https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md

## To verify locally before publishing

- https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ — PROD „udostępniamy” and link to
  https://nowa-ap.ksef.mf.gov.pl (since 31.12.2026/1.01.2027); WAŻNE notes; „Zmodyfikowano” date.
- https://nowa-ap.ksef.mf.gov.pl — HTTP 200.
- https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-przedprodukcyjna-demo/
  — link to nowa-ap-demo, real-credentials wording (facts 23–26).
- https://nowa-ap-demo.ksef.mf.gov.pl — HTTP 200.
- https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/nowa-aplikacja-podatnika-ksef-wersja-testowa/
  — purge sentence, link to nowa-ap-test.
- https://nowa-ap-test.ksef.mf.gov.pl — HTTP 200; banner „Poprzednia wersja … jest nadal dostępna”.
- https://www.podatki.gov.pl/aktualnosci/testowa-wersja-nowej-aplikacji-podatnika-ksef-juz-dostepna
  — quote of fact 6; any newer news (DEMO launch, PROD launch, old-AP end date).
- https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef-1/ and
  https://ksef.podatki.gov.pl/aplikacja-podatnika-ksef/ — wording of fact 2, old-AP status.
- https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/ — section „Nowa Aplikacja Podatnika KSeF”:
  manual v1.0 (`media/bnwbx5di`), instruction v1.1 (`media/l4wh2kel`); old-AP manual v2.7
  (`media/tbtlt1yw`); newer versions.
- https://ap.ksef.mf.gov.pl/ — still HTTP 200.
- https://ksef.podatki.gov.pl/komunikaty-techniczne/ — notices on the new AP.
- https://api.sejm.gov.pl/eli/acts/DU/2025/1815 — token regulation amendment (facts 13, 15).

## Freshness Tracker

| Claim                                           | Source                          | Recorded   | Review                                |
| ----------------------------------------------- | ------------------------------- | ---------- | ------------------------------------- |
| New AP DEMO available since 30.12.2026 (fact 3) | new-AP page                     | 2026-12-31 | Done (was „planujemy” until 30.12)    |
| New AP PROD from 1.01.2027 (fact 3)             | new-AP page                     | 2027-01-01 | Done (PROD live, fact 28)             |
| PROD host nowa-ap.ksef.mf.gov.pl (fact 28)      | new-AP page, [NAP] s. 16        | 2027-01-01 | Each run (host change)                |
| New-AP manual v1.0 gaps (facts 32, 36–37)       | [NAP] 01.01.2027                | 2027-01-01 | New manual version                    |
| DEMO host nowa-ap-demo (facts 5, 23)            | new-AP DEMO page                | 2026-12-31 | Each run (host change)                |
| PROD host not published (fact 5)                | new-AP page, WATCHLIST          | 2026-12-31 | Done 2027-01-01 (published)           |
| DEMO ↔ API TEST sentence (fact 26)              | new-AP DEMO page                | 2026-12-31 | Each run; wording fix by MF           |
| Old AP no end date, gradual (facts 6, 38)       | news 16.12.2026, pages, manuals | 2027-01-01 | Each run; any end-date announcement   |
| No list of differences (fact 9)                 | new-AP page                     | 2027-01-01 | Manual published 1.01.2027 (sect. I)  |
| Test-login instruction v1.1 (facts 17–18)       | downloads page                  | 2026-12-17 | New version / PROD login description  |
| Token rules (facts 13–15)                       | ELI, RCL, CIRFMF changelog      | 2026-12-21 | Publication of amending regulation    |
| Art. 145m ends 31.12.2026 (fact 20)             | Dz.U. 2026 poz. 1263            | 2026-12-19 | Stable (law); recheck only if amended |
