# Research Brief: Znaczniki NrKSeF, OFF, BFK i DI w JPK_VAT z deklaracją

**Requested by:** Orchestrator (source refresh 2026-12-14) **Date:** 2026-12-14 **Freshness:**
2026-12-14 (all sources below fetched live on this date; section „Government bill” added 2026-12-23)
**For content:** reference for posts that mention JPK markers (`awaria-ksef-offline`, backlog item
`di-bfk-jpk-v7`, posts on invoices outside KSeF) **Target personas:** Pani Krystyna (biuro
rachunkowe), JDG owners who file their own JPK_V7

**Target query:** „JPK_V7 BFK DI OFF" / „jaki znacznik w JPK faktura offline"

**Answer in two sentences:** W JPK_V7M(3)/V7K(3) przy każdej fakturze podaje się numer KSeF, a gdy w
dniu złożenia ewidencji go nie ma, jedno z oznaczeń: OFF (faktura z trybu awaryjnego, art. 106nf
ust. 1), BFK (faktura elektroniczna lub papierowa wystawiona poza KSeF) albo DI (dowód inny niż
faktura) (rozporządzenie, Dz.U. 2025 poz. 1800; MF „stosowanie znaczników” v1.1, s. 1–4). Faktury
offline24 i z niedostępności bez numeru KSeF oznacza się DI i po uzyskaniu numeru koryguje
ewidencję, przy czym rozporządzenie wiąże ten obowiązek z fakturą „udostępnianą nabywcy w sposób
inny niż przy użyciu Krajowego Systemu e-Faktur”; faktur OFF korygować nie trzeba.

**What changes the answer:**

- Czy faktura ma numer KSeF na dzień złożenia/przesłania ewidencji: jeśli tak, zawsze NrKSeF, we
  wszystkich trybach (zestawienie v1.1 s. 1; broszura JPK s. 17).
- Tryb: awaryjny (106nf) → OFF; offline24 (106nda) i niedostępność (106nh ust. 1) → DI; awaria
  całkowita (106ng) → BFK (strona sprzedaży).
- Strona ewidencji: listy przypadków BFK i DI różnią się dla sprzedaży i zakupów (fakty 6–9).
- Okres: przypadki BFK „w lutym lub marcu 2026”, „w 2026 r.” oraz faktury z kas (do 31.12.2026) są
  przejściowe.

## Sources (all Tier noted; page = PDF page)

- **[R1800] Tier 1.** Rozporządzenie Ministra Finansów i Gospodarki z dnia 12 grudnia 2025 r. w
  sprawie zmiany rozporządzenia zmieniającego rozporządzenie w sprawie szczegółowego zakresu danych
  zawartych w deklaracjach podatkowych i w ewidencji w zakresie podatku od towarów i usług, Dz.U.
  2025 poz. 1800 (ogłoszone 17.12.2025, wchodzi w życie dzień po ogłoszeniu):
  https://api.sejm.gov.pl/eli/acts/DU/2025/1800/text.pdf. It rewrites the changes made by the
  regulation of 29.12.2023 (Dz.U. 2024 poz. 13 i 947) to the base regulation of 15.10.2019 (Dz.U.
  2019 poz. 1988): § 10 ust. 5 (sales markers), § 11 ust. 8 (purchase markers), załącznik część II
  pkt 14–15. Section numbers § 10 / § 11 taken from Dz.U. 2024 poz. 13 § 1 pkt 3 („w § 10”) and pkt
  4 („w § 11”).
- **[ZN] Tier 3.** MF, „JPK_VAT z deklaracją – stosowanie w części ewidencyjnej znaczników w polu
  „Dane z faktur lub oznaczenia dotyczące występowania faktur w Krajowym Systemie e-Faktur” –
  zestawienie przypadków”, Wersja 1.1 (PDF created 2026-07-30, 4 pp.):
  https://ksef.podatki.gov.pl/media/vvzfzmna/jpk_vat-z-deklaracja-stosowanie-znacznikow_v11.pdf
  (byte-identical copy:
  https://www.podatki.gov.pl/media/o1jppu0e/jpk_vat-z-deklaracja-stosowanie-znacznikow_v11.pdf).
  Earlier v1.0 (PDF 2026-03-31):
  https://www.podatki.gov.pl/media/lzafohup/jpk_vat-z-deklaracja-stosowanie-znacznikow.pdf.
- **[BJPK] Tier 2/3.** MF, „Broszura informacyjna dot. struktury JPK_VAT z deklaracją [JPK_V7M(3),
  JPK_V7K(3)]”, Warszawa, styczeń 2026 (85 pp.):
  https://www.podatki.gov.pl/media/wgbkrejs/broszura-jpk_vat-z-deklaracj%C4%85-od-1-lutego-2026-r.pdf
  — s. 17–18 (sprzedaż), s. 42–43 (zakupy).
- **[NP] Tier 3.** MF FAQ „Najczęstsze pytania”, pyt. 8 i 9 (opublikowano 15.04.2026, zmodyfikowano
  29.04.2026): https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/

## Key Facts (ready to use)

### A. The four values (Tier 1)

1. **Sales register markers.** LAW. [R1800] new § 10 ust. 5: „Ewidencja zawiera następujące
   oznaczenia dla: 1) faktur: a) „OFF” – faktura, o której mowa w art. 106nf ust. 1 ustawy, która na
   dzień złożenia ewidencji nie posiada numeru identyfikującego tę fakturę w Krajowym Systemie
   e-Faktur, b) „BFK” – faktura elektroniczna oraz faktura w postaci papierowej, c) „FP” – faktura,
   o której mowa w art. 106h ust. 1 ustawy; 2) innych dowodów sprzedaży: a) „DI” – dowód inny niż
   faktura, b) „RO” – zbiorczy dowód sprzedaży z kas rejestrujących, c) „WEW” – dowód wewnętrzny.”
   (PDF s. 2). Confidence: HIGH. Krystyna: yes. JDG: yes.
2. **Purchase register markers.** LAW. [R1800] new § 11 ust. 8: OFF and BFK worded as in fact 1,
   plus „MK” (metoda kasowa); „2) innych dowodów nabycia: a) „DI” – dowód inny niż faktura, b) „VAT
   RR” – faktura VAT RR […] i faktura VAT RR KOREKTA, c) „WEW” – dowód wewnętrzny.” (PDF s. 2).
   Confidence: HIGH.
3. **KSeF number in the register if assigned by the filing day.** LAW. [R1800] załącznik cz. II pkt
   14: „Numer identyfikujący w Krajowym Systemie e-Faktur fakturę, fakturę VAT RR […] i fakturę VAT
   RR KOREKTA jest wykazywany w ewidencji, o ile został on nadany i nastąpiło to do dnia przesłania
   ewidencji.” Same point: VAT RR with a KSeF number gets no „DI” (PDF s. 3). Confidence: HIGH.
4. **DI for offline24 / unavailability invoices and the correction duty.** LAW. [R1800] załącznik
   cz. II pkt 15: „W przypadku gdy faktura jest wystawiana w sposób określony w art. 106nda ust. 1
   oraz art. 106nh ust. 1 ustawy, i udostępniana nabywcy w sposób inny niż przy użyciu Krajowego
   Systemu e-Faktur oraz na dzień przesłania ewidencji podatnik nie posiada numeru identyfikującego
   tę fakturę w Krajowym Systemie e-Faktur, jest ona wykazywana w ewidencji po stronie danych
   pozwalających na prawidłowe rozliczenie podatku należnego i oznaczana jako „DI”. Po uzyskaniu
   numeru identyfikującego tę fakturę w Krajowym Systemie e-Faktur podatnik koryguje ewidencję i
   oznacza tę fakturę numerem identyfikującym ją w Krajowym Systemie e-Faktur.” (PDF s. 3).
   Confidence: HIGH (text); see Ambiguity A1 for the condition „udostępniana nabywcy w sposób inny”.
5. **FP until 31.12.2026 covers cash-register invoices.** LAW. [R1800] § 11c: „W okresie od dnia 1
   lutego 2026 r. do dnia 31 grudnia 2026 r. zawarte w ewidencji oznaczenie „FP” obejmuje fakturę, o
   której mowa w art. 106h ust. 1 ustawy, oraz fakturę elektroniczną i fakturę w postaci papierowej
   wystawione przy użyciu kas rejestrujących.” (PDF s. 3). Confidence: HIGH. Note: FP is a separate
   field („TypDokumentu”, [BJPK] s. 17), not one of NrKSeF/OFF/BFK/DI.

### B. Which invoices get which marker: sales (MF guidance, [ZN] v1.1)

6. **NrKSeF (sales).** [ZN] s. 1: „Faktura została wystawiona za pośrednictwem KSeF i na dzień
   złożenia JPK_VAT ma nadany nr KSeF.” „Podanie numeru KSeF ma zastosowanie do wszystkich trybów
   wystawiania faktur (offline24, awaria, niedostępność systemu), jeśli z chwilą złożenia JPK_VAT z
   deklaracją faktury te zostały przesłane do KSeF i posiadają numer identyfikujący je w KSeF.” Same
   in [BJPK] s. 17. Confidence: HIGH.
7. **OFF (sales).** [ZN] s. 1: „Oznaczenie dotyczy faktury wystawionej w trybie awarii, o której
   mowa w art. 106nf ust. 1 ustawy, która na dzień złożenia ewidencji nie posiada numeru
   identyfikującego tę fakturę w Krajowym Systemie e-Faktur.” „Uwaga: Podatnik nie ma obowiązku
   dokonania korekty ewidencji JPK_VAT po uzyskaniu numeru KSeF.” Same in [BJPK] s. 18. Confidence:
   HIGH.
8. **BFK (sales).** [ZN] s. 1–2: „Oznaczenie dotyczy faktury elektronicznej oraz faktury w postaci
   papierowej: wystawionych bez użycia Krajowego Systemu e-Faktur, tj. w przypadku wystawienia
   faktury poza Krajowym Systemem e-Faktur.” Listed sales cases:
   - „wystawionych w trakcie awarii całkowitej KSeF,”
   - „które zostały wystawione przed wdrożeniem obowiązkowego KSeF, tj. przed 1 lutego 2026 i
     zostały wykazane w JPK_VAT za okres od 1 lutego 2026 r.,”
   - „które zostały wystawione w lutym lub marcu 2026 r. poza KSeF przez podatników, dla których
     obowiązek KSeF przypada na 1 kwietnia 2026 r.,”
   - „które zostały wystawione w 2026 r. poza KSeF przez podatników, którzy nie mają obowiązku
     wystawiania faktur przy użyciu KSeF,”
   - „które zostały wystawione poza KSeF i wykazywane w związku z korektą z tytułu tzw. ulgi za złe
     długi,”
   - „wystawionych przy wewnątrzwspólnotowym nabyciu towarów (WNT) oraz imporcie usług,”
   - „wystawionych dla dostawy towarów, dla których podatnikiem jest nabywca zgodnie z art. 17 ust.
     1 pkt 5 ustawy.” [BJPK] s. 18 gives „faktura na rzecz konsumenta” as a BFK example and „także”
     total failure (art. 106ng). Confidence: HIGH (MF guidance, not law).
9. **DI (sales).** [ZN] s. 2: „Oznaczenie dotyczy dowodu innego niż faktura w szczególności:”
   - „dokumentów nieobjętych oznaczeniami OFF i BFK (np. dowód wewnętrzny, zbiorczy dowód sprzedaży
     z kas rejestrujących itp.),”
   - „faktur wystawionych w trybie offline24 (art. 106nda ustawy) oraz w trakcie niedostępności
     systemu (art. 106nh ust. 1 ustawy), które na dzień przesłania ewidencji nie posiadają numeru
     identyfikującego tę fakturę w KSeF,”
   - WNT and import of services documented by a document other than an invoice („oznaczanych w JPK
     znacznikiem WEW”), import of goods under art. 33a, supplies under art. 17 ust. 1 pkt 5.
   - „Ważne: W przypadku ujęcia w ewidencji faktury wystawionej w trybie offline24 (art. 106nda
     ustawy) oraz w trakcie niedostępności systemu (art. 106nh ust. 1 ustawy) i udostępnionej
     nabywcy w sposób inny niż przy użyciu KSeF, dla której zastosowano w ewidencji oznaczenie DI -
     po uzyskaniu numeru KSeF podatnik powinien skorygować zastosowane oznaczenie poprzez oznaczenie
     tej faktury numerem KSeF.” Confidence: HIGH.

### C. Which invoices get which marker: purchases ([ZN] v1.1)

10. **NrKSeF (purchases).** [ZN] s. 3: „Faktura została wystawiona za pośrednictwem KSeF i na dzień
    złożenia JPK_VAT faktura ma nadany nr KSeF”. Confidence: HIGH.
11. **OFF (purchases).** [ZN] s. 3: invoice from emergency mode (art. 106nf ust. 1) without a KSeF
    number on the filing day; „Podatnik nie ma obowiązku dokonania korekty ewidencji JPK_VAT po
    nadaniu numeru KSeF.” Confidence: HIGH.
12. **BFK (purchases).** [ZN] s. 3: invoices „wystawionych bez użycia Krajowego Systemu e-Faktur,
    tj. w przypadku otrzymania faktury wystawionej poza Krajowym Systemem e-Faktur.” Listed cases:
    - „elektronicznej lub faktury w postaci papierowej wystawionych przy użyciu kas rejestrujących
      (takie faktury mogą być wystawiane do 31 grudnia 2026 r.),”
    - „paragonów fiskalnych uznanych za faktury wystawione zgodnie z art. 106e ust. 5 pkt 3 (takie
      faktury mogą być wystawiane do 31 grudnia 2026 r.),”
    - „wystawionych poza KSeF, wykazywanych w związku z korektą z tytułu tzw. ulgi za złe długi,”
    - WNT and import of services invoices; supplies under art. 17 ust. 1 pkt 5. [BJPK] s. 43: BFK „w
      przypadku braku obowiązkowego wystawiania faktur przy użyciu Krajowego Systemu e-Faktur.”
      Confidence: HIGH for the listed cases; see Ambiguity A2 for cases not listed.
13. **DI (purchases).** [ZN] s. 4: „wszystkich innych przypadków dokumentów, które nie będą
    posiadały numeru KSeF i nie zostały przesłane do KSeF, ani nie będzie można ich oznaczyć BFK i
    OFF, ale pojawia się konieczność wykazania ich w ewidencji”; in particular offline24 / art.
    106nh ust. 1 invoices without a KSeF number on the filing day, WNT / import of services
    documented by a non-invoice document („znacznikiem WEW”), import of goods „( w tym importu
    towarów rozliczanego zgodnie z art.33a ustawy o VAT)”, art. 17 ust. 1 pkt 5 supplies,
    „dokumentów VAT-RR wystawionych poza KSeF.” Confidence: HIGH. The purchase table has no
    correction note for DI (contrast fact 9).

### D. Version history

14. **v1.0 → v1.1 change.** [ZN] s. 4 „REJESTR ZMIAN”: „Wersja 1.1 W obu tabelach usunięto przypadek
    zastosowania oznaczenia BFK do faktur wystawionych przy imporcie towarów (w tym imporcie towarów
    rozliczanym zgodnie z art. 33a ustawy o VAT)”. Verified by text diff of v1.0 (31.03.2026) and
    v1.1: that is the only substantive difference (plus „wystawione” → „wystawionej” typo fix).
    Confidence: HIGH.

## Contradictions & Ambiguities

- **C1. FAQ pyt. 9 still lists BFK for import of goods under art. 33a.** [NP] pyt. 9 (modified
  29.04.2026): BFK list includes „wystawionych przy imporcie towarów rozliczanym zgodnie z art. 33a
  ustawy o VAT,”; [NP] pyt. 8 lists the same art. 33a import records under DI; [ZN] v1.1
  (30.07.2026) removed the BFK case for import of goods in both tables. Newer Tier 3 document
  supersedes: use v1.1 (DI for art. 33a import). Status: documented, not resolved by MF on the FAQ
  page.
- **A1. Condition for the DI correction duty.** [R1800] pkt 15 and [ZN] s. 2 (sales) tie DI and the
  later correction to an offline24 / 106nh invoice „udostępniana nabywcy w sposób inny niż przy
  użyciu Krajowego Systemu e-Faktur”. [BJPK] s. 18 (January 2026) states the correction duty without
  that condition. Neither source says what marker applies to an offline24 invoice without a KSeF
  number that was NOT made available outside KSeF (e.g. a buyer with Polish NIP, who receives it
  only through KSeF, art. 106nda ust. 3), other than [ZN]'s general DI line, which has no such
  condition. Do not state that every DI must be corrected; quote the condition.
- **A2. Purchase invoices outside KSeF not listed in [ZN].** Art. 145m (≤ 10 000 zł) invoices,
  foreign sellers, and sellers who issued outside KSeF despite the obligation are not named in the
  purchase BFK list; [BJPK] s. 43 gives the general rule „braku obowiązkowego wystawiania faktur
  przy użyciu Krajowego Systemu e-Faktur”. For a seller who ignored the obligation, no MF source in
  the KB names the marker. UNSETTLED.
- **A3. Sales: art. 145m invoices.** [ZN] sales BFK names invoices issued „w 2026 r. poza KSeF przez
  podatników, którzy nie mają obowiązku wystawiania faktur przy użyciu KSeF”; whether a taxpayer
  using the art. 145m limit counts as one „którzy nie mają obowiązku” is not stated. MEDIUM.

## Unsettled Questions

- Marker for an offline24 invoice issued to a NIP buyer (delivered only via KSeF) that still has no
  KSeF number on the filing day (A1).
- Marker for a purchase invoice received outside KSeF from a seller who was obliged to use KSeF
  (A2).
- Deadline / period for the DI → NrKSeF correction: not stated in [R1800] or [ZN].
- Markers from 2027 after art. 145m/145n and § 11c expire: no MF document yet.

## Warning: Common Misconceptions

- „BFK = tylko awaria całkowita”: no; total failure is one of several sales BFK cases (fact 8).
- „OFF = awaria całkowita”: no; OFF is art. 106nf ust. 1 (tryb awaryjny) (fact 1).
- „OFF trzeba później poprawić na numer”: no; „nie ma obowiązku dokonania korekty” (facts 7, 11).
- „Każde DI zawsze koryguje się do numeru”: the duty in [R1800] pkt 15 is tied to invoices made
  available outside KSeF (A1).
- „Import towarów = BFK”: v1.0 / FAQ pyt. 9 said so; v1.1 removed it (fact 14, C1).
- „Napis OFFLINE pod kodem QR = znacznik OFF”: the QR label marks an unsent invoice; the JPK marker
  OFF means emergency mode (art. 106nf).

## Government bill: abolishing the art. 109 ust. 3h penalty (added 2026-12-23)

NOT LAW. Legislative stage: adopted by the Council of Ministers (government bill), per the MF
announcement of 23.12.2026; the announcement gives no RCL or Sejm print number, and none was located
in this run (RCL search rejected the automated request).

- **Source (Tier 3, MF announcement):** „Rząd przyjął projekt znoszący kary za nieumyślne błędy w
  JPK VAT”, podatki.gov.pl, „Data publikacji: 23.12.2026”,
  https://www.podatki.gov.pl/aktualnosci/rzad-przyjal-projekt-znoszacy-kary-za-nieumyslne-bledy-w-jpk-vat
- **What it announces:** „Zlikwidowana zostanie administracyjna kara pieniężna, o której mowa w art.
  109 ust. 3h ustawy o VAT. Kara ta wynosi 500 zł za każdy błąd w ewidencji VAT.” The duty to
  correct the VAT records within 14 days (art. 109 ust. 3e) „zostanie zastąpiony uprawnieniem do jej
  przesłania”. „Jeżeli podatnik sam stwierdzi błąd w przesłanym JPK, będzie mógł przesłać jego
  korektę bez żadnych konsekwencji za popełniony błąd”, except during tax procedures other than
  czynności sprawdzające. Also announced: uniform JPK correction rules „we wszystkich podatkach” and
  self-service download of tax-situation data from e-Urząd Skarbowy. „Nowe przepisy mają wejść w
  życie 1 kwietnia 2027 r.” Confidence: HIGH that MF announced this; content of the bill not read.
- **Law in force (Tier 1, VAT Act, Dz.U. 2026 poz. 1263, art. 109, p. 143):** art. 109 ust. 3e: „W
  terminie 14 dni od dnia: 1) stwierdzenia przez podatnika, że przesłana ewidencja zawiera błędy lub
  dane niezgodne ze stanem faktycznym, lub 2) zmiany danych zawartych w przesłanej ewidencji –
  podatnik jest obowiązany przesłać korektę ewidencji”. Art. 109 ust. 3h: the penalty applies when
  the taxpayer, after a summons under ust. 3f, does not send the corrected records or explanations
  (or does so late) or does not show that the records are free of the errors – „naczelnik urzędu
  skarbowego może nałożyć, w drodze decyzji, na tego podatnika karę pieniężną w wysokości 500 zł za
  każdy błąd, o którym mowa w ust. 3f.” Ust. 3i: not applied to a natural person running a business
  who „za ten sam czyn ponosi odpowiedzialność za wykroczenie skarbowe lub przestępstwo skarbowe”.
- **Ambiguity:** the announcement says the penalty is „za nieumyślne błędy” and „500 zł za każdy
  błąd w ewidencji VAT”; under ust. 3h in force it is discretionary („może nałożyć”) and conditional
  on not reacting to a summons, not imposed for the error itself. Quote the statute, not the
  headline, when describing current law.
- **Re-check:** RCL / Sejm print number and Sejm stage; until enacted and published in Dz.U., art.
  109 ust. 3e–3h apply unchanged.

## Amendment Dz.U. 2026 poz. 1811 (added 2026-12-31, read live)

LAW (Tier 1). **[R1811]** Rozporządzenie Ministra Finansów i Gospodarki z dnia 23 grudnia 2026 r.
zmieniające rozporządzenie w sprawie szczegółowego zakresu danych zawartych w deklaracjach
podatkowych i w ewidencji w zakresie podatku od towarów i usług, Dz.U. 2026 poz. 1811 (ogłoszone
30.12.2026; 2 pp.): https://dziennikustaw.gov.pl/D2026000181101.pdf (ELI
https://api.sejm.gov.pl/eli/acts/DU/2026/1811, „Akty zmienione: DU/2019/1988”). Legal basis art. 99
ust. 13b and art. 109 ust. 14 VAT Act. It amends the base regulation Dz.U. 2019 poz. 1988 directly
(footnote 2 lists earlier amendments up to „z 2025 r. poz. 245 i 1800”).

**KSeF markers: not touched.** [R1811] does not amend § 10 ust. 5, § 11 ust. 8, § 11c or załącznik
cz. II pkt 14–15 (facts 1–5). NrKSeF / OFF / BFK / DI stay as above; § 11c FP for cash-register
invoices still ends 31.12.2026 (fact 5), and [R1811] does not extend it. Confidence: HIGH (full text
read, 2 pp.).

What it changes (all § 1 of [R1811]):

- **§ 4 pkt 5 repealed; § 4 pkt 7 reworded** (§ 1 pkt 1): the declaration no longer has a separate
  item for „podatku należnego od wewnątrzwspólnotowego nabycia środków transportu … podlegającą
  wpłacie w terminie, o którym mowa w art. 103 ust. 3, w związku z ust. 4 ustawy” (base text, § 4
  pkt 5); new pkt 7: „łączną wysokość podatku należnego stanowiącą sumę wysokości podatku należnego
  i wysokości zwrotu określonych w pkt 1 lit. d–f oraz i–m, pkt 3 i 4, pomniejszoną o wysokość
  podatku określoną w pkt 6 i 6a.” Same item removed from the ewidencja: § 10 ust. 1 pkt 12 repealed
  (§ 1 pkt 2 lit. a tiret 2); załącznik cz. I pkt 4.2 reference „w § 4 pkt 1 i 3–6” → „w § 4 pkt 1,
  3, 4 i 6” (§ 1 pkt 5). Context (not in [R1811]): the VAT amendment Dz.U. 2026 poz. 1270, art. 1
  pkt 21 lit. d, „uchyla się ust. 4 i 5” of art. 103 from 1.01.2027 and adds art. 99 ust. 10a–10c (a
  separate „informację o nabywanych środkach transportu”). Note: the new pkt 7 refers to „pkt 6 i
  6a”; no § 4 pkt 6a was found in the base text or in the amending acts read via ELI (Dz.U. 2020
  poz. 576, 1127, 2326; 2021 poz. 1179, 2382; 2022 poz. 2810; 2023 poz. 794; 2024 poz. 13, 947; 2025
  poz. 245); no consolidated text was available (ISAP blocked the automated request). Confidence:
  HIGH (wording), MEDIUM (what pkt 6a is). Ania-relevant: no.
- **Import documents** (§ 1 pkt 2 lit. a tiret 1, lit. b; pkt 3): § 10 ust. 1 pkt 6 and ust. 2 pkt
  2, § 11 ust. 6 pkt 1–3 add „zgłoszenie uzupełniające” and „rozliczenie zamknięcia” next to
  „zgłoszenie celne”; ust. 2 pkt 2 lit. c now also names the „eksportera”. Ania-relevant: no.
- **GTU codes 05, 06, 08 re-pointed to the new załącznik nr 15** (§ 1 pkt 2 lit. c, § 10 ust. 3 pkt
  1):
  - lit. e (GTU_05 odpady): „określonych w poz. 79–91” → „określonych w poz. 7, 9–11, 67 i 74”;
  - lit. f (GTU_06 elektronika): „określonych w poz. 7, 8, 59–63, 65, 66, 69 i 94–96 załącznika nr
    15 do ustawy, a także folii typu stretch określonej w poz. 9” → „określonych w poz. 5, 6, 53–55,
    60–63, 65 i 71 załącznika nr 15 do ustawy, a także folii typu stretch określonej w poz. 8”;
  - lit. h (GTU_08 metale): „oraz w poz. 12–25, 33–40, 45, 46, 56 i 78” → „oraz w poz. 12, 16–18,
    21–35 i 48” (the załącznik nr 12 part is unchanged).
  - Reason (context, not in [R1811]): Dz.U. 2026 poz. 1270, art. 1 pkt 38: „załącznik nr 15 do
    ustawy otrzymuje brzmienie określone w załączniku nr 1 do niniejszej ustawy” (87 positions, in
    force 1.01.2027 under art. 9); art. 6 keeps the old annex for supplies straddling 31.12.2026 /
    1.01.2027 by invoice date. The FA(3) XSD annotations for GTU point to § 10 ust. 3 of this
    regulation (`mpp-split-payment-ksef.md` fact 6), so the XSD itself needs no change; the FA(3)
    information sheet §10.4 (and our conversion `packages/validator/docs/fa3-information-sheet.md`
    l. 714–718) still cites the old positions. Confidence: HIGH. Ania-relevant: no (GTU optional on
    invoices, Broszura §10.4).
- **§ 11b (domestic reverse charge, art. 145e) extended** (§ 1 pkt 4): „do dnia 31 grudnia 2026 r.”
  → „do dnia 30 czerwca 2030 r.” (in force **31.12.2026**), and „w systemie elektroenergetycznym”
  deleted in ust. 1 and 2 (in force 1.01.2027). Mirrors the VAT Act: art. 145e ust. 1 „do dnia 30
  czerwca 2030 r.” (Dz.U. 2026 poz. 1745, art. 1 pkt 3) and the deletion of „w systemie
  elektroenergetycznym” (Dz.U. 2026 poz. 1270, art. 1 pkt 2). Ania-relevant: no.
- **Entry into force and transition:** „§ 3. Rozporządzenie wchodzi w życie z dniem 1 stycznia 2027
  r., z wyjątkiem § 1 pkt 4 lit. a tiret pierwsze, który wchodzi w życie z dniem 31 grudnia 2026 r.”
  „§ 2. Do rozliczeń za okresy rozliczeniowe przypadające przed dniem wejścia w życie niniejszego
  rozporządzenia stosuje się przepisy dotychczasowe.”
- **Not stated:** whether a new JPK_V7M/V7K schema version follows from the § 4 change; no MF JPK
  page was read in this run.

## Freshness Markers

- [R1811] (Dz.U. 2026 poz. 1811): in force 1.01.2027 (§ 11b date from 31.12.2026); watch for a new
  JPK_V7 schema / broszura JPK reflecting § 4 pkt 5 repeal and new GTU positions.
- [ZN] v1.1 (2026-07-30): check the MF downloads page for v1.2.
- [NP] pyt. 9 still on v1.0 wording (C1): re-check after the next FAQ update.
- BFK cases „w lutym lub marcu 2026”, „w 2026 r.”, cash-register invoices and § 11c FP: expire with
  2026; review after 2027-01-01.
- Government bill abolishing art. 109 ust. 3h (MF announcement 23.12.2026, planned in force
  1.04.2027): track RCL/Sejm; not law.
- Draft or new JPK_VAT regulation amendments: check Dz.U. (title „szczegółowego zakresu danych
  zawartych w deklaracjach podatkowych i w ewidencji”).
