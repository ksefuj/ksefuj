# SEO change log

One entry per change made by the daily SEO routine (or by hand), so later runs can measure the
effect. Record the date, the page, what changed (old -> new for titles and descriptions) and the
metric that motivated it. After 28 days, add a **Results** line comparing current CTR/position with
the baseline.

## 2026-12-15

Digest: `gsc-data` 2026-12-14 (GSC 2026-11-14 to 2026-12-11: 542 clicks, 102,364 impressions, CTR
0.53%, avg position 5.9; previous 28 days 175 clicks, CTR 1.20%). No crawl Problems: all 240 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. 8 URLs
not indexed: `/uk/blog`, `/uk/faq` and six recent EN/UK posts. No title changes: titles changed on
2026-12-11 and 2026-12-14, the week's ration of two. No description changes: the low-CTR pages are
inside the 28-day gate (`updated` or a logged change since 2026-11-17: login guides, tokens, KSeF
number, issue date, end of limit, error codes, corrective invoice, the posts published since
2026-11-26) or have thin or generic query data (`/blog/najczestsze-bledy-walidacji-fa3`, see
2026-12-05 Results; `/blog/wdt-dowody-stawka-0` 18 visible query impressions;
`/blog/procedura-sme-zwolnienie-vat-ue` 14; `/en/blog/most-common-fa3-validation-errors` 13;
`/en/blog/fa2-vs-fa3-ksef` bare „fa3"). No new Results lines: the next logged change to reach 28
days is from 2026-11-24.

- **Page:** `/uk/blog/kinets-limitu-10000-zl`
  - **Change:** body only. One sentence linking `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef` after „тож
    надсилати йому PDF чи номер KSeF не потрібно", the same link the PL and EN versions already
    carry in that paragraph („nie może przeczyć plikowi XML", "must not contradict the XML"). The
    claim is the linked post's opening (MF: the PDF must match the XML). Title, description and
    `updated` unchanged.
  - **Motivation:** `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef` is "Discovered - currently not indexed"
    two months after publication, with 3 inbound internal links in the health crawl (its EN twin has
    5, and five PL posts link to the PL original). The UK end-of-limit post was the only translated
    PL linker missing the link.
  - **Baseline to compare:** URL Inspection state (discovered, not indexed), 3 inbound internal
    links.

## 2026-12-14

- **Page:** `/guides/logowanie-ksef`
  - **Change:** title „Logowanie do KSeF 2.0 przez Profil Zaufany” -> „Logowanie do KSeF Profilem
    Zaufanym lub podpisem” and description back to the pre-2026-12-05 text (reverts 08f8cfe). Body:
    a „Szybkie linki” list at the top (ap.ksef.mf.gov.pl, ap-test.ksef.mf.gov.pl/web/, the mobile
    app post). By hand, at the owner's request.
  - **Motivation:** the page ranked ~4.4 for „ksef logowanie” on 2026-12-04..07 (10-16k
    impressions/day, ~2 clicks/day), then fell to ~8 from 2026-12-08 (0.5-1k/day), three days after
    the title change. Cause unproven (Google ranking test is as likely). Searchers want the login
    page itself, so the direct link goes first. Baseline (GSC 2026-11-13..12-10): 64,276 impr, 26
    clicks, CTR 0.04%, pos 5.2; 2026-12-08..10: ~820 impr/day, pos ~8.1.

## 2026-12-13

Digest: `gsc-data` 2026-12-12 (GSC 2026-11-12 to 2026-12-09: 537 clicks, 99,862 impressions, CTR
0.54%, avg position 5.8; previous 28 days 159 clicks, CTR 1.18%). No crawl Problems: all 239 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 11
not-indexed URLs are the same recent posts and guides and the `/uk/blog` and `/uk/faq` listings as
yesterday. No title changes: at least three titles changed in the last seven days (2026-12-08,
12-09, 12-11), over the backlog's two-a-week ration. No description changes: the eligible low-CTR
pages have too little or unclear query data (`/blog/wdt-dowody-stawka-0` 15 visible query
impressions, `/blog/terminy-ksef-data-wystawienia` 16, `/blog/procedura-sme-zwolnienie-vat-ue` 13,
`/en/blog/most-common-fa3-validation-errors` 14; `/en/guides/fa3-xml-validation` 73 of its 83 on the
unclear „khayii xml"; `/en/blog/fa2-vs-fa3-ksef` bare „fa3" variants, see 2026-12-11). No new
Results lines: every change from 2026-11-15 or earlier already has one.

- **Pages:** `/en/blog/end-of-10000-pln-limit`, `/en/blog/corrective-note-ksef`
  - **Change:** body only. One sentence each linking
    `/en/blog/correcting-invoice-issued-outside-ksef-2027`: in the end-of-limit post after the
    paragraph on the issue date deciding 2026 vs 2027, in the corrective-note post at the end of the
    first paragraph of „Invoices outside KSeF and notes from before February 2026". The claim (a
    correction for a business from 1 January 2027 should go through KSeF, also for a 2026 PDF
    original) is the linked post's own conclusion and example (art. 145m, 145n, 106ga). Title,
    description and `updated` unchanged.
  - **Motivation:** `/en/blog/correcting-invoice-issued-outside-ksef-2027` is "URL is unknown to
    Google" four weeks after publication, and the health crawl finds only 2 internal links to it
    (`/en/blog` and `/en/blog/corrective-invoice-ksef`). Its PL twin
    `/blog/korekta-faktury-poza-ksef-2027` is indexed (177 impr, pos 5.9).
  - **Baseline to compare:** URL Inspection state (unknown to Google), 2 inbound internal links.

## 2026-12-12

Digest: `gsc-data` 2026-12-11 (GSC 2026-11-11 to 2026-12-08: 522 clicks, 97,363 impressions, CTR
0.54%, avg position 5.8; previous 28 days 159 clicks, CTR 1.19%). No crawl Problems: all 239 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 12
not-indexed URLs are the same recent posts and guides and the `/uk/blog` and `/uk/faq` listings as
yesterday. No title changes: six titles changed between 2026-12-05 and 2026-12-11, over the
backlog's two-a-week ration. Eligible low-CTR pages with too little query data to act on:
`/blog/wdt-dowody-stawka-0` (575 impr, 14 visible query impressions),
`/blog/terminy-ksef-data-wystawienia` (854, 11), `/en/blog/most-common-fa3-validation-errors` (628,
13). `/blog/pkd-2025-zmiana-kodow`, `/blog/ikze-na-ryczalcie` and `/guides/zmiana-pkd-ceidg` were
published 2026-12-03 and `/blog/kontekst-logowania-ksef` on 2026-11-16, so all are inside the gate.

- **Page:** `/en/guides/where-to-find-ksef-number`
  - **Change:** description "KSeF assigns the 35-character number itself. Sellers see it after
    sending and in the UPO; buyers see it in the invoice list and under the QR code." -> "A KSeF
    number has 35 characters, e.g. 5265877635-20250826-0100001AF629-AF: the seller's NIP, a date and
    a code. Find it in the UPO or the KSeF invoice list." The example and its parts are in the
    guide's section "What a KSeF number looks like" (CIRFMF/ksef-api `numer-ksef.md`). Title, body
    and `updated` unchanged.
  - **Motivation:** 464 impr, 6 clicks, CTR 1.29%, pos 4.1 (published 2026-11-07, never changed).
    Its queries ask what the number looks like, which the old description did not show: "ksef
    number" 80 impr, 2 clicks, pos 2.7; "ksef number format" 8, 0 clicks, pos 1.0; "ksef id" 7, pos
    4.0; "ksef number example" 6, pos 2.7. The section anchor
    `#what-a-ksef-number-looks-like-and-what-it-tells-you` alone had 19 impr, pos 5.6.
  - **Baseline to compare:** the page and query figures above.

### Results

- **2026-11-14, login guides opening names ap.ksef.mf.gov.pl (body only):** baseline
  `/guides/logowanie-ksef` 1,018 impr, 4 clicks, CTR 0.39%, pos 7.9; `/en/guides/ksef-login` 855, 6,
  0.70%, pos 6.4; `/uk/guides/vkhid-do-ksef` 8 impr, pos 2.1. Now 62,997 impr, 25 clicks, CTR 0.04%,
  pos 5.2; 1,330, 14, 1.05%, pos 7.6; 2 impr, pos 6.0. Clicks rose 6x (PL) and 2x (EN), but
  impressions grew 60x on navigational „ksef logowanie" searches (50,867 impr, pos 4.7, CTR 0.02%)
  that want the government login page, so CTR fell. The PL description (2026-12-05) and EN
  description (2026-12-10) changed since, so the effect cannot be separated. No further change.

## 2026-12-11

Digest: `gsc-data` 2026-12-10 (GSC 2026-11-10 to 2026-12-07: 506 clicks, 94,886 impressions, CTR
0.53%, avg position 5.8; previous 28 days 152 clicks, CTR 1.16%). No crawl Problems: all 238 sitemap
URLs 200, no redirects, broken internal links or hreflang issues; sitemap still 0 errors, 6
warnings. The 12 not-indexed URLs are the same recent posts and guides and the `/uk/blog` and
`/uk/faq` listings as yesterday. Most low-CTR pages are inside the 28-day gate (login guides,
tokens, ryczałt, error codes, KSeF number, advance invoice, private person, corrective invoice, and
the posts published since 2026-11-13). Eligible but skipped: `/blog/najczestsze-bledy-walidacji-fa3`
(generic „błąd walidacji" queries, see 2026-12-05 Results), `/blog/terminy-ksef-data-wystawienia` (8
visible query impressions), `/blog/koniec-limitu-10000-zl` (32), `/en/blog/fa2-vs-fa3-ksef` (bare
„fa3”/„fa.3”/„fa 3” queries, 0 clicks even at pos 2-3, intent unclear).
`/blog/wakacje-skladkowe-zus` still has 0 impressions since 2026-11-28 while indexed (last crawl
2026-11-21) and self-canonical; left for the human check noted on 2026-12-10. No new Results lines:
the 2026-11-14 changes reach 28 days tomorrow.

- **Page:** `/blog/aplikacja-mobilna-ksef`
  - **Change:** title „Aplikacja mobilna KSeF wystawi fakturę tylko w zł" -> „Aplikacja mobilna KSeF
    wystawi i pobierze fakturę" (49 characters; no brand suffix); description „Darmowa aplikacja MF
    wystawia i odbiera faktury w KSeF, ale wystawi tylko podstawowe faktury krajowe w złotych i
    skoryguje tylko własne." -> „Darmowa aplikacja MF na Androida i iOS: wystawisz w niej fakturę w
    KSeF i pobierzesz zakupową. Wystawia jednak tylko podstawowe faktury krajowe w złotych." All
    facts are in the post's opening and its login and purchase-invoice sections (Podręcznik
    Aplikacji Mobilnej KSeF 10.2026, pkt 1.1, 3, 4, 6.9). Body and `updated` unchanged.
  - **Motivation:** 291 impr, 1 click, CTR 0.34%, pos 8.8 (published 2026-11-09, never retitled).
    The queries ask what the app is and whether it works on a phone for receiving invoices, while
    the old title led with a limitation: „ksef aplikacja mobilna" 30 impr, 0 clicks, pos 10.0; „jak
    pobrac fakture z ksef na telefonie" 7, pos 8.4; „aplikacja ksef na telefon" 5, pos 25.8;
    „aplikacja mobilna ksef" 5, pos 24.2; „aplikacja do faktur ksef" 5, pos 21.2; „mobilna faktura"
    5, pos 8.2.
  - **Baseline to compare:** the page and query figures above.

## 2026-12-10

Digest: `gsc-data` 2026-12-09 (GSC 2026-11-09 to 2026-12-06: 495 clicks, 83,213 impressions, CTR
0.59%, avg position 5.9; previous 28 days 158 clicks, CTR 1.22%). No crawl Problems: all 238 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 13
not-indexed URLs are the same recent posts and guides and the `/uk/blog` and `/uk/faq` listings as
yesterday. `/guides/logowanie-ksef` (51,962 impr, CTR 0.04%; „ksef logowanie" 41,730 impr, pos 4.7)
was changed on 2026-12-05 and is inside the gate. `/blog/wakacje-skladkowe-zus` went from 138-183
impressions a day (2026-11-23 to 11-26) to none since 2026-11-28, although it is 200, indexed (last
crawl 2026-11-21), self-canonical and linked from 22 pages; no code or content cause found, so it is
left for a human check in Search Console. `/blog/kary-ksef-2027-2028` still says „czeka Senat”; that
is the UD477 status item in the backlog.

- **Page:** `/en/guides/ksef-login`
  - **Change:** description "KSeF login goes through login.gov.pl (Profil Zaufany, mObywatel, bank,
    e-dowód) or a qualified signature. KSeF tokens are for software, not for you." -> "Go to
    ap.ksef.mf.gov.pl and choose “Zaloguj przez login.gov.pl”: Profil Zaufany, mObywatel, bank or
    e-dowód. A qualified signature has its own button." Same change as the PL guide on 2026-12-05;
    both facts are in the guide's opening (Taxpayer Application manual, ch. 4.1). Title, body and
    `updated` unchanged.
  - **Motivation:** 1,344 impr, 15 clicks, CTR 1.12%, pos 7.3 (title and description last changed
    2026-11-07). The queries are navigational and the old description did not give the address:
    "ksef login" 453 impr, 0 clicks, pos 5.3; "ksef log in" 73, pos 5.5; "login ksef" 38, pos 4.3;
    "ksef log" 17, pos 4.3; "ksef login gov" 16, pos 4.1; "ksef portal" 16, pos 5.9; "ksef 2.0
    login" 9, pos 3.0, all 0 clicks.
  - **Baseline to compare:** the page and query figures above.
- **Page:** `/blog/nota-korygujaca-ksef`
  - **Change:** description „Od 1 lutego 2026 r. nie ma noty korygującej, bo uchylono art. 106k
    ustawy o VAT. Błąd zgłaszasz sprzedawcy, a on wystawia fakturę korygującą." -> „Noty korygującej
    nie ma od 1 lutego 2026 r., także do faktur poza KSeF: art. 106k uchylono. Błąd zgłaszasz
    sprzedawcy, a on wystawia fakturę korygującą." The out-of-KSeF fact is in the post's section
    „Faktury poza KSeF i noty sprzed lutego 2026" (ustawa z 16.06.2023, art. 1 pkt 15 i art. 15).
    Title, body and `updated` unchanged.
  - **Motivation:** 461 impr, 4 clicks, CTR 0.87%, pos 5.7 (published 2026-10-16, never retitled).
    The two biggest queries ask about invoices outside KSeF, which the title says and the old
    description did not: „noty korygujące do faktur poza ksef" 14 impr, 0 clicks, pos 5.6; „nota
    korygująca do faktury poza ksef" 9, pos 7.1. Others: „czy nota korygująca jeszcze obowiązuje" 3,
    pos 10.7; „czy noty korygujące jeszcze obowiązują" 3, pos 10.7; „nota korygująca" 4, pos 5.8.
  - **Baseline to compare:** the page and query figures above.

### Results

- **2026-11-12 and 2026-11-13, private-person and foreign-buyer posts -> PDF-vs-XML posts:**
  baseline PL and UK "Discovered - currently not indexed", EN unknown to Google, 0 impressions, 1-3
  inbound content links. Now `/blog/pusta-faktura-pdf-xml` is "Submitted and indexed" (last crawl
  2026-12-05), still no impressions; `/en/blog/pdf-different-from-xml-ksef` and
  `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef` are still "Discovered - currently not indexed". The
  health crawl finds 6 (PL, EN) and 4 (UK) internal links. Partial success; no further links added
  today.
- **2026-11-13, EN private-person, VAT-exempt and end-of-limit posts (no change):** baseline 468,
  433 and 335 impr, mostly Polish fragment queries. Now 123 impr, 0 clicks, pos 8.0; 177, 0, pos
  6.6; 124, 0, pos 7.4. Impressions fell by 60-70% while the PL twins grew, which fits Google
  sending the Polish queries to the PL pages. No title change needed.

## 2026-12-09

Digest: `gsc-data` 2026-12-08 (GSC 2026-11-08 to 2026-12-05: 493 clicks, 66,683 impressions, CTR
0.74%, avg position 6.1; previous 28 days 156 clicks, CTR 1.21%). No crawl Problems: all 238 sitemap
URLs 200, no redirects, broken internal links or hreflang issues; sitemap still 0 errors, 6
warnings. The 13 not-indexed URLs are posts and guides published in the last 1-5 weeks and the
`/uk/blog` and `/uk/faq` listings, as before. `/blog/kary-ksef-2027-2028` (207 impr, CTR 0.48%)
still says „czeka Senat”; that needs the body update in the backlog (UD477 status), not a title-only
fix. `/blog/tokeny-ksef-po-2026` („do kiedy jest token" 115 impr, pos 9.9) has `updated` 2026-11-23
and is inside the gate. No new Results lines: the next logged changes (2026-11-12/13) reach 28 days
on 2026-12-10.

- **Page:** `/blog/faktura-zaliczkowa-ksef`
  - **Change:** title „Fakturę zaliczkową w KSeF wystawiasz jako ZAL" -> „Jak wystawić fakturę
    zaliczkową w KSeF?" (39 characters, keeps the brand suffix); description „Zaliczkę dokumentujesz
    w KSeF fakturą ZAL, a po wykonaniu usługi fakturą ROZ z numerami KSeF zaliczkowych. Zaliczka w
    miesiącu usługi nie wymaga ZAL." -> „Fakturę zaliczkową wystawiasz w KSeF jak każdą inną, z
    typem ZAL. Po usłudze wystawiasz ROZ z numerami KSeF zaliczkowych, chyba że zapłacono całość z
    góry." All facts are in the post's opening and its „Klient zapłacił całość z góry" section (art.
    106f ust. 4; Podręcznik KSeF 2.0 cz. II). Body and `updated` unchanged.
  - **Motivation:** 627 impr, 4 clicks, CTR 0.64%, pos 6.0 (published 2026-11-11, eligible today).
    The top query is the how-to question the title now matches: „jak wystawić fakturę zaliczkową w
    ksef" 42 impr, 0 clicks, pos 8.6 (+ „jak wystawic fakture zaliczkowa w ksef" 5, pos 9.0). The
    second asks whether it goes to KSeF at all, which the new description answers first: „czy
    fakturę zaliczkową wysyłamy do ksef" 13, pos 6.4; „czy fakturę zaliczkową trzeba wysyłać do
    ksef" 2, pos 10.5. Others: „faktura zaliczkowa ksef" 4, pos 13.5. The old description led with
    „zaliczkę dokumentujesz", not the yes/no answer.
  - **Baseline to compare:** the page and query figures above.

## 2026-12-08

Digest: `gsc-data` 2026-12-07 (GSC 2026-11-07 to 2026-12-04: 487 clicks, 59,732 impressions, CTR
0.82%, avg position 6.3; previous 28 days 158 clicks, CTR 1.23%). No crawl Problems: all 238 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 13
not-indexed URLs are posts and guides published in the last 1-5 weeks and the `/uk/blog` and
`/uk/faq` listings, as before. `/blog/kary-ksef-2027-2028` (200 impr, CTR 0.50%) still says the act
„czeka na Senat”; that is a content update already in the backlog (UD477 status item), not a title
fix. `/blog/faktura-zaliczkowa-ksef` („jak wystawić fakturę zaliczkową w ksef" 42 impr, pos 8.6)
becomes eligible tomorrow. No new Results lines: the next logged changes (2026-11-12/13) reach 28
days on 2026-12-10.

- **Page:** `/blog/ryczalt-ksef`
  - **Change:** title „Ryczałt nie zwalnia z KSeF. Decyduje status VAT" -> „Ryczałt, także bez VAT,
    nie zwalnia z KSeF" (42 characters, keeps the brand suffix); description „Ryczałt to forma PIT i
    niczego nie zmienia w KSeF. Sprawdź, czy jesteś czynnym podatnikiem VAT i komu wystawiasz
    fakturę: to decyduje o obowiązku." -> „Ryczałt to forma PIT i nie zmienia nic w KSeF. Na
    ryczałcie bez VAT (art. 113) fakturę dla firmy też wystawiasz w KSeF, do końca 2026 r. z limitem
    10 000 zł." Body: one sentence at the end of the opening paragraph saying the same for ryczałt
    bez VAT. All facts are in the post's art. 113 section (MF FAQ KSeF 2.0; Podręcznik KSeF 2.0 cz.
    II pkt 1.3). `updated` unchanged.
  - **Motivation:** 989 impr, 15 clicks, CTR 1.52%, pos 6.1 (published 2026-11-10, eligible today).
    The biggest queries ask about ryczałt without VAT, which the title and opening did not mention:
    „ksef a ryczałt bez vat" 58 impr, 0 clicks, pos 8.2; „ksef dla ryczałtowców bez vat" 6, pos 7.5;
    „ryczałt bez vat a ksef" 1, pos 9. Others: „ksef a ryczałt ewidencjonowany" 31, pos 7.8; „ksef a
    ryczałt" 13, pos 8.5; „ryczałt a ksef" 8, pos 9.2; „czy ryczałtowcy muszą mieć ksef" 6, pos 9.5.
  - **Baseline to compare:** the page and query figures above.

## 2026-12-07

Digest: `gsc-data` 2026-12-06 (GSC 2026-11-06 to 2026-12-03: 465 clicks, 45,688 impressions, CTR
1.02%, avg position 6.8; previous 28 days 156 clicks, CTR 1.23%). No crawl Problems: all 238 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 16
not-indexed URLs are posts and guides published in the last 1-5 weeks and the `/uk/blog` and
`/uk/faq` listings, as before. Of the low-CTR pages, the login guide (2026-12-05) and the
KSeF-number guide (2026-12-06) were just changed; `/blog/ryczalt-ksef` (published 2026-11-10; „ksef
a ryczałt bez vat" 54 impr, pos 8.1; „ksef a ryczałt ewidencjonowany" 28, pos 7.9) and
`/blog/faktura-zaliczkowa-ksef` (published 2026-11-11; „jak wystawić fakturę zaliczkową w ksef" 38
impr, pos 8.7) reach 28 days on 2026-12-08 and 2026-12-09 and are the next candidates. The other
eligible pages have 5-31 visible query impressions each. No new Results lines: the next logged
changes (2026-11-12/13) reach 28 days on 2026-12-10.

- **Page:** `/blog/kody-bledow-ksef`
  - **Change:** title „Błąd 450 w KSeF znaczy co innego przy fakturze" -> „Błąd weryfikacji
    semantyki faktury w KSeF (kod 450)" (50 characters; the brand suffix no longer fits, the name of
    the error comes first); description „Przy fakturze 450 to błąd weryfikacji semantyki: KSeF nie
    nadaje numeru, więc poprawiasz plik i wysyłasz go ponownie. Przy logowaniu 450 to błędny token."
    -> „Błąd weryfikacji semantyki dokumentu faktury (kod 450) znaczy, że KSeF odrzucił plik i nie
    nadał numeru. Popraw XML według pola details i wyślij go ponownie." Both facts are in the post's
    opening and its 430/450 section (open-api.json; Podręcznik KSeF 2.0 cz. II pkt 1.6.1); the login
    meaning of 450 stays in the opening and its own section. Body and `updated` unchanged.
  - **Motivation:** 889 impr, 13 clicks, CTR 1.46%, pos 5.3 (published 2026-11-06). The biggest
    query group is the error message users paste: „błąd weryfikacji semantyki dokumentu faktury" 47
    impr, pos 8.8; „… w ksef" 22, pos 9.1; „błąd semantyki ksef" 10, pos 7.1; „… co to znaczy" 7,
    pos 5.1; „ksef błąd weryfikacji semantyki dokumentu faktury" 4; „szczegóły błędu: błąd
    weryfikacji semantyki dokumentu faktury" 3, all 0 clicks. The code queries („błąd 450 ksef" 27,
    pos 5.9; „ksef błąd 450" 22, pos 6.5; „450 co to znaczy" 10; „kod 450 ksef" 7) keep „450" in the
    title. The old title had neither „weryfikacji" nor „semantyki".
  - **Baseline to compare:** the page and query figures above.

## 2026-12-06

Digest: `gsc-data` 2026-12-05 (GSC 2026-11-05 to 2026-12-02: 454 clicks, 43,432 impressions, CTR
1.05%, avg position 6.6; previous 28 days 150 clicks, CTR 1.23%). No crawl Problems: all 238 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. The 28
not-indexed URLs are posts and guides published in the last 1-5 weeks, the `/uk/blog` and `/uk/faq`
listings and the receiving-invoices guides, as on 2026-12-05. Of the low-CTR pages, the login guide
was changed yesterday; `/blog/tokeny-ksef-po-2026`, `/en/blog/fa2-vs-fa3-ksef`,
`/blog/faktura-zaliczkowa-ksef` and `/blog/aplikacja-mobilna-ksef` are inside the 28-day gate. The
eligible `/blog/terminy-ksef-data-wystawienia`, `/blog/koniec-limitu-10000-zl`,
`/en/blog/vat-exempt-ksef`, `/en/blog/most-common-fa3-validation-errors` and
`/en/blog/corrective-invoice-ksef` have 5-31 visible query impressions each, mostly noise. No new
Results lines: the next logged changes (2026-11-12/13) reach 28 days on 2026-12-10.

- **Page:** `/guides/numer-ksef-gdzie-znalezc`
  - **Change:** title „Numer KSeF faktury znajdziesz w KSeF, nie w XML" -> „Gdzie znaleźć numer KSeF
    faktury? W UPO i w KSeF" (48 characters, keeps the brand suffix). Both places are in the guide's
    opening and sections (Podręcznik AP, s. 32–33, 116–117 and 125–126). Description and `updated`
    unchanged.
  - **Motivation:** 716 impr, 1 click, CTR 0.14%, pos 9.5 (first seen 2026-11-11; 58-73 impr a day
    since 2026-11-30, pos 6.8-7.6). The visible queries ask where to find the number or the invoice:
    „skąd wziąć numer ksef" 2 impr, pos 9.0; „a skąd go wziąć" 2, pos 6.0; „ksef znajdz fv" 6, pos
    9.8; „znajdz fv w ksef" 2, pos 9.5; „numer faktury ksef" 3, pos 8.0. The old title led with the
    XML caveat, not the place. The EN twin (`/en/guides/where-to-find-ksef-number`, 265 impr, 5
    clicks, pos 3.0) is not changed.
  - **Baseline to compare:** the page and query figures above.

## 2026-12-05

Digest: `gsc-data` 2026-12-04 (GSC 2026-11-04 to 2026-12-01: 442 clicks, 35,571 impressions, CTR
1.24%, avg position 6.7). No crawl Problems: all 238 sitemap URLs 200, no broken internal links or
hreflang issues; sitemap still 0 errors, 6 warnings. The 33 not-indexed URLs are posts and guides
published in the last 1-5 weeks, the `/uk/blog` and `/uk/faq` listings, and the receiving-invoices
guides (unchanged since 2026-11-24). The login guides and the FA(3) errors posts became eligible
today. Only the PL login guide is changed: the EN login guide and the PL errors post improved after
their 2026-11-07 retitle (see Results). `/blog/koniec-limitu-10000-zl`, `/blog/zwolniony-z-vat-ksef`
and `/en/blog/vat-exempt-ksef` are eligible too, but have 6-16 visible queries of 1-7 impressions
each, too thin to build a title on.

- **Page:** `/guides/logowanie-ksef`
  - **Change:** title „Logowanie do KSeF Profilem Zaufanym lub podpisem" -> „Logowanie do KSeF 2.0
    przez Profil Zaufany" (42 characters, the brand suffix now fits); description „Do KSeF logujesz
    się przez login.gov.pl: Profilem Zaufanym, mObywatelem, bankiem lub e-dowodem, albo podpisem
    kwalifikowanym. Token jest dla programów." -> „Wejdź na ap.ksef.mf.gov.pl i wybierz „Zaloguj
    przez login.gov.pl”: Profil Zaufany, mObywatel, bank lub e-dowód. Podpis kwalifikowany ma osobny
    przycisk." Both facts are in the guide's opening (Podręcznik Aplikacji Podatnika KSeF 2.0,
    rozdz. 4.1). `updated` unchanged.
  - **Motivation:** 9,192 impr, 13 clicks, CTR 0.14%, pos 7.5; impressions jumped from ~200 a day to
    700-1,600 a day since 2026-11-25. The queries are navigational: „ksef logowanie" 3,955 impr, 6
    clicks, pos 6.7; „ksef logowanie przez profil zaufany" 856, 0, pos 8.6; „logowanie do ksef
    profilem zaufanym" 364, 3, pos 8.6; „ksef zaloguj" 240, pos 8.2; „ksef 2.0 logowanie" 188, pos
    8.0; „logowanie ksef 2.0" 137, pos 9.6; „logowanie do ksef 2.0" 103, pos 10.1; „ksef 2.0
    logowanie przez profil zaufany" 97, pos 8.9. The old title lacked „2.0" (about 600 impressions
    of queries) and the „przez profil zaufany" phrasing; the old description did not give the login
    address these searchers want.
  - **Baseline to compare:** the page and query figures above.

### Results

- **2026-11-07, login guide titles and descriptions:** baseline `/guides/logowanie-ksef` 1,019 impr,
  7 clicks, CTR 0.69%, pos 8.1; „ksef logowanie" 213 impr, pos 9.4; „kse logowanie" 152, pos 9.2;
  „ksef logowanie przez profil zaufany" 178, 4 clicks, pos 5.1. Now 9,192 impr, 13 clicks, CTR
  0.14%, pos 7.5; „ksef logowanie" 3,955, pos 6.7; „kse logowanie" 162, pos 7.1; „ksef logowanie
  przez profil zaufany" 856, 0 clicks, pos 8.6. Impressions and the head query's position up, CTR
  down; changed again today. `/en/guides/ksef-login` baseline 690 impr, 5 clicks, CTR 0.72%, pos
  6.6; "ksef login" 231, pos 4.8. Now 1,289 impr, 14 clicks, CTR 1.09%, pos 6.6; "ksef login" 448,
  pos 5.2; "ksef log in" 71, pos 5.5. CTR improved.
- **2026-11-07, FA(3) errors post title and description:** baseline 1,086 impr, CTR 0.37%; „błąd
  walidacji co to" 117, pos 8.6; „błąd walidacji" 109, pos 6.7. Now 2,251 impr, 13 clicks, CTR
  0.58%, pos 5.6; „błąd walidacji co to" 150, pos 5.2; „błąd walidacji" 160, pos 4.8; „błąd
  walidacji co to znaczy" 90, pos 5.0, all 0 clicks. CTR and positions improved; the generic „błąd
  walidacji" queries probably mostly come from outside KSeF, so no further change.
- **2026-11-07, sole-trader, tokens and Aplikacja Podatnika pages -> login guides:** see the login
  guide figures above; the effect cannot be separated from the same-day title changes.

## 2026-12-04

Digest: `gsc-data` 2026-12-04 (GSC 2026-11-04 to 2026-12-01: 442 clicks, 35,571 impressions, CTR
1.24%, avg position 6.7; previous 28 days 141 clicks, CTR 1.20%). No crawl Problems: all 238 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. No title
or description changes: the login guides and the FA(3) errors post (retitled 2026-11-07) become
eligible tomorrow; the other low-CTR pages are under 28 days old, changed on 2026-11-24, or have
`updated` within 28 days. The eligible ones (`/blog/terminy-ksef-data-wystawienia`,
`/blog/wdt-dowody-stawka-0`, `/blog/nota-korygujaca-ksef`, `/en/blog/corrective-invoice-ksef`) have
4-48 query impressions each, and the nota title already matches its top queries („nota korygująca do
faktury poza ksef" 8 impr, pos 7.0; „noty korygujące do faktur poza ksef" 8, pos 5.6). Wrong-locale
guide URLs that got impressions after their PL guide was published
(`/en/guides/srodowisko-testowe-ksef` 259 impr, `/en/guides/numer-ksef-gdzie-znalezc` 199) dropped
to 0-1 a day once the EN guides were indexed (`/en/guides/ksef-test-environment` 39 impr on
2026-12-01, `/en/guides/where-to-find-ksef-number` 43), so no fix is needed.

- **Pages:** `/blog/numer-ksef-w-przelewie`, `/en/blog/ksef-number-in-bank-transfer`,
  `/uk/blog/nomer-ksef-u-perekazi`
  - **Change:** body only. One sentence after the paragraph on when MPP is mandatory (art. 108a ust.
    1a) saying the seller marks it in `P_18A`, linking `/blog/mpp-split-payment-ksef`,
    `/en/blog/split-payment-mpp-ksef` and `/uk/blog/podilenyy-platizh-mpp-ksef`.
  - **Motivation:** the MPP posts (published 2026-10-22) are still "Discovered - currently not
    indexed" in all three locales, with the fewest internal links of any not-indexed URL: 3 (PL, EN)
    and 4 (UK), of which only 2 from content (white-list and foreign-buyer posts). The bank-transfer
    posts are indexed, have a section on split payment, and the EN one is a strong page (437 impr,
    18 clicks, pos 4.5; PL 93 impr, pos 7.2).
  - **Baseline to compare:** URL Inspection state of the three MPP posts (all Discovered - not
    indexed, no impressions).

### Results

- **2026-10-28, Aplikacja Podatnika guides -> bank-account validator pages:** baseline was
  `/validator/bledny-numer-rachunku-bankowego` "Discovered - currently not indexed"; EN 76 impr, pos
  10.9; UK 2 impr, pos 5.5. Now PL "Submitted and indexed", 2 impr, pos 4.5; EN 135 impr, 0 clicks,
  pos 20.0 (worse); UK 3 impr, pos 5.7. Indexing fixed, no traffic gain.
- **2026-11-03, wrong-locale redirects 307 -> 308:** baseline was impressions on five redirecting
  URLs. Now `/en/blog/usuniecie-faktury-ksef` had 8 impr on 2026-11-04 and none since; the other
  four have none. Targets: `/en/blog/delete-invoice-ksef` 89 impr, pos 5.5;
  `/blog/faktura-z-kasy-fiskalnej-ksef-2027` 465 impr, 10 clicks, pos 5.6;
  `/guides/uprawnienia-ksef-ksiegowa` 97 impr, 3 clicks, pos 9.7;
  `/uk/blog/vydalennya-rakhunku-ksef` indexed, no impressions. Worked as intended.

## 2026-11-24

Digest: `gsc-data` 2026-11-23 (GSC 2026-10-24 to 2026-11-20: 262 clicks, 19,848 impressions, CTR
1.32%, avg position 6.5; previous 28 days 123 clicks, CTR 1.33%). No crawl Problems: all 225 sitemap
URLs 200, no redirects, noindex, canonical or hreflang issues; sitemap still 0 errors, 6 warnings.
The 34 not-indexed URLs are posts and guides published in the last 1-3 weeks, the `/uk/blog` and
`/uk/faq` listings, and the three receiving-invoices guides (Discovered - currently not indexed
since at least 2026-10-19 despite 15-18 internal links each; no code or content cause found). Of the
low-CTR pages, only four are past the 28-day gate today; `/blog/fa2-vs-fa3-ksef` (EN),
`/blog/koniec-limitu-10000-zl`, `/en/blog/vat-exempt-ksef` and `/en/blog/end-of-10000-pln-limit`
have `updated` or a logged change within 28 days, the login guides and the FA(3) errors post were
retitled on 2026-11-07, and the date and KSeF-number pages are under 28 days old.

- **Page:** `/blog/faktura-korygujaca-ksef`
  - **Change:** title „Korektę faktury w KSeF wystawisz w 6 krokach" -> „Wystaw fakturę korygującą w
    KSeF w 6 krokach" (44 characters, keeps the brand suffix). Description unchanged.
  - **Motivation:** 499 impr, 5 clicks, CTR 1.00%, pos 7.9. Visible queries are almost all „jak
    wystawić / zrobić fakturę korygującą / korektę w ksef": „jak wystawić fakturę korygującą w ksef"
    5 impr, pos 11.6; „faktura korygująca w ksef" 2, pos 11; „jak w ksef wystawić fakturę
    korygującą" 1, pos 9. The old title had „korektę faktury" but not „fakturę korygującą", and its
    verb came last.
  - **Baseline to compare:** the page and query figures above.
- **Page:** `/blog/faktura-dla-osoby-prywatnej-ksef`
  - **Change:** description „Nie musi, także od 2027 r. Wystarczy PDF. Jeśli wystawisz ją w KSeF
    dobrowolnie, klient pobierze ją przez kod QR, bez logowania." -> „Nie musi, także od 2027 r.:
    wystarczy PDF. Jeśli wystawisz ją w KSeF, osoba prywatna pobierze ją bez logowania, skanując kod
    QR, który jej przekażesz." Body: the opening sentence now ends „…z kodem QR, a po jego
    zeskanowaniu pobierze ją z KSeF bez logowania." (sourced in the post's QR section, Podręcznik
    KSeF 2.0 cz. II pkt 5.3–5.7). Title unchanged: it still answers the main question.
  - **Motivation:** 282 impr, 0 clicks, pos 6.7. Every visible query asks whether and how a private
    person downloads the invoice from KSeF: „czy osoba prywatna może pobrać fakturę z ksef" 6 impr,
    pos 7.0; „czy osoba fizyczna może pobrać fakturę z ksef" 3, pos 9.0; „jak pobrać fakturę z ksef
    dla osoby fizycznej" 3, pos 8.7; „jak pobrać fakturę z ksef bez logowania" 1, pos 11. The
    opening said only that the client will not find it in KSeF by themselves.
  - **Baseline to compare:** the page and query figures above.
- **Pages:** `/en/blog/corrective-invoice-ksef`, `/en/blog/invoice-for-private-person-ksef`
  - **Change:** none.
  - **Why not:** eligible, but the visible queries are Polish fragments or noise („w ksef", „poszła
    do ksef", „a dla osoby prywatnej?", "xxxxxxxxxxxxzz"); only 63 of 1,043 and 8 of 308 impressions
    have a query. Hreflang checked as the 2026-11-13 entry asked: both pairs list pl, en, uk and
    x-default (-> PL) correctly, so there is nothing to fix.

### Results

- **2026-10-18, 10,000 zł limit posts -> cash-register posts:** baseline was PL and EN "Discovered -
  currently not indexed". Now all three "Submitted and indexed";
  `/blog/faktura-z-kasy-fiskalnej-ksef-2027` 180 impr, 2 clicks, pos 6.7; EN 1 impr; UK none.
- **2026-10-19, login guides -> receiving-invoices guides:** baseline was all three "Discovered -
  currently not indexed". Unchanged: still Discovered, no impressions, now with 15-18 internal links
  each. Needs a manual indexing request.
- **2026-10-19, sole-trader posts -> accountant-access guides:** baseline was PL and EN
  "Discovered - currently not indexed". Now all three indexed; `/guides/uprawnienia-ksef-ksiegowa`
  45 impr, 2 clicks, pos 5.2; EN 30 impr, 1 click, pos 6.8; UK 1 impr.
- **2026-10-21, FA(3) errors post definition paragraph:** baseline page 629 impr, CTR 1.27%, pos
  7.1; „błędy walidacji co to znaczy" pos 10.4, „co oznacza błąd walidacji" pos 10.5, „co to jest
  błąd walidacji" pos 6.7. Now 2,080 impr, 7 clicks, CTR 0.34%, pos 5.8; those queries at pos 6.3,
  6.0 and 5.8 (23, 30, 27 impr), „błąd walidacji co to" 166 impr, pos 6.0, all 0 clicks. Positions
  improved, clicks did not; the 2026-11-07 title change is the next thing to measure (eligible again
  from 2026-12-05).

## 2026-11-20

Digest: `gsc-data` 2026-11-20 (GSC 2026-10-21 to 2026-11-17: 219 clicks, 17,092 impressions, CTR
1.28%, avg position 6.7; previous 28 days 112 clicks, CTR 1.26%). Manual run. No title or
description changes: the four pages considered are all inside the 28-day gate.

- **Pages:** `/guides/logowanie-ksef`, `/blog/najczestsze-bledy-walidacji-fa3`,
  `/blog/faktura-zagraniczna-ksef`, `/en/blog/corrective-invoice-ksef`
  - **Change:** none.
  - **Why not:** the login guide and the FA(3) errors post had title and description rewritten on
    2026-11-07 (eligible 2026-12-05); the foreign-buyer post has `updated: 2026-11-02` and a body
    edit on 2026-11-13; the EN corrective post was retitled on 2026-10-26 (eligible 2026-11-23).
  - **Baseline to compare:** login guide 1,952 impr, 6 clicks, CTR 0.31%, pos 7.8; errors post 1,766
    impr, 6 clicks, CTR 0.34%; foreign-buyer post 1,094 impr, 16 clicks, CTR 1.46%, pos 5.1; EN
    corrective post 1,180 impr, 9 clicks, CTR 0.76%, pos 6.5.

- **Check:** hreflang and canonicals for wrong-locale ranking (the open question from 2026-11-13).
  - **Pairs checked:** `/blog/fa2-vs-fa3-ksef` and `/en/blog/fa2-vs-fa3-ksef` (EN takes „fa3",
    „fa.3"), `/guides/logowanie-ksef` and `/en/guides/ksef-login` („ksef logowanie" split),
    `/blog/oplata-za-wpis-ceidg-oszustwo` and `/uk/blog/oplata-za-zapys-ceidg-shakhraistvo` („ceidg"
    on the UK page).
  - **Result:** no defect. In production every URL is 200, self-canonical, with reciprocal hreflang
    (pl/en/uk where the translation exists, `x-default` = PL) and the right `<html lang>`;
    `localeDetection` is off, so `Accept-Language` causes no redirect. All 141 content files have a
    reciprocal `translations` map. The sitemap carries no `xhtml:link` alternates; hreflang is
    on-page only.
  - **Conclusion:** the wrong-locale ranking is Google's choice for language-neutral tokens, not a
    markup problem. Do not re-check hreflang on later runs unless the metadata code changes.

## 2026-11-14

Digest: `gsc-data` 2026-11-13 (GSC 2026-10-14 to 2026-11-10: 159 clicks, 13,391 impressions, CTR
1.19%, avg position 6.9; previous 28 days 91 clicks, CTR 1.06%). No crawl Problems: all 213 sitemap
URLs 200, no redirects, noindex, canonical mismatches or broken internal links; sitemap still 0
errors, 6 warnings. The 32 not-indexed URLs are posts and guides published in the last 1-3 weeks
plus the `/uk/blog` and `/uk/faq` listings (Crawled - currently not indexed). No title or
description changes: every page in the low-CTR list had its title or description changed on
2026-10-26 or later, or has frontmatter `updated` within 28 days, and the FA(2) vs FA(3) and
test-invoice pages are in open content PR #207. The earliest eligible title changes are
`/en/blog/corrective-invoice-ksef`, `/blog/faktura-korygujaca-ksef`,
`/blog/faktura-dla-osoby-prywatnej-ksef` and `/en/blog/invoice-for-private-person-ksef` from
2026-11-23.

- **Pages:** `/guides/logowanie-ksef`, `/en/guides/ksef-login`, `/uk/guides/vkhid-do-ksef`
  - **Change:** body only (title and description unchanged). The opening sentence now names where
    you log in, with a link: PL „Tak, do KSeF zalogujesz się Profilem Zaufanym: w Aplikacji
    Podatnika KSeF 2.0 wybierasz…" -> „Do KSeF zalogujesz się w Aplikacji Podatnika KSeF 2.0 na
    ap.ksef.mf.gov.pl: wybierasz…"; EN "in the KSeF 2.0 Taxpayer Application, choose…" -> "in the
    KSeF 2.0 Taxpayer Application at ap.ksef.mf.gov.pl, choose…"; UK „До KSeF можна увійти через
    Profil Zaufany: в Aplikacja Podatnika…" -> „До KSeF входиш в Aplikacja Podatnika … на
    ap.ksef.mf.gov.pl: обираєш…". The address sentence at the start of „Jak wygląda logowanie" and
    its EN and UK equivalents is removed, so the address appears once (STYLE.md section 3).
  - **Motivation:** the PL opening answered a yes/no question („Tak, …") while the page ranks for
    navigational queries that want the login page: „ksef logowanie" 256 impr, 0 clicks, pos 9.3;
    „kse logowanie" 124, 0, pos 9.1; „logowanie kse" 19, pos 8.4; „ksef zaloguj" 25, pos 5.5; „ksef
    logowanie przez profil zaufany" 167, 2 clicks, pos 4.9. EN: "ksef login" 308 impr, 1 click, pos
    5.0; „ksef logowanie" 168, 1, pos 8.3; "ksef log in" 42, pos 5.2. Google often uses the opening
    as the snippet, so it should hold the address.
  - **Baseline to compare:** `/guides/logowanie-ksef` 1,018 impr, 4 clicks, CTR 0.39%, pos 7.9;
    `/en/guides/ksef-login` 855 impr, 6 clicks, CTR 0.70%, pos 6.4; `/uk/guides/vkhid-do-ksef` 8
    impr, pos 2.1; query positions above.

### Results

- **2026-10-17, FA(2) vs FA(3) posts -> JST/GV validator page:** baseline was
  `/en/validator/missing-jst-gv-podmiot2` "Discovered - currently not indexed". Now "Submitted and
  indexed", 39 impr, 1 click, pos 5.3 (first impression 2026-10-23).
- **2026-10-17, PDF-vs-XML posts -> bank-account validator page:** baseline was
  `/validator/bledny-numer-rachunku-bankowego` "Discovered - currently not indexed". Now "Submitted
  and indexed", still no impressions; `/en/validator/invalid-bank-account-number-invoice` 116 impr,
  0 clicks, pos 11.3; UK indexed, 3 impr, pos 4.3. Later runs (2026-10-28) added more links to the
  same pages, so the effect is not this change's alone.

## 2026-11-13

Digest: `gsc-data` 2026-11-12 (GSC 2026-10-13 to 2026-11-09: 152 clicks, 13,133 impressions, CTR
1.16%, avg position 6.9; previous 28 days 85 clicks, CTR 0.99%). No crawl Problems: all 203 sitemap
URLs 200, no broken internal links or hreflang issues; sitemap still 0 errors, 6 warnings. No title
or description changes: every page in the low-CTR list had its title or description changed on
2026-10-26 or later, or has frontmatter `updated` within 28 days; `/blog/tokeny-ksef-po-2026`
(„token ksef do kiedy" and variants, ~50 impr, pos 7-8, 0 clicks) was updated on 2026-11-11. The
FA(2) vs FA(3) and test-invoice pages are in open content PR #207. No new Results lines: the next
logged change old enough (2026-10-17) reaches 28 days tomorrow.

- **Pages:** `/blog/faktura-zagraniczna-ksef`, `/en/blog/foreign-invoice-ksef`,
  `/uk/blog/rakhunok-inozemnomu-kontrahenty-ksef`
  - **Change:** body only. One sentence after „wyślij mu czytelną kopię (PDF z kodem QR)" (and its
    EN and UK equivalents) saying MF requires that copy to be consistent with the XML in KSeF,
    linking `/blog/pusta-faktura-pdf-xml`, `/en/blog/pdf-different-from-xml-ksef` and
    `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef`. The PDF post's section „Nabywca bez NIP-u albo z
    zagranicy" covers exactly this case and sources the claim (Podręcznik KSeF 2.0 cz. II pkt 1.6.5,
    5.1, 5.3.1).
  - **Motivation:** the PDF-vs-XML posts are still PL and UK "Discovered - currently not indexed",
    EN "Discovered - currently not indexed" (was unknown to Google), with no impressions. The health
    crawl finds 3 internal links to the PL and EN posts (blog listing, the private-person post added
    2026-11-12, the end-of-limit post). The foreign-buyer post is the site's third PL page by
    impressions (662 impr, 7 clicks, pos 6.0; EN 49 impr, pos 7.6).
  - **Baseline to compare:** URL Inspection state of the three PDF-vs-XML posts (all Discovered -
    not indexed, 0 impressions).

## 2026-11-13

Digest: `gsc-data` 2026-11-12 (GSC 2026-10-13 to 2026-11-09: 152 clicks, 13,133 impressions, CTR
1.16%, avg position 6.9). Weekly content plan asked for new EN titles and descriptions on three
pages with impressions and no clicks. No title or description changes: all three are inside the
28-day gate, and the queries they get are Polish fragments an English title cannot match.

- **Pages:** `/en/blog/invoice-for-private-person-ksef`, `/en/blog/vat-exempt-ksef`,
  `/en/blog/end-of-10000-pln-limit`
  - **Change:** none.
  - **Why not:** `/en/blog/invoice-for-private-person-ksef` (468 impr, 0 clicks, pos 5.9) and
    `/en/blog/end-of-10000-pln-limit` (335 impr, 1 click, pos 6.2) had their titles rewritten on
    2026-10-26; the end-of-limit description changed again on 2026-11-07. `/en/blog/vat-exempt-ksef`
    (433 impr, 1 click, pos 6.2) keeps its 2026-10-08 title but has `updated: 2026-11-07`. Earliest
    eligible dates: private person 2026-11-23, end of limit and VAT-exempt 2026-12-05.
  - **Queries:** almost all impressions come from short Polish follow-up phrases, one or two
    impressions each: private person „faktura dla osoby prywatnej”, „a dla osoby prywatnej?”, „nie
    mam nip”, „a w 2027”; VAT-exempt „jestem zwolniony z vat”, „zwolniony z vat”, „art 113”, „nie
    jestem vatowcem”, plus the English "not subject to vat - based on art. 100 sec. 1 item 4 of the
    act" (3 impr, pos 9.3); end of limit „ksef 2027” (8 impr, pos 5.0), „limit vat 2027”, „1
    stycznia 2027”. The PL versions rank for the same topics
    (`/blog/faktura-dla-osoby-prywatnej-ksef` 301 impr, pos 7.4; `/blog/zwolniony-z-vat-ksef` 170,
    pos 6.6; `/blog/koniec-limitu-10000-zl` 488, pos 7.7). Google showing the EN page for Polish
    queries is a locale-targeting question, not a title one; the next eligible run should check
    hreflang on these three pairs before retitling.
  - **Baseline to compare:** the page figures above.

## 2026-11-12

Digest: `gsc-data` 2026-11-11 (GSC 2026-10-12 to 2026-11-08: 158 clicks, 12,965 impressions, CTR
1.22%, avg position 6.9; previous 28 days 76 clicks, CTR 0.89%). No crawl Problems: all 190 sitemap
URLs 200; sitemap still 0 errors, 6 warnings. No title or description changes: every page in the
low-CTR list had its title or description changed on 2026-10-26 or later, or has frontmatter
`updated` within 28 days. Wrong-locale URLs (e.g. `/en/blog/najem-lokalu-ksef`, 59 impr) still get
impressions; they 308 to the right slug since 2026-11-03 and no internal link points to them (all
MDX links checked against the slug list), so no fix today. The live site could not be reached from
the routine's environment.

- **Pages:** `/blog/faktura-dla-osoby-prywatnej-ksef`, `/en/blog/invoice-for-private-person-ksef`,
  `/uk/blog/rakhunok-dlya-pryvatnoyi-osoby-ksef`
  - **Change:** body only. One sentence after the art. 106gb ust. 4 paragraph (invoice handed to a
    consumer outside KSeF) saying MF requires the PDF or printout to be consistent with the XML,
    linking `/blog/pusta-faktura-pdf-xml`, `/en/blog/pdf-different-from-xml-ksef` and
    `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef`. The PDF post already links back and sources the claim
    (Podręcznik KSeF 2.0 cz. II pkt 1.1, 1.6.5, 4.1).
  - **Motivation:** the PDF-vs-XML post (published 2026-10-15) is still PL "Discovered - currently
    not indexed", EN "URL is unknown to Google", UK "Discovered - currently not indexed", with 1, 1
    and 0 inbound content links (only from the end-of-limit post). The private-person posts are
    indexed (PL 303 impr, pos 7.4; EN 471 impr, pos 6.0).
  - **Baseline to compare:** URL Inspection state of the three PDF-vs-XML posts above.

### Results

- **2026-10-13, FA(3) errors posts -> validator pages:** baseline was "URL is unknown to Google" for
  `/validator/bledny-numer-rachunku-bankowego`, `/validator/xml-nie-jest-poprawnie-sformatowany` and
  `/en/validator/missing-jst-gv-podmiot2`. All three are now "Submitted and indexed";
  `/validator/xml-nie-jest-poprawnie-sformatowany` 26 impr, pos 4.4;
  `/en/validator/missing-jst-gv-podmiot2` 33 impr, 1 click, pos 5.5; the PL bank-account page has no
  impressions yet. Later runs added more links to the same pages, so the effect is not this change's
  alone.
- **2026-10-14, strict-XML posts -> malformed-XML pages:** PL page went from unknown to Google to
  indexed (see above); `/en/validator/malformed-xml-invoice` indexed, 161 impr, 0 clicks, pos 9.2.

## 2026-11-07

GSC 28-day data supplied by hand (pages that rank but get almost no clicks). `updated` left
unchanged: metadata-only edits are not significant content updates.

- **Page:** `/guides/logowanie-ksef`
  - **Change:** title "Do KSeF zalogujesz się Profilem Zaufanym" -> "Logowanie do KSeF Profilem
    Zaufanym lub podpisem"; description now lists the login.gov.pl methods and the qualified
    signature, token note kept.
  - **Motivation:** "ksef logowanie" 213 impr pos 9.4, "kse logowanie" 152 pos 9.2, "ksef logowanie
    przez profil zaufany" 178 pos 5.1 (4 clicks), "ksef 2.0 logowanie przez profil zaufany" 43 pos
    8.2. The old title lacked the head term.
- **Page:** `/en/guides/ksef-login`
  - **Change:** title "KSeF login: Profil Zaufany or qualified signature" -> "KSeF login with Profil
    Zaufany or e-signature"; description leads with "KSeF login goes through login.gov.pl".
  - **Motivation:** "ksef login" 231 impr pos 4.8 (1 click), "ksef logowanie" 146 pos 8.4, "ksef log
    in" 36 pos 5.0.
- **Page:** `/blog/najczestsze-bledy-walidacji-fa3`
  - **Change:** title "Co znaczy błąd walidacji KSeF i jak go naprawić?" -> "Błąd walidacji w KSeF
    oznacza odrzucony plik XML"; description now opens with the definition ("Błąd walidacji znaczy,
    że plik XML faktury nie spełnia wymagań KSeF...").
  - **Motivation:** 1,086 impr, CTR 0.37%; "błąd walidacji co to" 117 pos 8.6, "błąd walidacji" 109
    pos 6.7, "co oznacza błąd walidacji" 19, "co to jest błąd walidacji" 20, "błędy walidacji co to
    znaczy" 17.

## 2026-11-07

Digest: `gsc-data` 2026-11-06 (GSC 2026-10-07 to 2026-11-03: 141 clicks, 11,754 impressions, CTR
1.20%, avg position 6.8; previous 28 days 70 clicks, CTR 0.73%). No crawl Problems: all 188 sitemap
URLs 200, no broken internal links, canonical, noindex or hreflang issues; sitemap still 0 errors, 6
warnings. The 25 not-indexed URLs are posts published or updated in the last 1-3 weeks plus the
`/uk/blog` and `/uk/faq` listings (Crawled - currently not indexed, 58 internal links each, no
fixable cause found). No title or description changes: every page in the low-CTR list had its title
or description changed on 2026-10-26 or later, or has frontmatter `updated` within 28 days
(`/en/guides/ksef-login` 2026-10-26). The only eligible one, `/en/blog/vat-exempt-ksef` (358 impr, 0
clicks, pos 6.4, last changed 2026-10-08), ranks almost only for Polish queries („jestem zwolniony z
vat", „zwolnienie podmiotowe", „w ksef"), so an English title rewrite would not help.

- **Pages:** `/blog/ksef-dla-jdg`, `/blog/certyfikaty-vs-tokeny-ksef`,
  `/guides/aplikacja-podatnika-ksef-pierwsza-faktura`, `/en/blog/ksef-for-sole-traders`,
  `/en/blog/certificates-vs-tokens-ksef`, `/en/guides/ksef-taxpayer-app-first-invoice`
  - **Change:** body only. One link each to `/guides/logowanie-ksef` (PL) or `/en/guides/ksef-login`
    (EN), in the sentence where the post already tells the reader to log in with Profil Zaufany.
  - **Motivation:** login queries rank the guides at positions 5-9 with few clicks: „ksef logowanie"
    (213 impr, pos 9.4, 0 clicks -> PL guide; 146 impr, pos 8.4 -> EN guide), „kse logowanie" (152,
    pos 9.2, 0 clicks), „ksef logowanie przez profil zaufany" (178, pos 5.1, 4 clicks), "ksef login"
    (231, pos 4.8, 1 click). The health crawl found only 10 internal links to
    `/guides/logowanie-ksef`; none came from the sole-trader hub post, the tokens/certificates post
    (the site's login-methods comparison) or the Aplikacja Podatnika guide.
  - **Baseline to compare:** `/guides/logowanie-ksef` 1,019 impr, 7 clicks, CTR 0.69%, pos 8.1;
    `/en/guides/ksef-login` 690 impr, 5 clicks, CTR 0.72%, pos 6.6; positions of the queries above.
    Title and description changes can be considered from 2026-11-23 (28 days after `updated`).

### Results

- **2026-10-07, blog listing titles:** no GSC baseline. Now `/blog` 7 impr, 0 clicks, pos 7.0
  (previous 28 days 5 impr, pos 16.8); `/en/blog` 2 impr, pos 7.5 (6, pos 10.8); `/uk/blog` no
  impressions and Crawled - currently not indexed. Listings are not search landing pages; the
  duplicate-title Problem is gone.
- **2026-10-09, `/waluty` descriptions:** no GSC baseline (no impressions then). Now `/waluty` 51
  impr, 1 click, pos 6.3 (previous 28 days 38 impr, 0 clicks, pos 7.6); `/en/waluty` 34 impr, 0
  clicks, pos 4.0 (146, pos 6.8); `/uk/waluty` no impressions. Description-length Problem gone.

## 2026-11-03

Digest: `gsc-data` 2026-11-02 (GSC 2026-10-03 to 2026-10-30: 129 clicks, 10,368 impressions, CTR
1.24%, avg position 6.8). No title or description changes: every page in the low-CTR list had its
title or description changed on 2026-10-08 or later (most on 2026-10-26, the FA(3) errors post on
2026-10-29 and in open content PR #186), so none has had 28 days yet. All 181 sitemap URLs 200;
sitemap still 0 errors, 6 warnings. The 24 not-indexed URLs are posts published or updated in the
last 1-3 weeks. No Results lines yet: the oldest logged change (2026-10-07) is 27 days old. The live
site could not be reached from the routine's environment.

- **Pages:** all `/{locale}/blog/<slug>` and `/{locale}/guides/<slug>` URLs that use another
  locale's slug (`apps/web/src/app/[locale]/{blog,guides}/[slug]/page.tsx`)
  - **Change:** the redirect to the correct locale slug (`resolveContentRedirect`) now uses
    `permanentRedirect` (308) instead of `redirect` (307).
  - **Motivation:** Search Console reports impressions on wrong-locale URLs that only redirect:
    `/en/blog/usuniecie-faktury-ksef` (30 impr), `/blog/cash-register-invoices-ksef-2027` (13),
    `/blog/rakhunok-z-kasovogo-aparata-ksef-2027` (13), `/guides/ksef-accountant-access` (9, pos
    11.6), `/uk/blog/usuniecie-faktury-ksef` (2). A temporary redirect tells Google to keep the
    source URL, so it competes with the real page; a permanent one moves the signals to the target.
  - **Baseline to compare:** these five URLs should stop getting impressions, and the target pages
    (`/en/blog/delete-invoice-ksef`, `/blog/faktura-z-kasy-fiskalnej-ksef-2027`,
    `/guides/uprawnienia-ksef-ksiegowa`, `/uk/blog/vydalennya-rakhunku-ksef`) keep or gain them.

## 2026-10-28

Digest: `gsc-data` 2026-10-27 (GSC 2026-09-27 to 2026-10-24: 125 clicks, 9,217 impressions, CTR
1.36%, avg position 6.8). No title or description changes: every page in the low-CTR list had its
title or description rewritten on 2026-10-26 (commits "sharpen low-CTR titles" and follow-ups) or
has frontmatter `updated` within 28 days (`/blog/faktura-zagraniczna-ksef` 2026-10-27, also in open
content PR #179). No crawl Problems (all 164 sitemap URLs 200, no broken links, no canonical, robots
or hreflang issues); sitemap still 0 errors, 6 warnings. No Results lines yet: the oldest logged
change is from 2026-10-07 (21 days).

- **Pages:** `/guides/aplikacja-podatnika-ksef-pierwsza-faktura`,
  `/en/guides/ksef-taxpayer-app-first-invoice`,
  `/uk/guides/pershyy-rakhunok-v-aplikatsiyi-podatnyka`
  - **Change:** body only. One sentence after the payment bullet in the form walkthrough (enter the
    account number without spaces: 26 digits, or 28 characters as an IBAN with "PL") linking
    `/validator/bledny-numer-rachunku-bankowego`,
    `/en/validator/invalid-bank-account-number-invoice` and
    `/uk/validator/nevirnyy-nomer-bankivskogo-rakhunku`.
  - **Motivation:** `/validator/bledny-numer-rachunku-bankowego` is still "Discovered - currently
    not indexed" (since at least 2026-10-17) and has the fewest internal links of any not-indexed
    URL: 3 (`/validator`, the FA(3) errors post, and `/blog/pusta-faktura-pdf-xml`, itself not
    indexed). The Aplikacja Podatnika guides are indexed (PL 46 impr, pos 9.1; EN 37 impr, pos 5.4)
    and the bullet is where a reader types the account number. EN validator page: 76 impr, pos 10.9.
  - **Baseline to compare:** URL Inspection state of the PL page (Discovered - not indexed); EN 76
    impr / pos 10.9, UK 2 impr / pos 5.5.

## 2026-10-21

Digest: `gsc-data` 2026-10-20 (GSC 2026-09-20 to 2026-10-17: 105 clicks, 8,629 impressions, CTR
1.22%, avg position 6.6). The digest crawl predates the redesign merges of 2026-10-20 (#145, #146);
the live site could not be reached from the routine's environment to re-crawl. No title or
description changes: every page in the low-CTR list was updated or published within the last 28
days. No crawl Problems (all 149 sitemap URLs 200, no broken links, no canonical or hreflang
issues); sitemap still 0 errors, 6 warnings. The not-indexed pages are 5-14 days old and already
have 7-15 internal links each, so no new links today. No Results lines yet: the oldest logged change
is from 2026-10-07.

- **Page:** `/blog/najczestsze-bledy-walidacji-fa3`
  - **Change:** body only (title and description unchanged). New second paragraph defining what a
    validation error is and what happens to the invoice (KSeF rejects it, no KSeF number, the
    invoice is not issued; fix and resend), citing Podręcznik KSeF 2.0 cz. II pkt 1.6.1.
  - **Motivation:** definitional queries rank the post at positions 6-11 without a direct answer:
    „błędy walidacji co to znaczy" (13 impr, pos 10.4), „błąd podczas walidacji co to znaczy" (5,
    7.8), „błąd podczas walidacji" (3, 5.7), „co to jest błąd walidacji" (3, 6.7), „co oznacza błąd
    walidacji" (2, 10.5). Page: 629 impr, 8 clicks, CTR 1.27%, pos 7.1.
  - **Baseline to compare:** position of those queries and the page CTR above.

## 2026-10-19

Digest: `gsc-data` 2026-10-18 (GSC 2026-09-18 to 2026-10-15: 101 clicks, 8,611 impressions, CTR
1.17%, avg position 6.5). No title or description changes: every page in the low-CTR list was
updated or published within the last 28 days (`/blog/faktura-zagraniczna-ksef` 2026-10-12, the rest
as on 2026-10-18), and the FA(2) vs FA(3) posts are still in open content PR #137. No crawl Problems
(all 149 sitemap URLs 200, no broken links, no canonical mismatches, no hreflang issues). The
sitemap has had 6 warnings with 0 errors since at least 2026-10-13; the API gives no detail. No
Results lines yet: the oldest logged change is from 2026-10-07.

- **Pages:** `/guides/logowanie-ksef`, `/en/guides/ksef-login`, `/uk/guides/vkhid-do-ksef`
  - **Change:** body only. One sentence after „Po zalogowaniu zobaczysz faktury wystawione na Twój
    NIP" (and its EN and UK equivalents) linking `/guides/jak-odebrac-fakture-ksef`,
    `/en/guides/receiving-invoices-in-ksef` and `/uk/guides/yak-otrymaty-rakhunok-v-ksef`.
  - **Motivation:** all three receiving-invoices guides are "Discovered - currently not indexed",
    each with only 6 internal links (the listings and new posts that are themselves not indexed).
    The login guides are indexed (PL 246 impr, pos 9.0; EN 188 impr, pos 6.4).
  - **Baseline to compare:** URL Inspection state of the receiving-invoices guides (all three
    Discovered - not indexed).
- **Pages:** `/blog/ksef-dla-jdg`, `/en/blog/ksef-for-sole-traders`, `/uk/blog/ksef-dlya-fop`
  - **Change:** body only. In the Aplikacja Podatnika bullet, the words „otrzymane" /
    „uprawnieniami" (EN "received ones" / "permissions", UK „отримані" / „повноваженнями") now link
    the receiving-invoices guide and the accountant-access guide in each locale.
  - **Motivation:** `/guides/uprawnienia-ksef-ksiegowa` and `/en/guides/ksef-accountant-access` are
    "Discovered - currently not indexed" with 6 internal links each; the sole-trader post is the
    natural entry point for both topics.
  - **Baseline to compare:** URL Inspection state of the accountant-access guides (PL and EN
    Discovered - not indexed; UK not in the not-indexed list).

## 2026-10-18

Digest: `gsc-data` 2026-10-17 (GSC 2026-09-17 to 2026-10-14: 98 clicks, 8,559 impressions, CTR
1.14%, avg position 6.5). No title or description changes: every page in the low-CTR list was
updated or published within the last 28 days (corrective-invoice posts 2026-10-17, FA(3) errors post
2026-10-08, `/guides/logowanie-ksef` published 2026-10-07), and the FA(2) vs FA(3) posts are in open
content PR #137. No crawl Problems (all 149 sitemap URLs 200, no broken links, no canonical
mismatches, no hreflang issues). No Results lines yet: the oldest logged change is from 2026-10-07.

- **Pages:** `/blog/ksef-limit-10000-zl`, `/en/blog/ksef-10000-pln-limit`,
  `/uk/blog/ksef-porig-10000-zl`
  - **Change:** body only. One sentence at the end of the cash-register bullet in „Co nie wlicza się
    do limitu" / its EN and UK equivalents linking `/blog/faktura-z-kasy-fiskalnej-ksef-2027`,
    `/en/blog/cash-register-invoices-ksef-2027` and
    `/uk/blog/rakhunok-z-kasovogo-aparata-ksef-2027`.
  - **Motivation:** the PL and EN cash-register posts are "Discovered - currently not indexed" and
    the health crawl found only 2 internal links to each (blog listing and the private-person post).
    The 10,000 zł limit post is indexed (PL 136 impr, pos 8.8) and its bullet covers exactly the
    art. 145n topic.
  - **Baseline to compare:** URL Inspection state of the cash-register posts (PL and EN Discovered -
    not indexed; UK not in the not-indexed list).

## 2026-10-17

Digest: `gsc-data` 2026-10-16 (GSC 2026-09-16 to 2026-10-13: 91 clicks, 8,595 impressions, CTR
1.06%, avg position 6.5). No title or description changes: every page in the low-CTR list has
frontmatter `updated` within the last 28 days (2026-10-07/08), and the two corrective-invoice posts
are in open content PR #135. No crawl Problems (all 140 sitemap URLs 200, no broken links, no
canonical mismatches).

- **Pages:** `/blog/fa2-vs-fa3-ksef`, `/en/blog/fa2-vs-fa3-ksef`
  - **Change:** body only. One sentence at the end of „Nowe obowiązkowe pola JST i GV w Podmiot2" /
    "New mandatory JST and GV fields in Podmiot2" linking `/validator/brak-jst-gv-podmiot2` /
    `/en/validator/missing-jst-gv-podmiot2`.
  - **Motivation:** `/en/validator/missing-jst-gv-podmiot2` is "Discovered - currently not indexed"
    with only 3 internal links. The FA(2) vs FA(3) posts are indexed (EN 603 impr, pos 5.9; PL pos
    ~7) and have a section on exactly this error.
  - **Baseline to compare:** URL Inspection state (EN Discovered - not indexed).
- **Pages:** `/blog/pusta-faktura-pdf-xml`, `/en/blog/pdf-different-from-xml-ksef`,
  `/uk/blog/pdf-ne-zbigayetsya-z-xml-ksef`
  - **Change:** body only. One sentence in „Dla developerów" / "For developers" (where the post says
    the bank account number belongs in `Platnosc`) linking the bank-account validator page in each
    locale.
  - **Motivation:** `/validator/bledny-numer-rachunku-bankowego` is "Discovered - currently not
    indexed" with only 2 internal links (`/validator` and the FA(3) errors post). EN page gets the
    query "account length is incorrect" (pos 11).
  - **Baseline to compare:** URL Inspection state (PL Discovered - not indexed; EN and UK not in the
    not-indexed list).

## 2026-10-14

Digest: `gsc-data` 2026-10-13 (GSC 2026-09-13 to 2026-10-10: 72 clicks, 8,687 impressions, CTR
0.83%, avg position 6.4). No title or description changes: every page in the low-CTR list still has
frontmatter `updated` within the last 28 days (2026-10-07/08).

- **Pages:** `/blog/ksef-scisla-walidacja-xml`, `/en/blog/ksef-strict-xml-validation`
  - **Change:** body only (title and description unchanged). One sentence at the end of „Jak
    sprawdzić, czy Twoje pliki są dotknięte" / "How to find out whether your files are affected"
    pointing readers whose file is not well-formed XML to
    `/validator/xml-nie-jest-poprawnie-sformatowany` / `/en/validator/malformed-xml-invoice`.
  - **Motivation:** `/validator/xml-nie-jest-poprawnie-sformatowany` is still "URL is unknown to
    Google" and the health crawl found only 2 internal links to it (`/validator` and the FA(3)
    errors post added on 2026-10-13). The strict-XML post is the closest topic match.
  - **Baseline to compare:** URL Inspection state of the two validator pages (PL unknown to Google;
    EN not in the not-indexed list).

## 2026-10-13

Digest: `gsc-data` 2026-10-12 (GSC 2026-09-12 to 2026-10-09: 70 clicks, 8,869 impressions, CTR
0.79%, avg position 6.4). No title or description changes: every page in the low-CTR list
(`/en/blog/corrective-invoice-ksef`, `/en/blog/fa2-vs-fa3-ksef`,
`/blog/najczestsze-bledy-walidacji-fa3`, `/blog/faktura-korygujaca-ksef`,
`/en/blog/certificates-vs-tokens-ksef`, `/en/guides/first-fa3-invoice`, `/blog/fa2-vs-fa3-ksef`) has
frontmatter `updated` within the last 28 days.

- **Pages:** `/blog/najczestsze-bledy-walidacji-fa3`, `/en/blog/most-common-fa3-validation-errors`
  - **Change:** body only (title and description unchanged). Added a „Więcej o tym błędzie" / "More
    about this error" link at the end of 9 of the 12 sections to the matching `/validator/<slug>`
    reference page (namespace, element order, missing field, NIP, date, decimals, JST/GV, P_12,
    P_14/P_15), and a line in „Co dalej" / "Next step" linking the malformed-XML and bank-account
    pages.
  - **Motivation:** no blog post or guide linked to any validator issue page; the health crawl found
    only 1 internal link (from `/validator`) to `/validator/bledny-numer-rachunku-bankowego` and
    `/validator/xml-nie-jest-poprawnie-sformatowany`, both "URL is unknown to Google", and 2 to
    `/en/validator/missing-jst-gv-podmiot2` (also unknown). The source posts are indexed and among
    the top pages: PL 638 impr, 9 clicks, pos 6.9; EN 631 impr, 10 clicks, pos 4.5.
  - **Baseline to compare:** URL Inspection state of the three validator pages above; validator
    pages had 1-5 impressions each in this period.

## 2026-10-09

Digest: `gsc-data` 2026-10-08 (GSC 2026-09-08 to 2026-10-05: 73 clicks, 9,833 impressions, CTR
0.74%, avg position 6.3). The live site could not be reached from the routine's environment.

- **Pages:** `/waluty`, `/en/waluty`, `/uk/waluty`
  - **Change:** meta description (`content.waluty.metaDescription`) shortened to fit under 160
    characters; it now gives the answer instead of describing the calculator.
    - PL (213 -> 159): „Jaki kurs NBP zastosować na fakturze w obcej walucie? Kalkulator bierze kurs
      z ostatniego dnia roboczego przed datą sprzedaży — albo przed datą wystawienia, jeśli faktura
      jest wcześniejsza (art. 31a ustawy o VAT)." -> „Jaki kurs NBP na fakturze walutowej? Z
      ostatniego dnia roboczego przed datą sprzedaży, a gdy faktura jest wcześniejsza — przed datą
      jej wystawienia (art. 31a)."
    - EN (220 -> 159): "Which NBP rate applies to a foreign-currency invoice? The calculator takes
      the rate from the last business day before the sale date — or before the issue date, if the
      invoice comes first (Art. 31a of the Polish VAT Act)." -> "Which NBP rate goes on a
      foreign-currency invoice? The one from the last business day before the sale date, or before
      the issue date if the invoice is earlier."
    - UK (220 -> 157): "Який курс NBP застосувати до рахунку-фактури в іноземній валюті? Калькулятор
      бере курс з останнього робочого дня перед датою продажу — або перед датою виставлення, якщо
      рахунок виставлено раніше (ст. 31a Закону про ПДВ)." -> "Який курс NBP для рахунку в іноземній
      валюті? З останнього робочого дня перед датою продажу, а якщо рахунок виставлено раніше —
      перед датою його виставлення."
  - **Motivation:** health crawl Problem — description too long (213/220/220 > 160). No GSC
    baseline: the pages have no impressions in the period.
- **Content rule:** frontmatter `title` limit 49 -> 48 characters (`STYLE.md`, `content/README.md`,
  `scripts/check-content-style.ts`). The suffix „ — ksefuj.to" is 12 characters, not 11, so a
  49-character title renders as 61 and `withSiteSuffix` drops the brand.
  - **Motivation:** health crawl Problem — 5 pages with a 61-character `<title>` (crawl predates
    #110, which caps titles at 60 by dropping the suffix). Seven titles are at exactly 49 and now
    render without the brand; not shortened here because all were updated within 28 days.

## 2026-10-07

Search Console data was not available (no `gsc-data` branch yet, see issue #95), and the live site
could not be reached from the routine's environment. The health crawl ran against a local production
build of `seo/crawl-fixes` instead.

- **Pages:** `/blog`, `/en/blog`, `/uk/blog` (listing pages)
  - **Change:** `<title>` `Blog — ksefuj.to` -> `Blog o KSeF i e-fakturach — ksefuj.to` (PL),
    `Blog — ksefuj.to` -> `KSeF and e-invoicing blog — ksefuj.to` (EN), `Блог — ksefuj.to` ->
    `Блог про KSeF та е-рахунки — ksefuj.to` (UK). New `content.blog.metaTitle` message key; the
    on-page heading (`content.blog.title`) is unchanged.
  - **Motivation:** health crawl Problem — duplicate title `Blog — ksefuj.to` on `/blog` and
    `/en/blog`. No GSC baseline (no data yet).
