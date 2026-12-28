# Research Brief: Zmiany w API KSeF 2.x (CIRFMF) istotne dla integratorów, kwiecień–wrzesień 2026

**Requested by:** weekly knowledge refresh **Date:** 2026-10-07 **Freshness:** 2026-12-23 (ksef-api
`api-changelog.md` and `open-api.json` via `gh api`, compare c525636...ac7de0f; fact 12) **For
content:** developer-facing posts; validator context. INTERNAL reference.

**Target query:** "KSeF API zmiany 2026", "limity API KSeF", "KSeF walidacja XML 19 października"

**Answer in two sentences:** Between 2026-04-10 and 2026-09-22 the MF team released API versions
2.4.0 to 2.8.1 (changelog: https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md); the most
consequential items are the stricter XML validation (PROD from 2026-10-19), 410 Gone after status
retention, `publicKeyId` for key rotation and new rate-limit groups. Documentation formerly in
`CIRFMF/ksef-docs` now lives in `CIRFMF/ksef-api` (2.6.1 changelog: links changed).

**What changes the answer:** the changelog lists TEST/DEMO/PROD deployment dates per version; the
dates below are PROD unless stated.

## Key Facts (ready to use)

1. **Releases (ksef-api, tag = version):** 2.4.0 (2026-04-10; PROD 16.04), 2.5.0 (2026-05-06; PROD
   11.05), 2.6.0 (2026-05-19; PROD 26.05), 2.6.1 (2026-06-10; PROD 16.06), 2.7.0 (2026-07-21; TEST
   only at release), 2.7.1 (2026-08-26; PROD 23.09), 2.8.0 (2026-09-14; PROD 23.09), 2.8.1
   (2026-09-22; PROD 23.09). https://github.com/CIRFMF/ksef-api/releases Tier 3 (official MF repo)
   Confidence: HIGH
2. **2.4.0, stricter XML validation:** invoice must not contain XML processing instructions (e.g.
   xml-stylesheet); also no BOM, UTF-8 only, no W3C-discouraged characters (per changelog/doc
   "Weryfikacja faktury"). Enforcement on PROD: first announced 16.07.2026, postponed to
   **19.10.2026** (maintainer comment in issue #718, 2026-06-24); warnings via `X-System-Warning`
   (2.6.0) help detect it. Recommendation to fill `SystemInfo` in the invoice XML.
   https://github.com/CIRFMF/ksef-api/issues/718 Confidence: HIGH (date), MEDIUM (full list of
   character rules, see changelog 2.4.0). **Validator-relevant.**
3. **2.4.0, retention:** status of async operations returns `410 Gone` after retention: auth 7 days,
   invoice export 7 days, certificate enrollment 30 days, permission operations 30 days; no
   retention for session/invoice-send statuses. Optional Problem Details format via
   `X-Error-Format: problem-details`. A token can revoke itself without `CredentialsManage`.
4. **2.5.0:** `publicKeyId` selector in POST /auth/ksef-token, /sessions/online, /sessions/batch,
   /invoices/exports (public key rotation); `AuthTokenRequest` schema 2.1; TEST default rate limits
   equalised with PROD; RR invoice values removed from OpenAPI.
5. **2.6.0:** `TarGz` compression for batch and export (default stays Zip); optional response header
   `X-System-Warning` (force on TEST with `X-Test-System-Warning`).
6. **2.7.x:** collective identifiers (identyfikatory zbiorcze, permission
   `CollectiveIdentifierManage`; 2.7.1 changed GET to POST /collective-identifiers/invoices, max 10
   identifiers); invoice export/metadata `dateRange` extended from 3 months to 100 days (UTC); PUT
   /testdata/certificates/ {serialNumber} to simulate expiry on test environments.
7. **2.8.0 (PROD 23.09.2026), rate limits:** session-closing operations moved to separate limit
   groups (interactive 20/60/240, batch 20/40/120); GET /rate-limits now returns `anonymous` and
   `global` groups (global = future per-IP limits, currently off); new error `21184` ("Sesja
   tymczasowo niedostępna", HTTP 400) when sending in an existing interactive session is temporarily
   paused (open a new session); header `X-KSeF-Feature: subject-identifier-validation` on test
   environments. 2.8.1: error codes 71001/71004/71005 and 21418 for collective identifiers. **2.9.0
   (TEST/DEMO 13.10.2026, PROD 15.10.2026):** POST /permissions/query/personal/grants returns
   `OwnerPermissionScope` (owner permissions of the authenticated entity); error `21001`
   ("Nieczytelna treść") added to the OpenAPI error docs; the changelog says the API returned it
   before, so this is documentation only (source: api-changelog.md above). Confidence: HIGH
8. **Deprecation:** `authenticationMethod` response field was announced for withdrawal on 2026-11-16
   (changelog 2.1.0). In issue #875 (closed 2026-10-05) the maintainer said it stays in current
   operations; removal comes with a **new operation revision** and a **12-month transition** from
   production availability of the new revisions; extensible enums (`FutureValue`) come to v2 in new
   revisions. https://github.com/CIRFMF/ksef-api/issues/875 Confidence: HIGH. Update 2026-11-23: API
   2.10.0 (TEST 16.11.2026) confirms it: „Zapowiedziane wcześniej usunięcie właściwości
   `authenticationMethod` w dniu 16 listopada 2026 r. nie nastąpi." The field stays in GET
   `/auth/{referenceNumber}` and GET `/auth/sessions`, supported until **15.06.2027**; new revisions
   GET `/auth/rev2/{referenceNumber}` and GET `/auth/sessions/rev2` use `authenticationMethodInfo`
   (api-changelog.md above).
9. **Tokens (issue #834):** see `rozporzadzenie-ksef-i-tokeny.md` (tokens issued until 31.12.2026
   valid until 30.11.2027, new token endpoint). Confidence: MEDIUM. Update 2026-12-28: 30.11.2027
   for tokens generated before 1.01.2027 is now law (Dz.U. 2026 poz. 1771, § 13 ust. 3 pkt 1 of
   Dz.U. 2025 poz. 1815); see `rozporzadzenie-ksef-i-tokeny.md` E1–E3.
10. **Environments (all return HTTP 200 on 2026-10-07):** AP prod https://ap.ksef.mf.gov.pl/, AP
    test https://ap-test.ksef.mf.gov.pl/web/, AP demo https://ap-demo.ksef.mf.gov.pl/, API docs
    https://api.ksef.mf.gov.pl/docs/v2, https://api-test.ksef.mf.gov.pl/docs/v2,
    https://api-demo.ksef.mf.gov.pl/docs/v2.
11. **SDKs (releases, unofficial summary of tags):** ksef-client-csharp 2.6.0 to 2.9.0 (tracking API
    versions; 2.9.0 of 2026-10-14 changes the return type of `SearchGrantedPersonalPermissionsAsync`
    to `PersonalPermissionsQueryResponse`, a source-breaking change for explicitly typed callers);
    ksef-client-java tags 3.0.24 to 3.0.29, breaking rename `upoVersion` -> `feature` in 3.0.28 (per
    coordinator research; verify tag text before citing); ksef-pdf-generator up to 1.1.46 (changelog
    date 2026-10-14: invoice-number formatting in the header, PEF correction refactor, decimal
    separator fixes for Rabat and OSS tax amount, rounding fix; 1.1.40 of 2026-09-17 added PEF and
    UTF-16 handling; https://github.com/CIRFMF/ksef-pdf-generator/blob/main/changelog.md).
    ksef-pdf-generator 1.1.48 (changelog date 2026-11-06, merged as PR #154): PDF metadata fields
    `Producer` and `Creator`; watermark on PEF invoices and UPO visualisations. No change to FA(3)
    content rendering. ksef-latarnia: no releases found by `gh release list`. ksef-client-csharp
    2.9.0.1 (2026-11-09): NuGet dependency updates and fixes for known vulnerable packages, no API
    change. ksef-client-java 3.0.30 (2026-11-10, API 2.9.0): `CollectiveIdentifierManage` in
    entity/indirect permission enums, `ownerPermissions` in the personal-grants query response, and
    `ResponseHeaderObserver` for per-call capture of response headers such as `X-System-Warning`
    (Java issue #199). No API change on the MF side. ksef-client-csharp 2.11.0 (commit 2026-12-03,
    tracks API 2.11.0): context-restricted certificates (`ContextIdentifier`, enrollment data per
    context, OU attribute in the CSR), `IInternalIdsClient` (`/internal-ids`),
    `GetKsefTokenLimitsAsync` (`GET /tokens/limits`), invoice download with the `x-ms-meta-*`
    headers, .NET 11 target; the `[Obsolete]` mark on the old token methods (`POST`/`GET /tokens`,
    `GET /tokens/{referenceNumber}`) is removed and „zostanie przywrócone wraz z udostępnieniem
    endpointów `/tokens/rev2` na produkcji”. No API change on the MF side. ksef-client-java 3.0.31
    (2026-12-16, API 2.10.0, 2.10.1, 2.11.0): `/tokens/rev2` endpoints (validity
    `validFrom`/`validTo`, statuses `NotYetActive`, `AwaitingApproval`, `ApprovalExpired`,
    `Expired`), `POST /tokens/{referenceNumber}/approve`, `/auth/rev2`, token limit in
    `GET /rate-limits/context`, context-restricted certificates (OU attribute in the CSR),
    `Deprecation`/`Sunset` and `x-ms-meta-*` header constants; notes that tag 3.0.30 carried version
    3.0.29. ksef-pdf-generator 1.1.54 (changelog „Zaplanowana data wydania 18.12.2026”): payment
    link made clickable and payment description display fixed (`generators/*/Platnosc.ts`), JSON
    translation files removed, vite/vitest updated; no other FA(3) rendering change. No API change
    on the MF side. https://github.com/CIRFMF/ksef-client-java/blob/main/RELEASE_NOTES.md,
    https://github.com/CIRFMF/ksef-client-csharp/blob/main/RELEASE_NOTES.md

12. **Draft token management changes (issue #885, 2026-11-06, kw-cirf):** new `rev2` token endpoints
    from 2027-01-01 (validity `validFrom`/`validTo`, default 90 days, max 365; approval flow with
    statuses `AwaitingApproval`/`ApprovalExpired`; 100 tokens per context; new statuses mapped to
    `Active`/`Revoked` in old endpoints); old endpoints withdrawn 2027-09-30. Draft OpenAPI
    attached; comments until 2026-11-20. As of 2026-11-23 implemented on TEST in ksef-api 2.10.0
    (16.11.2026; DEMO/PROD not yet): old token endpoints withdrawn 30.09.2027, see
    https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md (details: brief
    `tokeny-ksef-po-2026.md` facts 16-17). Version 2.10.1 (changelog commits 2026-11-25/26): TEST
    25.11, DEMO 26.11, PROD 01.12.2026; `rev2` token endpoints on DEMO 30.12.2026 and PROD
    01.01.2027 „ze względu na obowiązujące rozporządzenie”; GET `/invoices/ksef/{ksefNumber}` gains
    response headers, renamed on 2026-12-01 to `x-ms-meta-acquisition-date`,
    `x-ms-meta-permanent-storage-date` and new `x-ms-meta-hash` (SHA-256, Base64) (fact 18 of the
    token brief). Version 2.11.0 (changelog 2026-12-02; TEST 02.12, DEMO 08.12, PROD 10.12.2026):
    KSeF certificates can be restricted to one context (`Nip`, `InternalId` or `PeppolId`; on DEMO
    30.12.2026 and PROD 01.01.2027 „ze względu na obowiązujące rozporządzenie”), `/internal-ids`
    management endpoints, direct seal authentication to own `InternalId`, GET `/tokens/limits`.
    https://github.com/CIRFMF/ksef-api/issues/885 Tier 3 Confidence: HIGH that it was published
    (proposal). Details: brief `tokeny-ksef-po-2026.md` fact 15.
    - **Checked 2026-12-14 (`gh api`):** no version after 2.11.0 in `api-changelog.md`. Commits
      after 2026-12-02: c525636 (2026-12-07) adds to the 2.11.0 entry „Dodano wzorzec (pattern)
      określający format właściwości token w odpowiedzi POST `/tokens/rev2`” (OpenAPI `pattern` for
      the token string); 5e35900 (2026-12-07) only clarifies CSR validation text in `open-api.json`
      (context restriction via CSR attribute `OU` = `{prefiks}-{identyfikator}`, prefixes `nip`,
      `internalid`, …). No other CIRFMF repo has commits after 2026-12-03. Open issues of note
      (community, not MF answers): #910 IZ generation fails for hours after sending on DEMO (71001),
      #909 `rev2` token pattern vs example.
    - **Checked 2026-12-23 (`gh api`, compare c525636...ac7de0f):** new version **2.11.1** (TEST,
      DEMO and PROD all 22.12.2026), one item: „**Eksport paczki faktur (POST `/invoices/exports`)**
      Poprawiono błąd występujący od 17 grudnia 2026 r., w wyniku którego wartość właściwości
      `issueDate` w pliku `_metadata.json` była ustalana na podstawie daty, według której
      wyszukiwano faktury (`dateType`), zamiast zawsze odpowiadać dacie wystawienia faktury
      (`P_1`).” The changelog does not say whether packages exported 17–22.12.2026 are regenerated.
      No change to XML validation, tokens or certificates. Other commits in the range: `816b174`
      (2026-12-18, OpenAPI token validity counted to the end of a calendar day; see
      `rozporzadzenie-ksef-i-tokeny.md` facts 4–5), `0899f8e` (example tokens `internalId-` →
      `internalid-`), `5e35900` (2026-12-07, OpenAPI only, POST `/certificates/enrollments`: new
      rule „atrybut `OU` jest zarezerwowany wyłącznie dla identyfikatora kontekstu – CSR zawierający
      `OU` o innej treści (np. nazwę działu) zostanie odrzucony”; the „Details” texts for error
      codes 25004 and 25016 removed). The 2.11.0 and 2.10.1 deployment tables are unchanged.
      https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md Confidence: HIGH.

## Unsettled Questions

- Exact enforcement behaviour on 2026-10-19 (reject vs warning) beyond the maintainer's statement.
- Whether `global` per-IP limits will be enabled and when.

## Suggested Sources Section

- https://github.com/CIRFMF/ksef-api/blob/main/api-changelog.md
- https://github.com/CIRFMF/ksef-api/releases
- Issues #718, #834, #875, #885 (links above)
- Repo list: https://github.com/CIRFMF/ksef-docs (merged into ksef-api),
  https://github.com/CIRFMF/ksef-latarnia, https://github.com/CIRFMF/ksef-client-java,
  https://github.com/CIRFMF/ksef-client-csharp, https://github.com/CIRFMF/ksef-pdf-generator,
  https://github.com/CIRFMF/ksef-schematy

## Warning: Common Misconceptions

- „Walidacja XML zaostrzona od 16 lipca": postponed to 19.10.2026 on PROD.
- „Wystarczy dobry XSD": strict XML rules (no processing instructions, no BOM) are checked by KSeF
  in addition to the schema.
