# Research Brief: Biuro rachunkowe i KSeF, podział pracy

**Requested by:** Orchestrator (branch `content/six-new-posts`) **Date:** 2026-10-26 **For
content:** Blog post `biuro-rachunkowe-ksef-kto-co-robi` **Freshness:** 2026-10-26 (ustawa o VAT
Dz.U. 2026 poz. 1263; Podręcznik KSeF 2.0 cz. I-III i FAQ MF w wersjach pobranych 2026-10-26)

**Target query:** „biuro rachunkowe KSeF kto pobiera faktury”, „czy muszę wysyłać faktury księgowej
KSeF” **Personas:** Ania (JDG, graficzka, kilka faktur w miesiącu), pani Krystyna (biuro rachunkowe)

**Scope:** who does what between a JDG and its accounting office. Step-by-step granting of
permissions, receiving, offline/outage, scam invoices and deduction from non-KSeF invoices are
covered by existing briefs (`uprawnienia-ksef-ksiegowa.md`, `jak-odebrac-fakture-ksef.md`,
`awaria-ksef-offline.md`, `falszywe-faktury-ksef.md`, `faktura-poza-ksef-odliczenie-vat.md`); this
brief only adds or re-verifies what the overview needs.

## Answer in two sentences

Biuro z uprawnieniem „dostęp do faktur” (w Aplikacji Podatnika „przeglądanie faktur”) samo pobiera z
KSeF wszystkie faktury sprzedażowe i zakupowe klienta, więc faktur z KSeF nie trzeba mu już
przesyłać; wystawia faktury tylko wtedy, gdy klient da mu też uprawnienie do wystawiania. Klient
nadal dostarcza biuru dokumenty, których w KSeF nie ma (m.in. faktury dla konsumentów wystawione
poza KSeF, faktury od zagranicznych sprzedawców, faktury z limitu 10 000 zł i z kas do 31.12.2026),
a błędy na fakturach zakupowych poprawia wyłącznie sprzedawca fakturą korygującą.

## Sources fetched (2026-10-26, all HTTP 200)

| Short name | Document                                                                                   | URL                                                                                                                       | Tier |
| ---------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- | ---- |
| VAT        | Ustawa o VAT, tekst jednolity Dz.U. 2026 poz. 1263                                         | https://api.sejm.gov.pl/eli/acts/DU/2026/1263/text.pdf                                                                    | T1   |
| cz. I      | Podręcznik KSeF 2.0 cz. I, rozpoczęcie korzystania (06.08.2026)                            | https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf            | T2   |
| cz. II     | Podręcznik KSeF 2.0 cz. II, wystawianie i otrzymywanie (06.08.2026)                        | https://ksef.podatki.gov.pl/media/rronoxyt/podrecznik-ksef-20-cz-ii-wystawianie-i-otrzymywanie-faktur-w-ksef-06082026.pdf | T2   |
| cz. III    | Podręcznik KSeF 2.0 cz. III, dodatkowe funkcjonalności (06.11.2026)                        | https://ksef.podatki.gov.pl/media/pr2dfos2/podrecznik-ksef-20-cz-iii-dodatkowe-funkcjonalnosci-ksef-06112026.pdf          | T2   |
| AP         | Podręcznik użytkownika Aplikacji Podatnika KSeF 2.0 (06.08.2026)                           | https://ksef.podatki.gov.pl/media/qocjn3ai/podrecznik-uzytkownika-aplikacji-podatnika-ksef-20_06082026.pdf                | T2   |
| FAQ-NP     | MF „Najczęstsze pytania” (numbered 1-…)                                                    | https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/                                                                | T3   |
| FAQ 2.0    | MF „Pytania i odpowiedzi KSeF 2.0” (numbering restarts per section; cite by question text) | https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20/                                                                 | T3   |
| Ulotka     | MF ulotka „Pracownicy i Księgowi, 3 proste kroki”                                          | https://ksef.podatki.gov.pl/media/oxaev3up/ksef_dostep_pracownicy-i-ksiegowi.pdf                                          | T3   |

Page numbers for the Podręcznik are the printed page numbers (footer), checked in
`pdftotext -layout` output.

## Key Facts

### A. Three cooperation models described by MF

| #   | Fact                                                                                                                                                                                                                                                                                                          | Source                                                                                          | Confidence |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------- |
| A1  | MF lists three options for a taxpayer working with an accounting office, which „różnią się zakresem odpowiedzialności stron (podatnika i biura rachunkowego)”.                                                                                                                                                | cz. I, s. 20                                                                                    | High       |
| A2  | Option 1: taxpayer has a program integrated with API KSeF 2.0, issues and receives invoices himself, checks purchase invoices for VAT deduction and costs, and passes sales and purchase invoices to the office „w uzgodniony sposób i w określonych terminach”. Office does not issue or download from KSeF. | cz. I, s. 20                                                                                    | High       |
| A3  | Option 2: as option 1, but taxpayer granted the office „uprawnienie do dostępu do faktur”. Office „pobiera więc z KSeF faktury sprzedażowe i zakupowe danego podatnika, księguje je oraz przygotowuje rozliczenia podatkowe”, without issuing.                                                                | cz. I, s. 20                                                                                    | High       |
| A4  | Option 3: taxpayer has no integrated program; granted the office permission to issue and to access invoices. Office „z udziałem swoich pracowników wystawia faktury podatnika w KSeF”, downloads sales and purchase invoices, books them and prepares tax settlements.                                        | cz. I, s. 20                                                                                    | High       |
| A5  | MF suggests reviewing who issues, who accepts and checks purchase invoices, who includes them in VAT and income tax, and which path an invoice takes until booking and payment, before granting permissions.                                                                                                  | cz. I, s. 20                                                                                    | High       |
| A6  | FAQ: for a business owner without internet or computer skills, „jedną z opcji jest nadanie uprawnień innej osobie do wystawiania faktur np. pracownikowi biura rachunkowego”. Internet is necessary to issue in KSeF.                                                                                         | FAQ 2.0, question „Jak będą mogły wystawić fakturę osoby … nieposiadające dostępu do internetu” | High       |

Verbatim (cz. I, s. 20, option 2): „Biuro rachunkowe w tym modelu nie bierze udziału w wystawianiu
faktur w KSeF, lecz w ich pobieraniu z systemu.”

### B. Permission types relevant to an office

| #   | Fact                                                                                                                                                                                                                                                                                                                                          | Source                                                                                                                                | Confidence |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| B1  | Art. 106nb: KSeF may be used by the taxpayer, „podmioty wskazane przez podatnika”, persons indicated in ZAW-FA, and others indicated by authorised natural persons.                                                                                                                                                                           | VAT art. 106nb                                                                                                                        | High       |
| B2  | „Wystawianie faktur” covers online invoices and OFFLINE modes (offline24, niedostępność, tryb awaryjny). Holders: taxpayer by default; also e.g. „podmiot wskazany przez podatnika (np. biuro rachunkowe) oraz osoba fizyczna wskazana przez ten podmiot”.                                                                                    | cz. I, s. 54                                                                                                                          | High       |
| B3  | „Dostęp do faktur” lets the holder see the list of the taxpayer's invoices and download them. Issuing and access are two separate permissions; either can be granted alone. Access „obejmuje dostęp do wszystkich faktur danego podatnika, w tym jego faktur sprzedażowych jak i faktur zakupowych”.                                          | cz. I, s. 55 (WAŻNE box)                                                                                                              | High       |
| B4  | „Zarządzanie uprawnieniami” includes „przeglądanie uprawnień”. (Existing brief: it is a single permission covering granting and revoking; holder may grant to others.) Only a natural person can hold it (cz. I s. 53); the AP form for an entity (biuro by NIP) offers only wystawianie and przeglądanie faktur (AP pkt 5.5.2.7, tabela 32). | cz. I, s. 54; existing brief `uprawnienia-ksef-ksiegowa.md` #10                                                                       | High       |
| B5  | MF leaflet lists three grantable permission groups for employees and cooperating firms: wystawianie faktur, przeglądanie faktur, zarządzanie uprawnieniami.                                                                                                                                                                                   | Ulotka                                                                                                                                | High       |
| B6  | Granting/revoking: electronically in AP KSeF 2.0 or in commercial programs integrated with API KSeF 2.0; ZAW-FA (paper or electronic) „wyłącznie w określonych sytuacjach”. Choice of tool belongs to the taxpayer.                                                                                                                           | cz. I, s. 56                                                                                                                          | High       |
| B7  | AP path for an office: Uprawnienia, Nadaj uprawnienie, „Podmiotowi do wystawiania i przeglądania faktur”, NIP and full name, scope; option „z prawem do dalszego przekazywania uprawnienia” lets the office delegate to employees.                                                                                                            | FAQ-NP pyt. 17                                                                                                                        | High       |
| B8  | FAQ: an office issuing my invoices does not need per-employee permissions from me: grant the whole entity and allow delegation; „Wtedy to biuro wskaże osoby, które w praktyce będą wystawiać Twoje faktury.”                                                                                                                                 | FAQ 2.0, question „Biuro rachunkowe wystawia moje faktury. Czy muszę każdemu pracownikowi biura nadawać uprawnienia osobno?”          | High       |
| B9  | Delegation by an intermediary covers only issuing and access; the office authenticates in its own context and chooses one client or all clients; the employee cannot delegate further. „Korzystanie z opisanego rozwiązania jest dobrowolne” and avoids updating each client's permissions when office staff change.                          | cz. I, s. 74-75                                                                                                                       | High       |
| B10 | JDG cannot share her own KSeF certificate with her accountant: „Certyfikat KSeF jest osobistym elektronicznym poświadczeniem tożsamości … Księgowej trzeba nadać uprawnienia w inny sposób.”                                                                                                                                                  | FAQ 2.0, question „Prowadzę jednoosobową działalność gospodarczą. Pobrałam certyfikat KSeF. Czy mogę go udostępnić swojej księgowej…” | High       |
| B11 | Certificates issued to natural persons may not be shared; in the MF example the accountant uses her own type 2 certificate when issuing OFFLINE on behalf of the company, so the QR code shows the invoice was issued by an authorised person.                                                                                                | cz. I, s. 48 (przykład 18)                                                                                                            | High       |
| B12 | ZAW-FA is not needed for a JDG (natural person) to grant permissions; it is for non-natural persons without a qualified seal and for own-signature fingerprints. (Re-used from existing brief, verified there against cz. I s. 57-60 and Dz.U. 2025 poz. 1815 § 5.)                                                                           | existing brief #2, #12                                                                                                                | High       |

### C. Revoking and changing office

| #   | Fact                                                                                                                                                                                                                                 | Source                                                      | Confidence |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | ---------- |
| C1  | Permissions can be revoked; only a person with „zarządzanie uprawnieniami” can revoke.                                                                                                                                               | FAQ-NP pyt. 18                                              | High       |
| C2  | If the client revokes the intermediary's permission, nobody authorised indirectly by that office can serve the client; the employees' permissions stay granted but inactive („przerwanie” łańcucha). Chain checked at session start. | cz. I, s. 77-78 (przykład 29)                               | High       |
| C3  | Accountant's KSeF certificate stays valid when one client revokes her permissions; she can then authenticate only in contexts where she still holds permissions (or her own).                                                        | FAQ 2.0 certificate question 10; cz. I, s. 49 (przykład 20) | High       |
| C4  | AP: Zarządzaj uprawnieniami, select, „Odbierz uprawnienie”. (Existing brief #11, AP s. 160-161.)                                                                                                                                     | AP s. 160-161                                               | High       |

### D. What the office does not see in KSeF (documents the client must still hand over)

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Source                                                                                                                                | Confidence |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| D1  | Art. 106ga ust. 2: obligation does not apply to invoices issued by a taxpayer without seat/fixed establishment in Poland (pkt 1, 2), in special procedures (OSS/IOSS etc., pkt 3), „na rzecz nabywcy … będącego osobą fizyczną nieprowadzącą działalności gospodarczej” (pkt 4), cases from the art. 106s regulation (pkt 5), art. 113a SME scheme (pkt 6). Ust. 3: then electronic or paper invoices. Ust. 4: in pkt 1, 2 and 4 the taxpayer may issue in KSeF. | VAT art. 106ga ust. 2-4                                                                                                               | High       |
| D2  | Art. 145m: 1.04-31.12.2026 taxpayers may issue electronic/paper invoices if monthly sales incl. tax documented by them ≤ 10 000 zł; right lost from the invoice that exceeds it.                                                                                                                                                                                                                                                                                 | VAT art. 145m                                                                                                                         | High       |
| D3  | Art. 145n: 1.02-31.12.2026 invoices from cash registers and receipts (paragony) treated as invoices under art. 106e ust. 5 pkt 3 may be issued outside KSeF.                                                                                                                                                                                                                                                                                                     | VAT art. 145n ust. 1                                                                                                                  | High       |
| D4  | Not sent to KSeF: pro forma, noty obciążeniowe, noty uznaniowe, faktury wewnętrzne, dowody wewnętrzne, unstructured attachments.                                                                                                                                                                                                                                                                                                                                 | cz. II, pkt 1.1, s. 6 (WAŻNE)                                                                                                         | High       |
| D5  | Date of receipt of an invoice received outside KSeF = date of actual receipt (relevant to deduction, art. 86 ust. 10b pkt 1).                                                                                                                                                                                                                                                                                                                                    | cz. II, pkt 1.7, s. 29-30; existing brief `faktura-poza-ksef-odliczenie-vat.md`                                                       | High       |
| D6  | Offline modes: invoice gets a KSeF number only after it is sent (offline24 next business day, awaria 7 business days after end, awaria całkowita never sent). Covered in `awaria-ksef-offline.md`; overview only links.                                                                                                                                                                                                                                          | existing brief                                                                                                                        | High       |
| D7  | Art. 106ga ust. 2 pkt 5 with Dz.U. 2025 poz. 1740 § 2: no KSeF obligation for e.g. simplified invoices for paid motorways (pkt 1) and single-journey passenger tickets (rail, road, sea, inland, ferry, air; pkt 2).                                                                                                                                                                                                                                             | Rozporządzenie MFiG 7.12.2025, Dz.U. 2025 poz. 1740, § 2 (https://api.sejm.gov.pl/eli/acts/DU/2025/1740/text.pdf, fetched 2026-10-26) | High       |

### E. Errors, scams, monitoring

| #   | Fact                                                                                                                                                                                                                                                                                                                                                                                                                            | Source                            | Confidence |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---------- |
| E1  | Invoice in KSeF cannot be edited; the only way to fix it is a corrective invoice. „Od 1 lutego 2026 r. nie funkcjonują już również noty korygujące”; the corrective invoice is issued by „podatnika – wystawcę faktury pierwotnej”.                                                                                                                                                                                             | cz. II, pkt 1.6.2, s. 18          | High       |
| E2  | Wrong buyer NIP: seller issues a corrective invoice „do zera” and a new invoice with correct data; no correction of NIP to another NIP.                                                                                                                                                                                                                                                                                         | cz. II, pkt 1.6.3-1.6.4, s. 19-20 | High       |
| E3  | KSeF has no accept/reject option; disputes are settled „całkowicie poza systemem”; seller must correct errors under art. 106j ust. 1.                                                                                                                                                                                                                                                                                           | cz. II, pkt 6.3, s. 97-98         | High       |
| E4  | KSeF sends no notifications of new invoices; the program must poll KSeF.                                                                                                                                                                                                                                                                                                                                                        | cz. II, pkt 6.4, s. 98; FAQ 2.0   | High       |
| E5  | Buyer or person/entity authorised by it may download an invoice repeatedly; the seller does not learn whether/how often it was downloaded.                                                                                                                                                                                                                                                                                      | cz. II, pkt 6.5, s. 98            | High       |
| E6  | A scam invoice may be reported by „osoba lub podmiot, który posiada w KSeF uprawnienia do dostępu do faktur w danym kontekście (np. nabywca lub jego pracownik)”; reporting is optional. Not scams: invoices issued by mistake (incl. wrong buyer), disputed invoices (quantity, price, rate…), renewed subscriptions, refunded transactions, purchases on the business's data by someone else when the transaction took place. | cz. III, pkt 7.1-7.2, s. 78-79    | High       |

### F. Contracts

| #   | Fact                                                                                                                                                                                                                            | Source       | Confidence |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------- |
| F1  | MF recommends reviewing contracts with counterparties for consistency with KSeF rules („wskazana jest aktualizacja treści tych dokumentów (umów)”). This passage concerns contracts with trading partners, not with the office. | cz. I, s. 19 | High       |
| F2  | No MF document found that prescribes the content of a contract with an accounting office. Any list of clauses in the post is our practical advice and must be labelled as such.                                                 | (absence)    | High       |

## Unsettled / unverified

- Whether a new office with „dostęp do faktur” sees invoices issued before the permission was
  granted. cz. I s. 55 says access covers „wszystkich faktur danego podatnika”; we found no MF
  sentence limiting it to invoices after the grant date, but also no sentence stating explicitly
  that history is visible. Post may say: MF describes access as covering all of the taxpayer's
  invoices.
- How KSeF displays which person issued an invoice: only the cz. I przykład 18 sentence („w KSeF
  widoczne będą dane konkretnej osoby fizycznej”), in a company context. Not used in the post.
- Whether AP lets the office issue offline invoices: existing brief `awaria-ksef-offline.md` says AP
  issues only online per MF; not re-verified here, post only links.
- Liability split (civil) between client and office for late or wrong invoices: not an MF topic;
  depends on the contract. Not stated as fact.
- Penalties (art. 106ni ust. 1–3, 5–7) for the issuer apply from 1.01.2028: UD477 (druk 3245)
  published 18.12.2026 as Dz.U. 2026 poz. 1745, in force 31.12.2026 (updated 2026-12-19; on
  2026-10-26 it was not passed). See `sankcje-ksef-ud477.md`. Post does not need it beyond a
  mention, if any.

## Suggested Sources Section

Ustawa o VAT (Dz.U. 2026 poz. 1263); Podręcznik KSeF 2.0 cz. I, II, III; Podręcznik AP; FAQ-NP; FAQ
2.0; ulotka „Pracownicy i Księgowi” (URLs in the table above).

## Misconceptions to avoid

- „Biuro z dostępem do faktur widzi wszystko, więc nic nie przesyłam.” Wrong for documents outside
  KSeF (D1-D4).
- „Biuro może wystawić notę korygującą do błędnej faktury zakupowej.” No: noty korygujące do not
  exist since 1.02.2026; only the seller corrects (E1).
- „Wystarczy dać księgowej mój certyfikat KSeF.” No (B10).
- „Do nadania uprawnień biuru JDG składa ZAW-FA.” No (B12).
- „Biuro dostanie powiadomienie o nowej fakturze z KSeF.” Not from KSeF (E4); only if its program
  offers it.
