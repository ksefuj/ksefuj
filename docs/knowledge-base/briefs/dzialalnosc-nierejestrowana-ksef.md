# Research Brief: Działalność nierejestrowana a KSeF

**Requested by:** Orchestrator (content backlog item `dzialalnosc-nierejestrowana-ksef`) **Date:**
2026-12-11 **For content:** Blog post `dzialalnosc-nierejestrowana-ksef` **Persona:** Ania-type
reader who sells without a registered firm (rękodzieło, usługi kosmetyczne, krawieckie itp.), no
CEIDG entry, usually only a PESEL.

**Target query:** „działalność nierejestrowana KSeF"

**Answer in two sentences:** Osoba prowadząca działalność nierejestrowaną jest dla VAT podatnikiem
(zwykle zwolnionym podmiotowo do 240 000 zł, art. 113), więc fakturę wystawia tylko wtedy, gdy
nabywca jej zażąda (w ciągu 3 miesięcy od końca miesiąca sprzedaży), a jeśli nikt nie żąda, faktury
nie ma i KSeF jej nie dotyczy (Podręcznik KSeF 2.0 cz. II, pkt 1.2.1 i 1.3; ustawa o VAT art. 106b
ust. 2 i ust. 3 pkt 2). Faktura dla firmy (nabywcy z NIP) od 1 stycznia 2027 r. musi powstać w KSeF,
bo kończy się limit 10 000 zł z art. 145m, a do jej wystawienia potrzebny jest NIP sprzedawcy
(VAT-R + NIP-7); faktura dla osoby prywatnej nie musi trafić do KSeF (art. 106ga ust. 2 pkt 4).

**What changes the answer:**

- **Nikt nie żąda faktury:** sprzedawca zwolniony nie musi jej wystawić (art. 106b ust. 2), więc nie
  ma nic do KSeF (facts 4, 5, 9).
- **Kto kupuje:** firma (nabywca z NIP) → faktura na żądanie, od 1.01.2027 w KSeF (facts 5, 8, 10);
  osoba prywatna → poza obowiązkiem KSeF, dobrowolnie w KSeF (fact 11). Klient z działalnością
  nierejestrowaną jako nabywca: status niejasny (Unsettled).
- **Data wystawienia faktury:** do 31.12.2026 poza KSeF w limicie 10 000 zł brutto miesięcznie (art.
  145m); od 1.01.2027 bez limitu (facts 8, 9).
- **Status VAT:** przekroczenie 240 000 zł albo rezygnacja ze zwolnienia → VAT czynny, zasady jak
  dla każdego podatnika (facts 2, 3). Art. 113 ust. 13 (czynności wyłączone ze zwolnienia) NOT IN KB
  beyond a list of examples (fact 3).
- **NIP:** bez NIP sprzedawcy nie ma faktury w KSeF; NIP przez VAT-R + NIP-7, do 3 dni (facts 12,
  13, 14).
- **Kasa fiskalna:** kto ma kasę, ma NIP; faktury z kasy poza KSeF tylko do 31.12.2026 (art. 145n)
  (fact 19).
- **Kary (art. 106ni):** od 1.01.2028; UD477 ogłoszony 18.12.2026 w Dz.U. 2026 poz. 1745, w życie
  31.12.2026 (fact 18; zmieniono 2026-12-19).

## Provenance and limits

- Built **only from the repo knowledge base** and published posts. Official hosts
  (ksef.podatki.gov.pl, api.sejm.gov.pl, isap.sejm.gov.pl, gov.pl, podatki.gov.pl, biznes.gov.pl)
  return proxy 403 in this environment. **Nothing in this brief was fetched live on 2026-12-11.**
  Every fact carries "Live: no".
- Baseline per `docs/knowledge-base/WATCHLIST.md` (last checked 2026-10-07): VAT Act consolidated
  text Dz.U. 2026 poz. 1263 (latest amending act checked Dz.U. 2026 poz. 1270); Podręcznik KSeF 2.0
  cz. I–IV editions of 2026-08-06.
- **Edition caveat:** the KB extract `podrecznik-ksef-20-czesc-ii.md` is a condensed Polish summary
  of the **2026-02-01** edition of cz. II, not a verbatim transcript. Lines from it are cited as "KB
  extract text", not MF verbatim. Some points were checked live against the 2026-08-06 edition on
  2026-11-02 (recorded in `najem-lokalu-ksef.md`, "Live verification (2026-11-02)"); those are
  marked "KB live check 2026-11-02".
- URLs below are copied from the KB or published posts; none is new.

## Key Facts (ready to use)

### A. Czy działalność nierejestrowana to podatnik VAT (point 1)

1. **Osoba wykonująca działalność nierejestrowaną jest podatnikiem VAT, mimo braku wpisu do CEIDG.**
   KB extract text (pkt 1.2.1): „Status podatnika VAT nie wymaga rejestracji w CEIDG. Definicja
   działalności gospodarczej na gruncie VAT jest szersza niż w Prawie przedsiębiorców (art. 3).
   Podatnikiem VAT jest m.in.: Osoba fizyczna wykonująca działalność nierejestrowaną (rękodzieło,
   usługi kosmetyczne, krawieckie itp.)". Pkt 1.2: podatnicy w rozumieniu art. 15 ust. 1; „Trzy
   kluczowe przesłanki: samodzielność, ciągłość, charakter zarobkowy."
   - Source: Tier 2, Podręcznik KSeF 2.0 cz. II, pkt 1.2 and 1.2.1 (KB extract, ed. 2026-02-01; pkt
     1.2.1 = s. 9–10 in ed. 2026-08-06 per `koniec-limitu-10000-zl.md` fact 4).
     https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
   - This is MF guidance. Art. 15 ust. 1–2 VAT Act verbatim: NOT IN KB.
   - Confidence: HIGH (as MF statement). Live: no. Ania: yes.

2. **Zwykle zwolnienie podmiotowe do 240 000 zł.** KB extract text: „Osoby te nie mają obowiązku
   rejestracji jako VAT czynny, jeśli wartość sprzedaży nie przekroczyła 240 000 zł (zwolnienie
   podmiotowe, art. 113 ust. 1 i 9)." Statute (KB verbatim fragment): „kwoty 240 000 zł", applies
   from 1.01.2026 (ustawa z 24.06.2025, Dz.U. poz. 896); art. 113 ust. 5: exemption lapses from the
   transaction that crosses the amount.
   - Source: Tier 2, Podręcznik cz. II pkt 1.2.1 (KB extract); Tier 1, Dz.U. 2026 poz. 1263 art. 113
     ust. 1, 5 (`zwolniony-z-vat-ksef.md` fact 2),
     https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf
   - Note: the extract header says it predates the 240 000 zł threshold, yet pkt 1.2.1 reads 240 000
     zł; the amount is confirmed by the statute in the KB.
   - Art. 113 ust. 9 (proportional limit when starting mid-year): only the reference, no text in KB.
   - Confidence: HIGH. Live: no. Ania: yes.

3. **Exemption exclusions (art. 113 ust. 13).** KB records only that ust. 13 excludes some service
   types „(legal, consulting, jewellery, debt collection)" from the exemption; full list NOT IN KB
   (`zwolniony-z-vat-ksef.md`, Unsettled; `ryczalt-ksef.md` l. 212). The KB does not say whether a
   person in działalność nierejestrowana who performs such supplies must register as VAT czynny.
   - Confidence: LOW (list incomplete). Live: no. Ania: only as „sprawdź, czy twoja branża nie jest
     wyłączona".

### B. Kiedy w ogóle powstaje faktura (point 2)

4. **Sprzedaż zwolniona: brak obowiązku faktury.** Art. 106b ust. 2 (KB verbatim): „Podatnik nie
   jest obowiązany do wystawienia faktury w odniesieniu do sprzedaży zwolnionej od podatku na
   podstawie art. 43 ust. 1, art. 113 ust. 1 i 9, art. 113a ust. 1 lub przepisów wydanych na
   podstawie art. 82 ust. 3."
   - Source: Tier 1, Dz.U. 2026 poz. 1263, art. 106b ust. 2 (`zwolniony-z-vat-ksef.md` fact 3).
   - Confidence: HIGH. Live: no. Ania: yes.

5. **Na żądanie nabywcy – obowiązek, termin 3 miesiące.** Art. 106b ust. 3 pkt 2 (KB verbatim
   fragment): „sprzedaż zwolnioną, o której mowa w ust. 2 … jeżeli żądanie jej wystawienia zostało
   zgłoszone w terminie 3 miesięcy, licząc od końca miesiąca, w którym dostarczono towar lub
   wykonano usługę bądź otrzymano całość lub część zapłaty". KB brief notes it applies to business
   and consumer buyers alike. KB extract text (pkt 1.3): „Podatnik zwolniony nie musi wystawić
   faktury, chyba że nabywca tego zażąda (termin: 3 miesiące od końca miesiąca dostawy/usługi)."
   - Source: Tier 1, Dz.U. 2026 poz. 1263 art. 106b ust. 3 pkt 2 (`zwolniony-z-vat-ksef.md` fact 4);
     Tier 2, Podręcznik cz. II pkt 1.3 (KB extract).
   - Later amendment: Dz.U. 2026 poz. 1270 (mostly from 1.01.2027) changes only a cross-reference in
     art. 106b ust. 3 pkt 2 (KB live check 2026-11-02, `najem-lokalu-ksef.md`). New wording NOT IN
     KB.
   - „Applies to consumers alike" is the KB brief's reading, not a quoted sentence: MEDIUM for the
     consumer side; HIGH for business buyers. Live: no. Ania: yes.

6. **Faktura, nie rachunek.** KB extract text (pkt 1.3): „Jeśli podatnik zdecyduje się dokumentować
   czynność — tym dokumentem zawsze musi być faktura, nie rachunek." Rachunek only for: czynności
   niepodlegające VAT (art. 6), „Czynności wykonywanych przez podmioty niedziałające jako
   podatnicy", rolnicy ryczałtowi (art. 117). FAQ KSeF 2.0 (Q12, KB verbatim): „Czynności zwolnione
   z VAT są dokumentowane fakturą wystawianą na żądanie nabywcy, a nie rachunkiem. Wystawca może
   zdecydować o udokumentowaniu czynności zwolnionej z VAT w przypadku braku żądania wystawienia
   faktury. W takim jednak przypadku należy także wystawić fakturę, nie rachunek. Taka faktura
   będzie wystawiana w KSeF."
   - Source: Tier 2, Podręcznik cz. II pkt 1.3 (KB extract), HIGH; Tier 3, FAQ KSeF 2.0
     https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20 (`zwolniony-z-vat-ksef.md` fact 11),
     MEDIUM (answer given to a budget unit; Ordynacja podatkowa art. 87 not checked).
   - Note: Q12's last sentence („Taka faktura będzie wystawiana w KSeF") is general; it does not
     address invoices to consumers (fact 11) or the art. 145m limit (fact 9).
   - Live: no. Ania: yes.

7. **Faktura uproszczona możliwa; w KSeF wymaga NIP sprzedawcy.** KB extract text (pkt 1.2.1):
   „Podatnicy zwolnieni mogą wystawiać faktury uproszczone (§ 3 pkt 1 rozporządzenia Dz.U. z 2025 r.
   poz. 1742). Jeśli faktura uproszczona podlega wystawieniu w KSeF, wymagany jest NIP sprzedawcy."
   Also KB extract text: „Wdrożenie obowiązkowego KSeF nie oznacza, że wszystkie transakcje muszą
   być dokumentowane fakturami. Najpierw ustala się obowiązek wystawienia faktury, potem — obowiązek
   wystawienia w KSeF."
   - Source: Tier 2, Podręcznik cz. II pkt 1.2.1 (KB extract). Regulation Dz.U. 2025 poz. 1742 not
     in KB. Confidence: HIGH (as MF statement). Live: no. Ania: the "najpierw obowiązek faktury"
     sentence yes; faktura uproszczona optional.

### C. KSeF: daty, limit, konsumenci (point 3)

8. **Etapy: od 1.04.2026 wszyscy, także zwolnieni.** KB extract text (pkt 1.2.1): „Od 1 kwietnia
   2026 r. — pozostali podatnicy"; „Od 1 stycznia 2027 r. — podatnicy zwolnieni, u których limit 10
   000 zł nie jest przekroczony" („zwolnieni" = from KSeF by the limit, not VAT-exempt). Art. 106ga
   ust. 1 (KB verbatim): „Podatnicy są obowiązani wystawiać faktury ustrukturyzowane przy użyciu
   Krajowego Systemu e-Faktur." FAQ KSeF 2.0 Q10 (KB verbatim): „każdy podatnik (czynny i
   zwolniony), który ma obowiązek wystawienia faktury, będzie wystawiał ją w KSeF". FAQ Q22 (KB
   verbatim): „Faktury wystawiane przez podatników zwolnionych z VAT lub wykonujących czynności
   wyłącznie zwolnione z VAT na rzecz innych podatników, jeśli wobec tych faktur nie istnieją żadne
   wyłączenia lub przepisy epizodyczne pozwalające na ich wystawienie poza KSeF, należy wystawić
   przy użyciu KSeF."
   - Source: Tier 2, Podręcznik cz. II pkt 1.2.1 (KB extract); Tier 1, Dz.U. 2026 poz. 1263 art.
     106ga ust. 1; Tier 3, https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20 and MF stages
     page https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/ (`zwolniony-z-vat-ksef.md` facts 6, 8).
   - The cz. II bullets name działalność nierejestrowana only in the „who is a taxpayer" list; the
     dates are stated for taxpayers generally. Applying them to działalność nierejestrowana is the
     Podręcznik's structure (same section 1.2.1), HIGH; no MF sentence names „działalność
     nierejestrowana" + „1 stycznia 2027" except the NIP sentence in fact 13.
   - Confidence: HIGH. Live: no. Ania: yes.

9. **Limit 10 000 zł do 31.12.2026 (art. 145m).** KB verbatim: in the period „od dnia 1 kwietnia
   2026 r. do dnia 31 grudnia 2026 r." taxpayers „mogą wystawiać faktury elektroniczne lub faktury w
   postaci papierowej, jeżeli łączna wartość sprzedaży wraz z kwotą podatku … udokumentowana tymi
   fakturami wystawionymi w danym miesiącu jest mniejsza lub równa 10 000 zł"; ust. 2: right lost
   „począwszy od faktury, którą przekroczono". MF FAQ: excluded from the sum are invoices to private
   persons, cash-register invoices, receipts with NIP up to 450 zł.
   - Source: Tier 1, Dz.U. 2026 poz. 1263 art. 145m (`zwolniony-z-vat-ksef.md` fact 7,
     `koniec-limitu-10000-zl.md` fact 1); Tier 3, FAQ Q22 and
     https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/ (Q12–Q14).
   - Date-sensitive: today 2026-12-11; expires in 3 weeks. UD477 does not change art. 145m/145n
     (`sankcje-ksef-ud477.md`, `kary-ksef-2027-2028` post).
   - Confidence: HIGH. Live: no. Ania: yes.

10. **Od 1.01.2027: każda faktura dla podatnika w KSeF.** Art. 145m ends 31.12.2026; MF stages page:
    „1 stycznia 2027 r. KSeF obowiązkowy dla wszystkich … KSeF 2.0 obowiązkowy dla wcześniej
    zwolnionych przedsiębiorców (do 10 tys. zł miesięcznie)."
    - Source: Tier 1, art. 145m; Tier 3, https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/
      (`zwolniony-z-vat-ksef.md` fact 8; `koniec-limitu-10000-zl.md`).
    - Wording note: MF page says „przedsiębiorców"; działalność nierejestrowana is by definition not
      a registered przedsiębiorca. The obligation rests on art. 106ga ust. 1 („Podatnicy"), not on
      that page. Do not quote the page as if it named this group.
    - Confidence: HIGH. Live: no. Ania: yes.

11. **Faktura dla osoby prywatnej: poza obowiązkiem KSeF, bez daty końcowej.** Art. 106ga ust. 2 pkt
    4: obligation does not cover invoices to a „osoba fizyczna nieprowadząca działalności
    gospodarczej"; ust. 4 allows them in KSeF voluntarily (paraphrase only in KB). FAQ (KB
    verbatim): „Wystawianie w KSeF faktur na rzecz konsumentów nie jest obowiązkowe. Jeżeli jednak
    podatnik wyraża taką chęć to może taką fakturę wystawić w KSeF (w tym fakturę do paragonu)." If
    issued in KSeF, the consumer gets it outside KSeF in an agreed way, with a QR code (art. 106gb
    ust. 4; Podręcznik cz. II pkt 5.3).
    - Source: Tier 1, Dz.U. 2026 poz. 1263 art. 106ga ust. 2 pkt 4, ust. 4, art. 106gb ust. 4; Tier
      3, https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/
      (`faktura-dla-osoby-prywatnej-ksef.md` facts 1–3, 5).
    - Voluntary KSeF invoice requires a seller NIP (fact 13), so a seller with only PESEL can issue
      a consumer invoice only outside KSeF (COMBINATION of facts 11 and 13, MEDIUM).
    - Confidence: HIGH. Live: no. Ania: yes.

### D. NIP (point 4)

12. **Identyfikator: PESEL vs NIP.** KB extract text (pkt 1.2.1): „Podatnik VAT czynny → NIP";
    „Osoby fizyczne niebędące zarejestrowanymi podatnikami VAT → PESEL"; „Wyjątek: osoba prowadząca
    działalność nierejestrowaną zarejestrowana jako podatnik VAT lub prowadząca ewidencję na kasie →
    NIP". „Osoby prowadzące działalność nierejestrowaną mogą uzyskać NIP składając VAT-R + NIP-7 do
    naczelnika US." WAŻNE: „Zgłoszenia NIP-7 i VAT-R można złożyć przez e-Urząd Skarbowy (24/7). US
    nada NIP maksymalnie w ciągu 3 dni od otrzymania poprawnego zgłoszenia."
    - Source: Tier 2, Podręcznik cz. II pkt 1.2.1 (KB extract, ed. 2026-02-01). KB live check
      2026-11-02 (ed. 2026-08-06, s. 11): VAT-R „a następnie" NIP-7, status „VAT zwolniony" (stated
      there for najem prywatny; `najem-lokalu-ksef.md`).
    - Order of forms: the 2026-08-06 edition (per live check) says VAT-R „a następnie" NIP-7.
    - Confidence: HIGH. Live: no. Ania: yes.

13. **Obowiązek wystąpienia o NIP „zasadniczo dopiero 1 stycznia 2027 r."** Podręcznik cz. II
    (2026-08-06) s. 9, said of działalność nierejestrowana (fragment recorded in the KB live check
    of 2026-11-02, `najem-lokalu-ksef.md` l. 44–45). The full sentence and its stated reason are NOT
    IN KB. The published post `/blog/najem-lokalu-ksef` paraphrases: „Podręcznik, pisząc o
    działalności nierejestrowanej, podaje, że obowiązek wystąpienia o NIP pojawia się wtedy
    zasadniczo dopiero 1 stycznia 2027 r." and places it next to the 10 000 zł limit.
    - Source: Tier 2, Podręcznik KSeF 2.0 cz. II (06.08.2026), s. 9,
      https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
    - Context (why 1.01.2027: link to art. 145m, and whether „zasadniczo" refers to sellers above 10
      000 zł earlier): not recorded. Quote only the fragment.
    - Confidence: MEDIUM (fragment, context missing). Live: no (last read 2026-11-02). Ania: yes.

14. **Bez NIP sprzedawcy nie ma faktury w KSeF.** FAQ KSeF 2.0 Q14 (KB paraphrase): KSeF cannot
    issue an invoice without the seller's NIP (VAT-R and NIP-7 first); per the 2026-11-02 live check
    Q14 is a rental case. Fact 7 (faktura uproszczona) states the same for KSeF invoices.
    - Source: Tier 3, https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20
      (`zwolniony-z-vat-ksef.md` fact 14; `najem-lokalu-ksef.md` fact 15); Tier 2, Podręcznik cz. II
      pkt 1.2.1.
    - Confidence: HIGH (paraphrase only, no verbatim). Live: no. Ania: yes.

15. **„FAQ Q37" (działalność nierejestrowana needs NIP and VAT-R): NOT a KSeF FAQ.** It is Q37 of
    the podatki.gov.pl „Procedura szczególna SME – Pytania i odpowiedzi" (43 Q&A dated
    30.12.2024–29.01.2025), source S6 in `procedura-sme-zwolnienie-vat-ue.md` fact 10, recorded only
    as the paraphrase „działalność nierejestrowana needs NIP and VAT-R", in the context of using the
    EU SME procedure (VAT-R before the SME-P advance notification). Its wording is NOT IN KB.
    - Source: Tier 3,
      https://www.podatki.gov.pl/pozostale/procedura-szczegolna-sme/pytania-i-odpowiedzi
    - Use: at most as corroboration that a person in działalność nierejestrowana can register for
      VAT and get a NIP; do not cite it as a KSeF rule. Confidence: MEDIUM. Live: no (fetched
      2026-10-26). Ania: no.

### E. Dostęp do KSeF (point 5)

16. **Logowanie i uprawnienia.** Login to Aplikacja Podatnika via „Zaloguj przez login.gov.pl"
    (Profil Zaufany, mObywatel, bankowość elektroniczna, e-dowód) or „Zaloguj certyfikatem"; then
    choose the context identifier (e.g. NIP). Podręcznik cz. I pkt 3.2.1 (KB live check 2026-11-02):
    „Podatnik będący osobą fizyczną" gets owner permissions automatically; FAQ (KB verbatim): „Osoba
    fizyczna (podatnik) posiadający NIP ma dostęp do KSeF automatycznie".
    - Source: Tier 2, Podręcznik AP (01.01.2027, v2.7) ch. 4.1, pp. 14–16,
      https://ksef.podatki.gov.pl/media/tbtlt1yw/podrecznik-uzytkownika-aplikacji-podatnika-ksef-20-01012027.pdf
      ; Podręcznik cz. I (06.08.2026) pkt 3.2.1 / p. 57,
      https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf
      ; Tier 3, FAQ KSeF 2.0 (`logowanie-ksef.md` facts 1, 8, 10; `najem-lokalu-ksef.md` live check
      and fact 16).
    - Działalność nierejestrowana is not named in cz. I pkt 3.2.1; the wording „osoba fizyczna
      (podatnik) posiadający NIP" covers it textually. Confidence: HIGH for the wording, MEDIUM for
      applying it to this group (not named). Live: no. Ania: yes.

17. **Narzędzia bezpłatne.** FAQ page: „Nie. Ministerstwo Finansów zapewnia bezpłatne narzędzia –
    Aplikację Podatnika KSeF … i Aplikację Mobilną KSeF." Production: https://ap.ksef.mf.gov.pl/
    - Source: Tier 3,
      https://ksef.podatki.gov.pl/czy-trzeba-miec-platny-program-zeby-wystawiac-faktury-w-ksef/
      (`zwolniony-z-vat-ksef.md` fact 15). Whether e-mikrofirma serves persons without JDG: NOT IN
      KB. Mobile app issues invoices only in PLN (published post `/blog/aplikacja-mobilna-ksef`).
    - Confidence: HIGH. Live: no. Ania: yes.

### F. Kary (point 6)

18. **Art. 106ni: od 1.01.2028 (Dz.U. 2026 poz. 1745, ogłoszona 18.12.2026, w życie 31.12.2026);
    updated 2026-12-19. Historical heading: „w obowiązującej ustawie od 1.01.2027; UD477 nie jest
    prawem” (state as of 2026-12-10).** Penalty „do 100 % kwoty podatku wykazanego na tej fakturze
    wystawionej poza Krajowym Systemem e-Faktur", for an invoice without tax (the exempt seller's
    case) „do 18,7 % kwoty należności ogółem". MF announced 2026-09-16 deferral to end of 2027.
    UD477 (druk 3245) moves art. 106ni ust. 1–3, 5–7 to 1.01.2028: passed by the Sejm 2026-11-06
    without amendments (437/1/1), Senate no amendments 2026-11-26, sent to the President 2026-11-27;
    **not in Dz.U. as of 2026-12-10** (signature status not verifiable from the Sejm API) (entry
    into force 2026-12-31 once published).
    - Source: Tier 1, Dz.U. 2026 poz. 1263 art. 106ni, https://api.sejm.gov.pl/eli/acts/DU/2026/1263
      ; Tier 3,
      https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r
      ; bill https://legislacja.rcl.gov.pl/projekt/12414954 ,
      https://api.sejm.gov.pl/sejm/term10/processes/3245 (`sankcje-ksef-ud477.md` facts 1, 4, 5).
    - Confidence: HIGH (status as of 2026-12-10). Live: no (status may have changed on 2026-12-11).
      Ania: yes, one sentence + link `/blog/kary-ksef-2027-2028`.
    - **Update 2026-12-19:** signed 2026-12-16, published 18.12.2026 as Dz.U. 2026 poz. 1745 (art. 2
      pkt 2 lit. b: art. 106ni ust. 1–3 i 5–7 from 1.01.2028; art. 3: in force 31.12.2026); art.
      145m/145n not amended. https://dziennikustaw.gov.pl/DU/2026/1745 Tier 1. Confidence: HIGH.

### G. Kasa fiskalna (point 7)

19. **Faktury z kasy poza KSeF tylko do 31.12.2026; od 2027 kasa nie wystawia faktur.** Art. 145n
    ust. 1 (KB verbatim): „W okresie od dnia 1 lutego 2026 r. do dnia 31 grudnia 2026 r. podatnicy
    obowiązani do wystawiania faktur ustrukturyzowanych mogą wystawiać: 1) faktury elektroniczne lub
    faktury w postaci papierowej przy zastosowaniu kas rejestrujących; 2) paragony fiskalne uznane
    za faktury wystawione zgodnie z art. 106e ust. 5 pkt 3." Podręcznik cz. I s. 14: „Od 1 stycznia
    2027 r. Brak możliwości wystawiania faktur przy użyciu kas rejestrujących i uznawania za faktury
    uproszczone paragonów fiskalnych z NIP nabywcy." Relevance: per fact 12 a person in działalność
    nierejestrowana with a kasa has a NIP.
    - Source: Tier 1, Dz.U. 2026 poz. 1263 art. 145n ust. 1; Tier 2, Podręcznik cz. I (06.08.2026)
      s. 14 (`faktura-z-kasy-fiskalnej-ksef-2027.md` facts 1, 3).
    - When działalność nierejestrowana must use a kasa: NOT IN KB.
    - Confidence: HIGH. Live: no. Ania: marginal (one line + link).

### H. Definicja i limit działalności nierejestrowanej (point 8)

20. **NOT IN KB.** Art. 5 Prawa przedsiębiorców (definition, quarterly revenue limit as a percentage
    of the minimum wage) has not been extracted; the KB holds Prawo przedsiębiorców only for art. 19
    (`biala-lista-vat-przelew-15000-zl.md`, t.j. Dz.U. 2025 poz. 1480,
    https://api.sejm.gov.pl/eli/acts/DU/2025/1480/text.pdf, art. 7 ust. 1 mentioned in
    `sankcje-ksef-ud477.md`). Minimum wage 2027: not in KB (WATCHLIST lists it as a source to
    watch). The post should avoid amounts for the nierejestrowana limit, or a human must verify art.
    5 locally. Note: the VAT 240 000 zł limit (fact 2) and the nierejestrowana revenue limit are
    different limits; the KB does not state their relation.

## Live verification (2026-12-11)

Fetched live on 2026-12-11; overrides "Live: no" above where it conflicts.

- UD477: Sejm process 3245 ends at „Ustawę przekazano Prezydentowi do podpisu" (2026-11-27). Dz.U.
  2026 list (api.sejm.gov.pl/eli/acts/DU/2026, last pos. 1660 of 2026-12-10): not published.
  (Superseded: published 18.12.2026 as Dz.U. 2026 poz. 1745; see fact 18 update.)
- Dz.U. 2026 poz. 1263: art. 106b ust. 2, ust. 3 pkt 2 (3 months, incl. payment), 106ga ust. 2 pkt 4
  and ust. 4, 106ni (100% / 18,7%, from 1.01.2027 in this text; 1.01.2028 per Dz.U. 2026 poz. 1745),
  113 ust. 1, 5, 9, 13 (pkt 2 lit. a–d: prawnicze, doradztwo, jubilerskie, ściąganie długów; pkt 1
  lit. a → załącznik nr 12 incl. CN 7113 artykuły biżuteryjne z metalu szlachetnego), 145m, 145n:
  confirmed. Poz. 1270 (from 1.01.2027) changes in art. 106b ust. 3 pkt 2 only „art. 117 pkt 1" →
  „art. 117 ust. 1 pkt 1" and adds art. 113 ust. 1a (art. 13 ust. 3 counted into the limit; 2026
  sales under old rules, art. 5). Poz. 1446 and 1509 do not touch 106b, 106ga, 106ni, 113 ust. 1–13,
  145m, 145n.
- Podręcznik cz. II (06.08.2026) s. 8–12 verbatim: NIP exception for nierejestrowana with VAT
  registration or kasa rejestrująca; „obowiązek wystąpienia o NIP u tych podmiotów, wystąpi
  zasadniczo dopiero 1 stycznia 2027 r., ponieważ [art. 145m limit]"; registration „ze statusem »VAT
  zwolniony«"; NIP within 3 days; rachunek „co do zasady, do czynności nieobjętych VAT", three
  categories (art. 6, podmioty niedziałające jako podatnicy, rolnicy ryczałtowi).
- FAQ KSeF 2.0: no hit for „nierejestrowan"; „Czynności zwolnione z VAT są dokumentowane fakturą …
  nie rachunkiem"; „NIP sprzedawcy jest obowiązkowy"; „Osoba fizyczna (podatnik) posiadający NIP ma
  dostęp do KSeF automatycznie".
- MF Najczęstsze pytania: consumer invoices not counted in 10 000 zł; once exceeded, all later
  invoices in KSeF even if a later month stays under.
- Podręcznik cz. I pkt 3.2.1: owner permissions automatic, login via Węzeł krajowy or qualified
  signature. Podręcznik Aplikacji Podatnika rozdz. 4.1: choose login.gov.pl or certificate, then
  enter the context (NIP), then Profil Zaufany / mObywatel / bankowość / e-dowód.

## Unsettled Questions (do not answer definitively)

- **Whether a person in działalność nierejestrowana issues invoices at all (backlog premise
  UNVERIFIED):** KB answer = only on request (exempt) or voluntarily (facts 4–6). No MF source in
  the KB addresses a nierejestrowana seller specifically beyond pkt 1.2.1; not contradicted.
- **Full context of cz. II s. 9 „zasadniczo dopiero 1 stycznia 2027 r."** (fact 13): what
  „zasadniczo" excludes, and whether a seller above 10 000 zł/month in 2026 had to apply earlier.
- **Buyer status:** whether a person in działalność nierejestrowaną (or with najem prywatny), when
  BUYING, counts as „osoba fizyczna nieprowadząca działalności gospodarczej" under art. 106ga ust. 2
  pkt 4, or whether an invoice to such a buyer is in mandatory KSeF (with BrakID or PESEL). GAP
  carried over from `faktura-dla-osoby-prywatnej-ksef.md` fact 9.
- **Seller side mirror:** the KB does not say whether invoices from a nierejestrowana seller to a
  business buyer qualify for any exclusion other than art. 145m (none found).
- **Invoice for a 2026 sale requested and issued in January 2027** (3-month window): by wording art.
  145m covers only invoices issued by 31.12.2026; MF has not addressed it
  (`zwolniony-z-vat-ksef.md`).
- **Automatic owner permissions** for a natural person with NIP but no CEIDG entry: textually
  covered by „Osoba fizyczna (podatnik) posiadający NIP", not named explicitly (fact 16).
- **Does obtaining NIP via VAT-R/NIP-7 create other obligations** (e.g. VAT returns/JPK for an
  exempt taxpayer, CEIDG duties): NOT IN KB. Do not state.
- **Art. 113 ust. 13 exclusions** and kasa obligations for nierejestrowana: NOT IN KB (facts 3, 19).
- **Art. 5 Prawa przedsiębiorców limit**: NOT IN KB (fact 20).
- Resolved 2026-12-19: UD477 published (Dz.U. 2026 poz. 1745) (fact 18).

## Not fetched live (human must check locally before publishing)

Nothing was fetched on 2026-12-11. Check:

- Ustawa o VAT, Dz.U. 2026 poz. 1263 (https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf ; ISAP
  https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001263): art. 15 ust. 1–2, art. 106b
  ust. 1–3 (and the 1.01.2027 wording after Dz.U. 2026 poz. 1270), art. 106ga ust. 1, ust. 2 pkt 4,
  ust. 4, art. 106gb ust. 4, art. 106ni, art. 113 ust. 1, 5, 9, 13, art. 145m, art. 145n.
- Podręcznik KSeF 2.0 cz. II (06.08.2026), s. 9–11 (pkt 1.2.1, full sentence with „zasadniczo
  dopiero 1 stycznia 2027 r."), pkt 1.3:
  https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf
- Podręcznik KSeF 2.0 cz. I (06.08.2026), pkt 3.2.1 and s. 14:
  https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf
- FAQ KSeF 2.0 (Q10, Q12, Q14, Q22; uprawnienia section):
  https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20 — and search it for „nierejestrowan".
- MF Najczęstsze pytania: https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/
- MF Etapy wdrożenia: https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/
- SME FAQ Q37 (wording):
  https://www.podatki.gov.pl/pozostale/procedura-szczegolna-sme/pytania-i-odpowiedzi
- UD477 as published: https://dziennikustaw.gov.pl/DU/2026/1745 (process:
  https://api.sejm.gov.pl/sejm/term10/processes/3245)
- Prawo przedsiębiorców art. 5 (definition and limit of działalność nierejestrowana) and the 2027
  minimum wage: no URL in KB; a human must locate the current consolidated text (the KB has t.j.
  Dz.U. 2025 poz. 1480, https://api.sejm.gov.pl/eli/acts/DU/2025/1480/text.pdf , checked only for
  art. 19; later amendments 2025 poz. 1795, 1826; 2026 poz. 507 listed in
  `biala-lista-vat-przelew-15000-zl.md`).

## Already covered in published posts (link, don't restate)

- `/blog/zwolniony-z-vat-ksef` „Zwolniony z VAT też wystawia faktury w KSeF" — exemption ≠ KSeF
  exemption, faktura na żądanie, rachunek vs faktura.
- `/blog/najem-lokalu-ksef` „Kiedy faktura za lokal użytkowy trafia do KSeF?" — closest sibling: no
  CEIDG, PESEL → NIP via VAT-R + NIP-7, s. 9 „zasadniczo dopiero 1 stycznia 2027 r.", login.
- `/blog/faktura-dla-osoby-prywatnej-ksef` „Faktura dla osoby prywatnej nie musi trafić do KSeF" —
  consumer exclusion, voluntary KSeF, QR; already lists the nierejestrowana-buyer question as open.
- `/blog/ksef-limit-10000-zl` „Limit 10 000 zł w KSeF liczysz miesięcznie i brutto" — how to count.
- `/blog/koniec-limitu-10000-zl` „Przygotuj się na koniec limitu 10 000 zł w KSeF" — what changes on
  1.01.2027.
- `/blog/kary-ksef-2027-2028` „Kary za KSeF od 2028? Prezydent podpisał ustawę" — art. 106ni, UD477.
- `/blog/faktura-z-kasy-fiskalnej-ksef-2027` „Od 2027 r. fakturę do paragonu z NIP wystawisz w KSeF"
  — art. 145n, kasa.
- `/blog/ksef-dla-jdg` „Czy twoja JDG musi wystawiać faktury w KSeF?" — JDG counterpart.
- `/blog/ryczalt-ksef` „Ryczałt bez VAT też nie zwalnia z KSeF".
- `/blog/ksef-checklist-przygotowanie` „Lista kontrolna KSeF przed 1 stycznia 2027 r."
- `/blog/aplikacja-mobilna-ksef` „Aplikacja mobilna KSeF wystawi fakturę tylko w zł".
- `/guides/logowanie-ksef` „Logowanie do KSeF 2.0 przez Profil Zaufany".
- `/guides/aplikacja-podatnika-ksef-pierwsza-faktura` „Pierwsza faktura w Aplikacji Podatnika krok
  po kroku".
- `/blog/kontekst-logowania-ksef` „Jaki NIP wpisać w kontekście logowania KSeF?"

## Warning: Common Misconceptions

- **„Bez firmy nie dotyczy mnie VAT ani KSeF."** MF: działalność nierejestrowana = podatnik VAT
  (fact 1); a faktura dla firmy idzie do KSeF (facts 8, 10).
- **„Muszę wystawiać faktury każdemu."** Zwolniony wystawia tylko na żądanie (facts 4, 5).
- **„Wystawię rachunek."** MF: dokument dla sprzedaży zwolnionej to faktura (fact 6).
- **„Wystawię w KSeF na PESEL."** KSeF wymaga NIP sprzedawcy (facts 13, 14).
- **„Limit 10 000 zł działa w 2027."** Kończy się 31.12.2026 (facts 9, 10).
- **„Kary od 1.01.2027."** Outdated since Dz.U. 2026 poz. 1745 (18.12.2026): from 1.01.2028 (fact
  18). (Earlier entry „Kary od 2028 to już prawo" — not as of 2026-12-10 — was correct then.)
- **Limit działalności nierejestrowanej = limit 240 000 zł.** Different limits; the first is not in
  KB (fact 20).
