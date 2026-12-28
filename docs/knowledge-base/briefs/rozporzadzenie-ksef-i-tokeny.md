# Research Brief: Rozporządzenie w sprawie KSeF (Dz.U. 2025 poz. 1815) i przyszłość tokenów

**Requested by:** weekly knowledge refresh **Date:** 2026-10-07 **Freshness:** 2026-12-28 (amending
regulation Dz.U. 2026 poz. 1771 published 23.12.2026, read live in full from the Dz.U. PDF and ELI
on 2026-12-28, see "Enacted 2026-12-23: Dz.U. 2026 poz. 1771"; changelog 2.11.1 and OpenAPI as of
2026-12-23, facts 3–5 of the live check; RCL not re-read, request rejected 2026-12-28) **For
content:** updates of posts and briefs on tokens vs certificates

**Target query:** "tokeny KSeF po 2026", "czy tokeny KSeF będą działać w 2027"

**Answer in two sentences:** The amending regulation of 21.12.2026 (Dz.U. 2026 poz. 1771, published
23.12.2026) keeps the old-type tokens in a transition period: authentication with them is allowed
until 29.12.2027, tokens generated before 1.01.2027 are valid until 30.11.2027, and tokens of this
type can still be generated from 1.01.2027 to 30.09.2027 with 90 days' validity (§ 1 pkt 4, new § 13
ust. 1 pkt 1, ust. 1a and ust. 3, in force 31.12.2026). From 1.01.2027 a permanent „token KSeF”
becomes an authentication method (§ 6 ust. 1 pkt 5), generated after logging in with węzeł krajowy,
a qualified signature/seal or a KSeF certificate, valid for the period chosen by its creator but no
longer than 365 days, and 90 days when no period is chosen (§ 6 ust. 2d).

**What changes the answer:** a further amendment of Dz.U. 2025 poz. 1815; the API changelog dates
for `rev2` endpoints (DEMO 30.12.2026, PROD 01.01.2027) and old-endpoint withdrawal (30.09.2027) are
technical and can move independently of the regulation.

## Enacted 2026-12-23: Dz.U. 2026 poz. 1771 (read 2026-12-28)

Source: Rozporządzenie Ministra Finansów i Gospodarki z dnia 21 grudnia 2026 r. zmieniające
rozporządzenie w sprawie korzystania z Krajowego Systemu e-Faktur, Dz.U. 2026 poz. 1771 (ogłoszone
23.12.2026; podpis „wz. J. Neneman”), legal basis art. 106r VAT Act. PDF (2 pp.):
https://dziennikustaw.gov.pl/DU/2026/1771/D2026000177101.pdf; ELI:
https://api.sejm.gov.pl/eli/acts/DU/2026/1771 (status „obowiązujący”, `entryIntoForce` 2027-01-01,
comment „§ 1 pkt 4 wchodzi w życie z dniem 31 grudnia 2026 r.”, „Akty zmienione”: DU/2025/1815 as of
2027-01-01). Tier 1 (binding law). All facts below: Confidence HIGH (read in the act text) unless
stated. Page numbers: PDF p. 1–2.

- E1. **Transitional old-type tokens, authentication until 29.12.2027** (§ 1 pkt 4 lit. a, p. 2): in
  § 13 ust. 1 pkt 1 „wyrazy „31 grudnia 2026 r.” zastępuje się wyrazami „29 grudnia 2027 r.””. § 13
  ust. 1 pkt 1 of Dz.U. 2025 poz. 1815 thus reads: „Do: 1) dnia 29 grudnia 2027 r. do
  uwierzytelniania się podmiotów korzystających z Krajowego Systemu e-Faktur może służyć ciąg znaków
  alfanumerycznych, o którym mowa w § 5 ust. 1 pkt 4 rozporządzenia Ministra Finansów z dnia 27
  grudnia 2021 r. […]” (consolidated reading, not an official consolidated text). § 13 ust. 2 is not
  amended: after authenticating this way no KSeF certificate can be generated. Ania-relevant: yes.
- E2. **Old-type tokens can still be generated 1.01–30.09.2027** (§ 1 pkt 4 lit. b, new § 13 ust.
  1a, p. 2): „W okresie od dnia 1 stycznia 2027 r. do dnia 30 września 2027 r. do uwierzytelniania
  się podmiotów korzystających z Krajowego Systemu e-Faktur może być wytwarzany ciąg znaków
  alfanumerycznych, o którym mowa w § 5 ust. 1 pkt 4 rozporządzenia Ministra Finansów z dnia 27
  grudnia 2021 r. […]”. Ania-relevant: yes.
- E3. **Validity of old-type tokens** (§ 1 pkt 4 lit. c, new § 13 ust. 3, p. 2): such a token
  „wytworzony: 1) przed dniem 1 stycznia 2027 r. jest ważny do dnia 30 listopada 2027 r.; 2) od dnia
  1 stycznia 2027 r. do dnia 30 września 2027 r. jest ważny 90 dni od dnia jego wytworzenia.”
  Ania-relevant: yes. Arithmetic (not stated in the act): a token generated on 30.09.2027 + 90 days
  ends on 29.12.2027, the end date of § 13 ust. 1 pkt 1 (E1).
- E4. **Definition „token KSeF”** (§ 1 pkt 1, new § 2 pkt 5a, p. 1): „tokenie KSeF – rozumie się
  przez to wytworzony przy użyciu Krajowego Systemu e-Faktur ciąg znaków służący jako narzędzie
  uwierzytelniania się w Krajowym Systemie e-Faktur”.
- E5. **Token KSeF as a permanent authentication method** (§ 1 pkt 3 lit. a, new § 6 ust. 1 pkt 5,
  p. 1): „tokena KSeF wytworzonego po uwierzytelnieniu się w sposób, o którym mowa w pkt 1–4, przez
  podatnika lub osoby fizyczne i inne podmioty uprawnione” (pkt 1–4: węzeł krajowy, qualified
  signature, qualified seal, KSeF certificate). In force 2027-01-01. Ania-relevant: yes.
- E6. **Validity of a token KSeF: max 365 days, default 90** (new § 6 ust. 2d, p. 2): „Token KSeF
  jest ważny przez okres wskazany przez podmiot, który go wytworzył, jednak nie dłużej niż 365 dni
  od dnia jego wytworzenia lub od wskazanej przez ten podmiot daty początkowej jego ważności. W
  przypadku braku wskazania przez podmiot, który wytworzył token KSeF, okresu ważności tego tokena
  jest on ważny przez 90 dni od dnia jego wytworzenia.” (The PDF prints „niedłużej” as one word.)
  The act does not mention the 24 h approval step or the 100-tokens-per-context limit; those exist
  only in the API specification (live check item 4 below; `tokeny-ksef-po-2026.md` fact 15).
  Ania-relevant: yes.
- E7. **KSeF certificate validity wording** (§ 1 pkt 3 lit. b, § 6 ust. 2, p. 2): „nie dłużej niż 2
  lata od daty jego wytworzenia lub od wskazanej przez podatnika daty początkowej jego
  obowiązywania” replaced with „2 lata od daty jego wytworzenia lub od wskazanej przez podmiot,
  który go wytworzył, daty początkowej jego ważności”. The rest of ust. 2 („i może być odnowiony w
  okresie jego ważności”) is unchanged. Ania-relevant: marginal.
- E8. **Scope limits for certificates and tokens** (new § 6 ust. 2a–2c, p. 2): tools „mogą być
  używane tylko w granicach posiadanych uprawnień” (2a); „Certyfikat KSeF może być wytworzony z
  ograniczeniem używania przez podmiot upoważniony do wystawiania elektronicznych faktur
  ustrukturyzowanych” (2b); certificate and token „mogą być wytworzone i pobrane z ograniczeniem ich
  używania […] w ramach wskazanego: 1) numeru identyfikacji podatkowej (NIP) podmiotu lub 2)
  unikalnego identyfikatora zakładu (oddziału) […], o którym mowa w § 4 ust. 8 pkt 2” (2c). The act
  does not name Peppol in 2b. Ania-relevant: no.
- E9. **Technical details left to the API specification** (new § 6 ust. 3, p. 2): „Szczegółowy opis
  wymagań technicznych dla certyfikatu KSeF i tokena KSeF oraz opis sposobu poboru certyfikatu KSeF
  z Krajowego Systemu e-Faktur i opis sposobu wytworzenia tokena KSeF zawiera specyfikacja
  oprogramowania interfejsowego.”
- E10. **New permission „obsługi identyfikatorów zbiorczych”** (§ 1 pkt 2, § 3 ust. 1 pkt 5, ust. 2,
  3 and new ust. 6–7, p. 1): held by „podmioty uprawnione do wystawiania lub dostępu do faktur
  ustrukturyzowanych i faktur, o których mowa w art. 106nda ust. 1, art. 106nf ust. 1 i art. 106nh
  ust. 1 ustawy” (ust. 6); it serves to initiate assigning collective identifiers based on KSeF
  numbers, decode them, search them by KSeF number and browse them (ust. 7 pkt 1–4). § 3 ust. 2 and
  3 now list it among the permissions held under those paragraphs („ust. 1 pkt 1, 2 i 5”; „ust. 1
  pkt 2 i 5”). Ania-relevant: marginal.
- E11. **Entry into force** (§ 2, p. 2): „Rozporządzenie wchodzi w życie z dniem 1 stycznia 2027 r.,
  z wyjątkiem § 1 pkt 4, który wchodzi w życie z dniem 31 grudnia 2026 r.” So the § 13 changes
  (E1–E3) apply from 31.12.2026, before the old end date would have taken effect; everything else
  (E4–E10) from 1.01.2027.
- E12. **ELI of Dz.U. 2025 poz. 1815 not yet updated** (checked 2026-12-28): its „Akty zmieniające”
  still lists only DU/2026/169 (changeDate 2026-02-16), while the ELI entry of poz. 1771 lists 1815
  under „Akty zmienione”. Metadata lag only; the act is published. Confidence: HIGH.

### Draft (RCL 12416152) vs enacted text

Compared with the drafts recorded in this brief (26.10.2026, fact 7; 7.12.2026, "Re-checked live
2026-12-21"). The 7.12 text itself was not re-read today (RCL rejected the request on 2026-12-28),
so differences against it rest on the KB summary.

- § 13 ust. 1 pkt 1: draft 26.10 „30 listopada 2027 r. … wytworzony przed dniem 1 stycznia 2027 r.”;
  draft 7.12 and enacted: „29 grudnia 2027 r.”, without the "generated before 1.01.2027" limit in
  pkt 1 (that limit moved to § 13 ust. 3 pkt 1).
- § 13 ust. 1a (generation 1.01–30.09.2027): explicit in the enacted text. The KB summary of the
  7.12 draft recorded only the 90-day rule of ust. 3 pkt 2; whether ust. 1a was in the 7.12 text is
  not recorded.
- § 13 ust. 3: draft 26.10 „ważny nie dłużej niż do 30 listopada 2027”; draft 7.12 and enacted: two
  cases (30.11.2027 / 90 days). Same as the 7.12 summary.
- § 6 ust. 2d: draft 26.10 „ważny nie dłużej niż 365 dni … wskazanej przez podatnika daty
  początkowej jego obowiązywania”, no default; draft 7.12 „podmiot wytwarzający”, 90-day default
  („okresu obowiązywania tokena KSeF jest on ważny przez okres 90 dni”); enacted: „ważny przez okres
  wskazany przez podmiot, który go wytworzył, jednak nie dłużej niż 365 dni” and „okresu ważności
  tego tokena jest on ważny przez 90 dni” (wording only, same rule as 7.12).
- § 6 ust. 2 (certificate, E7): not recorded in the KB summary of either draft; difference unknown.
- § 6 ust. 2b: the KB summary of the 26.10 draft described it as a Peppol-identified entity; the
  enacted text says „podmiot upoważniony do wystawiania elektronicznych faktur ustrukturyzowanych”
  and does not use the word Peppol. Whether the draft used that word is not verifiable today.
- § 3: the KB summary of the 26.10 draft listed new ust. 6–8 (and „grantable on its own” per the
  uzasadnienie); the enacted text adds only ust. 6 and 7. Not verifiable against the draft today.
- § 2 (entry into force): unchanged in all versions (1.01.2027; § 1 pkt 4 on 31.12.2026).

### Status of earlier facts

- Facts 2, 5 and 7 below and the "Live check 2026-12-08" answer describe the state before
  publication. Fact 2 („allowed until 2026-12-31”) is SUPERSEDED from 31.12.2026 by E1–E3. Fact 7
  (the draft) is SUPERSEDED by E1–E11. Fact 4 (#834: 30.11.2027) and fact 6 (#885) now match the
  regulation as to 30.11.2027, 365 days and the 90-day default; the 24 h approval step and the
  100-token limit remain API rules only.
- CONTRADICTION (Tier 1 vs Tier 2/3, recorded, not resolved): the OpenAPI text of deprecated POST
  `/tokens` (live check item 5) says a token „wygenerowany od 08.11.2026” is valid to the end of the
  90th day; § 13 ust. 3 pkt 1 says a token generated before 1.01.2027 is valid until 30.11.2027.
  Tier 1 takes precedence; whether PROD behaves per the OpenAPI text is not stated anywhere.
- Podręcznik cz. I p. 26 („na czas nieokreślony”, fact 3) refers to the token method; the regulation
  keeps the method (§ 6 ust. 1 pkt 5) with a 365-day maximum per token.

## Key Facts (ready to use)

1. **Regulation in force:** Rozporządzenie MiG z 12.12.2025 w sprawie korzystania z KSeF, Dz.U. 2025
   poz. 1815 (https://api.sejm.gov.pl/eli/acts/DU/2025/1815), amended by Dz.U. 2026 poz. 169 of
   2026-02-13 (https://api.sejm.gov.pl/eli/acts/DU/2026/169), which changed two dates: §13 ust. 1
   pkt 2 (transitional use of podpis zaufany under §5 ust. 1 pkt 3 of the 2021 regulation) from „31
   marca 2026 r." to „13 lutego 2026 r.", and §15 pkt 2 (entry into force of §6 ust. 1 pkt 1) from
   „1 kwietnia 2026 r." to „14 lutego 2026 r.". Tier 1 Confidence: HIGH (read in the act text).
   NOTE: MF FAQ KSeF 2.0 still lists Podpis Zaufany among login methods in the Aplikacja Podatnika;
   how that squares with §13 ust. 1 pkt 2 is not resolved here. Do not claim PZ stopped working.
2. **[SUPERSEDED from 2026-12-31 by Dz.U. 2026 poz. 1771, E1–E3] Tokens in the regulation:** allowed
   until 2026-12-31 (§13 ust. 1 pkt 1; no KSeF certificate can be generated when authenticating this
   way, §13 ust. 2). — Dz.U. 2025 poz. 1815 §13 Tier 1 Confidence: HIGH Ania-relevant: yes
3. **MF decision to keep tokens:** consultation summary of 2026-06-11: MF proposed keeping tokens
   (https://ksef.podatki.gov.pl/wyjasnienia/pierwsze-konsultacje-po-czesciowym-wdrozeniu-ksef-podsumowanie).
   Podręcznik KSeF 2.0 cz. I (edition 06.08.2026), p. 26: MF „zdecydowało o zachowaniu tej metody
   uwierzytelniania [tokeny] na czas nieokreślony"; the regulation is to be amended. Tier 2/3
   Confidence: HIGH
4. **API team statement (issue #834, 2026-07-17 and 2026-09-10, account kw-cirf):** plans assume
   keeping tokens; formal communication belongs to MF. On 2026-09-10: „Tokeny wydane do 31 grudnia
   2026 r. nadal będą mogły być wykorzystywane do uwierzytelniania w KSeF, jednak ich ważność
   zostanie ograniczona do 30 listopada 2027 r."; a new version of the token-creation endpoint will
   be added; the old one will work "w trybie zgodności" (tokens with limited lifetime).
   https://github.com/CIRFMF/ksef-api/issues/834 Tier 3 (MF-side maintainer, not law) Confidence:
   MEDIUM
5. **Older MF pages still say tokens end 2026** (FAQ KSeF 2.0, AP page as of issue #834). Treat as
   outdated once the regulation is amended; flag the conflict. Confidence: MEDIUM
6. **Draft token rules, 2026-11-06 (CIRFMF/ksef-api issue 885, account kw-cirf):** from 2027-01-01
   new `rev2` token endpoints: default validity 90 days, max 365; tokens requested after a token
   login need approval within 24 h; 100 tokens per context; tokens from the old endpoints valid 90
   days from 2027-01-01; tokens generated before 2027-01-01 valid until end of 2027-11-30; old
   endpoints withdrawn 2027-09-30. Open for comments until 2026-11-20.
   https://github.com/CIRFMF/ksef-api/issues/885 Tier 3 (a proposal, not law) Confidence: HIGH that
   it was published. Details: brief `tokeny-ksef-po-2026.md` fact 15.

7. **[SUPERSEDED: enacted as Dz.U. 2026 poz. 1771, see E1–E11 and "Draft vs enacted text"] Draft
   amending regulation, October 2026 (primary text read on RCL, 2026-11-11):** „Rozporządzenie
   Ministra Finansów i Gospodarki zmieniające rozporządzenie w sprawie korzystania z Krajowego
   Systemu e-Faktur", draft dated 2026-10-26, RCL project 12416152 created 2026-10-27, wykaz prac MF
   no. 138/2026, status „otwarty" (https://legislacja.gov.pl/projekt/12416152). MF letter of
   2026-10-27 (znak PT7.8100.10.2026): comments within 14 days of publication on BIP RCL. Provisions
   (draft § 1):
   - pkt 4: § 13 ust. 1 pkt 1 amended so that until 2027-11-30 authentication may use the 2021 „ciąg
     znaków alfanumerycznych" generated before 2027-01-01; new § 13 ust. 3: such a token is valid no
     longer than until 2027-11-30;
   - pkt 1 lit. b and pkt 3 lit. a: new definition „token KSeF" (§ 2 pkt 5a) and new permanent
     method § 6 ust. 1 pkt 5: a KSeF token generated after authenticating with methods pkt 1–4
     (węzeł, podpis kwalifikowany, pieczęć kwalifikowana, certyfikat KSeF);
   - pkt 3 lit. b: § 6 ust. 2d: a KSeF token is valid no longer than 365 days from generation or
     from a start date indicated by the taxpayer (calendar days, Ordynacja rules on deadlines do not
     apply, per uzasadnienie); § 6 ust. 2a–2c: certificate usable within the holder's permissions,
     by a Peppol-identified entity (2b), or limited to one NIP or one branch identifier under § 4
     ust. 8 pkt 2 (2c);
   - pkt 3 lit. c: § 6 ust. 3 leaves token technical requirements to the API specification;
   - pkt 2: new permission „obsługi identyfikatorów zbiorczych" (§ 3 ust. 1 pkt 5, ust. 6–8); held
     by everyone entitled to issue or access invoices, and grantable on its own (uzasadnienie);
     covers generating, decoding, searching by KSeF number and browsing collective identifiers (art.
     108g);
   - § 2: entry into force 2027-01-01, except § 1 pkt 4 (the § 13 change) on 2026-12-31. The draft
     does not mention the 90-day default or the 24 h approval step from issue 885. Tier 1 draft (not
     law) Confidence: HIGH as to the draft text. ELI check 2026-11-11: still only Dz.U. 2026 poz.
     169 amends the regulation.

## Unsettled Questions

- Whether PROD follows the OpenAPI rule that old-endpoint tokens generated from 08.11.2026 get 90
  days, or § 13 ust. 3 pkt 1 (valid until 30.11.2027); see "Status of earlier facts".
- Whether the „podmiot upoważniony do wystawiania elektronicznych faktur ustrukturyzowanych” of § 6
  ust. 2b is the Peppol provider (API `PeppolId` context); the act does not say.
- Whether the 24 h approval step and the 100-token limit of the API (issue 885, OpenAPI) will
  remain; the regulation leaves technical details to the API specification (§ 6 ust. 3).
- Days counting: the 7.12 draft uzasadnienie said calendar days, Ordynacja deadline rules do not
  apply; the act text does not say how days are counted.

## Suggested Sources Section

- Rozporządzenie MFiG z 21.12.2026 zmieniające rozporządzenie w sprawie korzystania z KSeF, Dz.U.
  2026 poz. 1771: https://dziennikustaw.gov.pl/DU/2026/1771 (§ 1 pkt 3–4, § 2)
- Rozporządzenie Dz.U. 2025 poz. 1815: https://api.sejm.gov.pl/eli/acts/DU/2025/1815
- Dz.U. 2026 poz. 169: https://api.sejm.gov.pl/eli/acts/DU/2026/169
- Podsumowanie konsultacji MF 2026-06-11 (link above)
- Podręcznik KSeF 2.0 cz. I (06.08.2026):
  https://ksef.podatki.gov.pl/media/dmrfdixs/podrecznik-ksef-20-cz-i-rozpoczecie-korzystania-z-ksef-06082026.pdf
- CIRFMF/ksef-api issue #834: https://github.com/CIRFMF/ksef-api/issues/834
- CIRFMF/ksef-api issue #885 (draft token rules): https://github.com/CIRFMF/ksef-api/issues/885
- Legislative history only: https://legislacja.gov.pl/projekt/12416152 (the draft; cite the Dz.U.
  act for the rule)

## Warning: Common Misconceptions

- „Tokeny przestają działać 1 stycznia 2027": wrong since Dz.U. 2026 poz. 1771 (§ 13 ust. 1 pkt 1 as
  amended, in force 31.12.2026): old-type tokens may be used until 29.12.2027.
- „Tokeny zostają bez zmian / działają do unieważnienia": wrong. Tokens generated before 1.01.2027
  are valid until 30.11.2027; those generated 1.01–30.09.2027 for 90 days (§ 13 ust. 3); new tokens
  KSeF max 365 days, 90 by default (§ 6 ust. 2d).
- „30.11.2027 to tylko projekt / zapowiedź zespołu API": stale since 23.12.2026; it is in § 13 ust.
  3 pkt 1 of the regulation.
- „Po 30.11.2027 nie da się zalogować tokenem": incomplete. A token KSeF (§ 6 ust. 1 pkt 5) is a
  permanent method from 1.01.2027; only the old-type tokens end.
- „Projekt o tym milczy” (90-day default): stale; § 6 ust. 2d sets 90 days.

## Live check 2026-12-08

**Answer in two sentences (as of 2026-12-08):** The regulation in force (Dz.U. 2025 poz. 1815 as
amended by Dz.U. 2026 poz. 169, the only amending act on ELI on 2026-12-08) still limits token
authentication to 31 December 2026, and the draft that would extend pre-2027 tokens to 30 November
2027 and add permanent 365-day KSeF tokens (fact 7) is still a draft on RCL (status „otwarty”, no
stage after 4. Opiniowanie, last modified 27-10-2026). The official API changelog schedules the new
`rev2` token endpoints for DEMO on 30.12.2026 and PROD on 01.01.2027 "ze względu na obowiązujące
rozporządzenie", and the old token endpoints are deprecated with withdrawal on 30.09.2027.

**What changes the answer:** publication of the amending regulation in Dziennik Ustaw; any later
changelog entry moving the DEMO/PROD dates.

### Confirmed live (raw.githubusercontent.com, fetched 2026-12-08)

1. **API 2.10.1 deployment of `rev2` token endpoints.** Table: TEST deployed 25.11.2026 / `rev2`
   available 25.11.2026; DEMO deployed 26.11.2026 / `rev2` available 30.12.2026; PROD deployed
   01.12.2026 / `rev2` available 01.01.2027. Verbatim: „Ze względu na obowiązujące rozporządzenie
   nowe endpointy tokenów `rev2` zostaną udostępnione na środowiskach DEMO i PROD w późniejszych
   terminach niż pozostałe funkcjonalności wersji 2.10.1." Source:
   https://raw.githubusercontent.com/CIRFMF/ksef-api/main/api-changelog.md (section „Wersja
   2.10.1"). Tier 2/3 (official MF API repo; technical schedule, not law). Confidence: HIGH. Matches
   CLAUDE.md.
2. **Withdrawal of the old token endpoints: 30.09.2027 (unchanged).** Changelog 2.10.0:
   „Dotychczasowe operacje generowania tokena, pobierania listy i statusu oznaczono jako
   przestarzałe. Zostaną wycofane **30.09.2027 r.**" OpenAPI, POST `/tokens`, GET `/tokens`, GET
   `/tokens/{referenceNumber}` (all `deprecated: true`): „**Wycofanie:** operacja jest przestarzała
   i zostanie wycofana 30.09.2027." DELETE `/tokens/{referenceNumber}` and POST `/auth/ksef-token`
   are not marked deprecated. Sources: changelog (above);
   https://raw.githubusercontent.com/CIRFMF/ksef-api/main/open-api.json. Confidence: HIGH.
3. **Newest release is 2.11.1 (2026-12-23); no entry after 2.10.1 changes token dates.** There is no
   2.10.2. Version 2.11.1 (TEST, DEMO and PROD 22.12.2026) only fixes `issueDate` in the
   `_metadata.json` of invoice exports (POST `/invoices/exports`); nothing on tokens. Version 2.11.0
   (TEST 02.12.2026, DEMO 08.12.2026, PROD 10.12.2026) adds GET `/tokens/limits` („zwracającą limit
   w bieżącym kontekście oraz liczbę tokenów, które można jeszcze wygenerować") and a `pattern` for
   the token returned by POST `/tokens/rev2`; it does not change token validity or the 30.12.2026 /
   01.01.2027 / 30.09.2027 dates. It also schedules restricting a KSeF certificate to one context
   for DEMO 30.12.2026 and PROD 01.01.2027: „Ze względu na obowiązujące rozporządzenie możliwość
   ograniczenia użycia certyfikatu KSeF do jednego kontekstu zostanie udostępniona na środowiskach
   DEMO i PROD od **1 stycznia 2027 r.**" That feature corresponds to draft § 6 ust. 2c (fact 7),
   which has entry into force 2027-01-01 in the draft. Confidence: HIGH for the changelog text; LOW
   for any conclusion about the regulation's status (the changelog does not say whether the
   amendment was published).
4. **`rev2` validity (OpenAPI; wording changed 2026-12-18, commit `816b174` „tokens: clarify token
   validity rules”).** POST `/tokens/rev2` now: „`validFrom` może przypadać najpóźniej na koniec 60.
   dnia od dnia zainicjowania generowania tokena."; „`validTo` może przypadać najpóźniej na
   koniec 365. dnia od dnia `validFrom`. Jeśli nie zostanie podana, token jest ważny do końca 90.
   dnia od dnia `validFrom`." (until 2026-12-18: „najpóźniej 60 dni po …”, „najpóźniej 365 dni po
   `validFrom`”, „okres ważności wynosi 90 dni od `validFrom`”). The limits are now counted in
   calendar days to the end of the day, not as 90 × 24 h from the moment. Same change in the
   `validFrom`/`validTo` schema descriptions. Approval: „Na zatwierdzenie przewidziano 24 godziny od
   nadania statusu `AwaitingApproval`." Limit: „Maksymalna liczba tokenów w kontekście to 100."
   Confidence: HIGH.
5. **Old endpoint validity (OpenAPI, deprecated POST `/tokens`):** „Token wygenerowany od 08.11.2026
   jest ważny przez 90 dni od momentu wygenerowania, o ile nie zostanie wcześniej unieważniony."
   Since commit `816b174` (2026-12-18): „… jest ważny do końca 90. dnia od dnia wygenerowania, o ile
   nie zostanie wcześniej unieważniony.” NOTE: brief `tokeny-ksef-po-2026.md` fact 16(c) recorded
   the same sentence on 2026-11-21 with „07.11.2026"; today's file says „08.11.2026". The issue 885
   draft dated this rule from 2027-01-01. Which date applies on PROD is not stated anywhere in the
   spec. CONTRADICTION with the RCL draft of 7.12.2026 (§ 13 ust. 3): old tokens generated before
   1.01.2027 are valid until 30.11.2027, only those generated 1.01–30.09.2027 get 90 days.
   Confidence: MEDIUM (ambiguous scope). Do not present it as a production rule. MF comment on issue
   885 (`kw-cirf`, 2026-12-18) confirms the calendar-day counting of fact 4: „uwzględniamy pełne dni
   kalendarzowe” … „Zmiana dostosowuje sposób liczenia terminów do obowiązujących przepisów” (the
   regulation it refers to is still a draft).
6. **30.11.2027 limit for pre-2027 tokens: not in the API spec or changelog.** Neither
   `api-changelog.md` nor `open-api.json` mentions „30.11.2027" or „30 listopada 2027" (text search
   2026-12-08). The date rests only on issue #834 (2026-09-10), the issue #885 draft and the RCL
   draft (fact 7). Confidence: HIGH that the API files are silent.
7. `tokeny-ksef.md` in the same repo (raw, fetched 2026-12-08) contains no validity dates.

### Confirmed live from a local machine (2026-12-08)

- ELI https://api.sejm.gov.pl/eli/acts/DU/2025/1815: status `IN_FORCE`, „Akty zmieniające”: only
  DU/2026/169 (2026-02-13). The amending regulation (fact 7) has not been published in Dziennik
  Ustaw.
- RCL https://legislacja.gov.pl/projekt/12416152 (page updated 08.12.2026): „Status projektu:
  otwarty”; stages 1–4 dated 27-10-2026; stages 5–12 (incl. „Skierowanie projektu do podpisu
  ministra”, „Skierowanie aktu do ogłoszenia”) empty. Draft text („Projekt z dnia 26 października
  2026 r.”): § 6 ust. 2d „Token KSeF jest ważny nie dłużej niż 365 dni od dnia jego wytworzenia lub
  od wskazanej przez podatnika daty początkowej jego obowiązywania.”; § 13 ust. 1 pkt 1: „30
  listopada 2027 r. … wytworzony przed dniem 1 stycznia 2027 r.”; § 2: entry into force 1 January
  2027, § 1 pkt 4 (§ 13) on 31 December 2026. Cover letter dated 27 October 2026, 14-day comment
  period.
- CIRFMF/ksef-api #885 (open, last activity 2026-12-03) and #834 (closed 2026-11-06), via `gh api`:
  MF (`kw-cirf`) comments after 2026-11-20 are the 2.10.1 schedule (26.11, same dates as the
  changelog, plus „Ostrzeżenia o przestarzałych endpointach” 01.01.2027 on all environments), „DEMO
  celowo wchodzi 30.12” (26.11) and technical replies; none changes 30.11.2027, 365 days or the
  30.12.2026 / 01.01.2027 / 30.09.2027 dates. #834 (2026-09-10, `kw-cirf`): „ich ważność zostanie
  ograniczona do 30 listopada 2027 r.”
- ISAP still returns 403 to scripted requests; ELI used instead.
- **Re-checked live 2026-12-14:** RCL page (updated 14.12.2026 07:12) unchanged: „Status projektu:
  otwarty”, stages 2–4 „Data ostatniej modyfikacji: 27-10-2026”, stages 5–12 empty. Dz.U. 2026 (ELI,
  to poz. 1661 of 2026-12-10): the only regulation on „korzystania z Krajowego Systemu e-Faktur” is
  poz. 169. Still a draft. MF now cites this draft as the source of the „uprawnienie do obsługi
  identyfikatorów zbiorczych” in Podręcznik cz. III (06.11.2026) pkt 6.3.1, footnote 8 („Proces
  legislacyjny w toku”) and on „Numer KSeF i zbiorczy identyfikator” (zmodyfikowano 10.11.2026).
- **Re-checked live 2026-12-21:** ELI 1815: „Akty zmieniające” still only DU/2026/169; Dz.U. 2026 to
  poz. 1748 (21.12.2026) has nothing on KSeF; not on the RCL list of acts awaiting publication
  (wykaz.rcl.gov.pl). RCL page: still „otwarty”, stage 9 „Komisja Prawnicza” dated 16-12-2026 with
  „KP RCL.zip”: MF letter of 8.12.2026 sending „Projekt z dnia 7 grudnia 2026 r.”, RCL letter of
  15.12.2026 that „odstępuje od rozpatrzenia projektu przez komisję prawniczą” (with remarks on § 6
  ust. 2d and § 13, so further edits are possible); stages 10–12 empty. Changes in the 7.12 text vs
  fact 7: § 13 ust. 1 pkt 1 date „29 grudnia 2027 r.” (old tokens usable for authentication until
  then); § 13 ust. 3: generated „przed dniem 1 stycznia 2027 r. jest ważny do dnia 30 listopada 2027
  r.”, generated „od dnia 1 stycznia 2027 r. do dnia 30 września 2027 r. jest ważny 90 dni od dnia
  jego wytworzenia”; § 6 ust. 2d: „podmiot wytwarzający” instead of „podatnik” and the 90-day
  default; uzasadnienie: calendar days, Ordynacja deadline rules do not apply. Entry into force
  unchanged (1.01.2027; § 1 pkt 4 on 31.12.2026). Still a draft, not law.

### Stale claims to fix in content

Update 2026-12-28: the items below were written while the amendment was a draft. Since Dz.U. 2026
poz. 1771 (published 23.12.2026) any wording „projekt”, „nie jest prawem”, „rozporządzenie jeszcze
nie zmieniono”, „tokeny do 31.12.2026” is stale; use E1–E11.

- "Działa do unieważnienia" (about tokens): stale on the API side. `rev2` tokens have `validTo`
  (default 90 days, max 365); the OpenAPI also gives newly generated old-endpoint tokens 90 days
  (item 5, scope on PROD unclear); pre-2027 tokens are planned to expire 30.11.2027 (draft, fact 7,
  not confirmed as law).
- "Na 7 października 2026 r. rozporządzenia jeszcze nie zmieniono": out of date as a timestamp. The
  draft was published on RCL on 2026-10-27 (fact 7). On 2026-12-08 it was still a draft (ELI and RCL
  checked live); content should say it was a draft as of 8 December 2026.
- „Projekt o tym milczy” (90-day default) and „30 listopada 2027” as the only old-token date: stale
  against the 7.12.2026 draft (90-day default in § 6 ust. 2d; old tokens can still be generated
  1.01–30.09.2027 with 90 days' validity, authentication until 29.12.2027). Still a draft.
