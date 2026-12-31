# Research Brief: Nowa Aplikacja Podatnika KSeF

**Requested by:** Orchestrator **Date:** 2026-12-22 **For content:** PL blog post, slug
`nowa-aplikacja-podatnika-ksef` **Persona:** Ania (JDG, a few invoices a month in MF's free
Aplikacja Podatnika KSeF)

**Target query:** „nowa aplikacja podatnika KSeF”

**Reader's question:** „MF wypuszcza Nową Aplikację Podatnika KSeF. Co się zmienia od 1 stycznia
2027 r. i czy muszę na nią przechodzić?”

**Answer in two sentences:** Nowa Aplikacja Podatnika KSeF to „kolejna odsłona” darmowej aplikacji
MF do wystawiania, odbierania i przeglądania faktur w KSeF 2.0: wersja testowa działa od 16.12.2026,
wersja przedprodukcyjna (Demo) od 30.12.2026 (https://nowa-ap-demo.ksef.mf.gov.pl, update
2026-12-31), a wersja produkcyjna „będzie dostępna od 1 stycznia 2027 r.”
(https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/). Nie trzeba przechodzić od razu: MF
pisze, że udostępnienie nowej aplikacji „nie oznacza jednoczesnego zakończenia funkcjonowania
dotychczasowej aplikacji”, a przejście jest „realizowane stopniowo”; żadne źródło nie podaje daty
wyłączenia starej (podatki.gov.pl, 16.12.2026).

**What changes the answer:**

- **An end date for the old AP.** None announced as of 2026-12-17 (fact 6). If MF publishes one,
  "nie musisz przechodzić" gets a deadline.
- **Slippage of PROD (1.01.2027).** An announcement of a future date (fact 3). DEMO is no longer an
  announcement: since the page update of 30.12.2026 MF writes „udostępniamy” and links the DEMO host
  (facts 3, 5, 23–25; update 2026-12-31).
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
N1–N10), `CHANGELOG.md` (2026-12-17 and 2026-12-17→21 entries), `WATCHLIST.md`.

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
   Confidence: HIGH (DEMO, stated as available), HIGH wording / future date (PROD).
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
   do not infer `nowa-ap.ksef.mf.gov.pl`).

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
   16.12.2026 (N4, N10). Ania: yes.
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
    Confidence: HIGH (wording), issuing offline unsettled.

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
    (`koniec-limitu-10000-zl.md` fact 10). Confidence: n/a.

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

## Unsettled Questions (do not answer definitively)

- **Do invoices, permissions and tokens carry over between the apps?** Not stated by MF. Documented
  only: both apps work on KSeF 2.0 (fact 1); the new AP TEST is „zintegrowana ze środowiskiem
  testowym … API KSeF 2.0” (fact 16); invoices „są przechowywane w systemie przez okres 10 lat” (cz.
  II pkt 1.6.3, s. 19, per `przechowywanie-faktur-ksef.md` fact 1), i.e. in KSeF, not in the app.
  That invoices and permissions issued in the old AP are visible in the new one is an inference
  (Confidence: LOW). Same for old-AP TEST vs new-AP TEST data (`srodowisko-testowe-ksef.md`
  „Unsettled”).
- Concrete differences between old and new AP (fact 9).
- New AP PROD host (fact 5). DEMO host and start resolved 2026-12-31 (facts 3, 5, 23).
- Whether the new AP DEMO talks to the API DEMO or the API TEST environment (fact 26).
- End date for the old AP, or whether there will be one (fact 6).
- Login methods in the new AP PROD (login.gov.pl, token, KSeF certificate) (fact 19).
- Whether the new AP issues invoices offline (fact 12).
- User manual for the new AP: not published (the AP manual 06.08.2026 describes the old app; menu
  names and screens may differ, `aplikacja-podatnika-ksef-pierwsza-faktura.md` fact 19).
- Relation to Aplikacja Mobilna KSeF: no source mentions the mobile app in the new-AP context.
- Which token rules apply to tokens generated in either AP from 1.01.2027 (fact 15).

## Warning: Common Misconceptions

- **„Od 1 stycznia 2027 stara aplikacja przestaje działać / trzeba się przenieść.”** Not stated; MF:
  „nie oznacza jednoczesnego zakończenia funkcjonowania dotychczasowej aplikacji” (fact 6).
- **„Nowa aplikacja = nowy KSeF (3.0).”** MF: „kolejna odsłona Aplikacji Podatnika KSeF” for KSeF
  2.0 (fact 1).
- **„Adres to nowa-ap.ksef.mf.gov.pl.”** Not published; a 2026-12-17 probe of that host gave no
  connection; on 2026-12-22 it answered HTTP 200 with a maintenance placeholder („Trwają prace
  serwisowe Aplikacji Podatnika KSeF”), still not linked by MF. Official hosts: TEST
  https://nowa-ap-test.ksef.mf.gov.pl and, since 30.12.2026, DEMO
  https://nowa-ap-demo.ksef.mf.gov.pl (facts 4–5, 23); PROD not published.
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
- Aplikacja Podatnika KSeF (produkcja) — https://ap.ksef.mf.gov.pl/
- Nowa Aplikacja Podatnika KSeF (test) — https://nowa-ap-test.ksef.mf.gov.pl
- Nowa Aplikacja Podatnika KSeF (Demo) — https://nowa-ap-demo.ksef.mf.gov.pl
- Ustawa o VAT, art. 145m (Dz.U. 2026 poz. 1263) — via https://isap.sejm.gov.pl/
- Optional (tokens): https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md

## To verify locally before publishing

- https://ksef.podatki.gov.pl/nowa-aplikacja-podatnika-ksef/ — DEMO „udostępniamy” (since
  30.12.2026), PROD still „1 stycznia 2027”; any PROD link; „Zmodyfikowano” date.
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
- https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/ — new manual for the new AP, newer
  instruction version.
- https://ap.ksef.mf.gov.pl/ — still HTTP 200.
- https://ksef.podatki.gov.pl/komunikaty-techniczne/ — notices on the new AP.
- https://api.sejm.gov.pl/eli/acts/DU/2025/1815 — token regulation amendment (facts 13, 15).

## Freshness Tracker

| Claim                                           | Source                         | Recorded   | Review                                |
| ----------------------------------------------- | ------------------------------ | ---------- | ------------------------------------- |
| New AP DEMO available since 30.12.2026 (fact 3) | new-AP page                    | 2026-12-31 | Done (was „planujemy” until 30.12)    |
| New AP PROD from 1.01.2027 (fact 3)             | new-AP page                    | 2026-12-31 | After 2027-01-01; watch PROD host     |
| DEMO host nowa-ap-demo (facts 5, 23)            | new-AP DEMO page               | 2026-12-31 | Each run (host change)                |
| PROD host not published (fact 5)                | new-AP page, WATCHLIST         | 2026-12-31 | Each run until published              |
| DEMO ↔ API TEST sentence (fact 26)              | new-AP DEMO page               | 2026-12-31 | Each run; wording fix by MF           |
| Old AP no end date, gradual (fact 6)            | podatki.gov.pl news 16.12.2026 | 2026-12-17 | Monthly; any end-date announcement    |
| No list of differences, no manual (facts 9, 19) | new-AP page, downloads page    | 2026-12-17 | After PROD launch; new AP manual      |
| Test-login instruction v1.1 (facts 17–18)       | downloads page                 | 2026-12-17 | New version / PROD login description  |
| Token rules (facts 13–15)                       | ELI, RCL, CIRFMF changelog     | 2026-12-21 | Publication of amending regulation    |
| Art. 145m ends 31.12.2026 (fact 20)             | Dz.U. 2026 poz. 1263           | 2026-12-19 | Stable (law); recheck only if amended |
