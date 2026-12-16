# Research Brief: Nowe odpowiedzi MF i nowe wydania dokumentów (kwiecień–wrzesień 2026)

**Requested by:** weekly knowledge refresh **Date:** 2026-10-07 **Freshness:** 2026-10-07 **For
content:** FAQ / posts that quote MF guidance. INTERNAL reference.

**Answer in two sentences:** MF added a new FAQ „Najczęstsze pytania" (published 2026-04-15,
modified 2026-04-29, 25 Q&A), updated FAQ KSeF 2.0 (modified 2026-09-11), and re-issued Podręcznik
KSeF 2.0 cz. I–IV and the Aplikacja Podatnika manual (editions of 2026-08-06). The FA(3) information
sheet (Aug 2026 file) has no new changelog entry.

## Key Facts (ready to use)

1. **FAQ „Najczęstsze pytania" (https://ksef.podatki.gov.pl/ksef-news/najczestsze-pytania/):**
   - Q1/Q2: deduction from an invoice issued outside KSeF despite the obligation is kept if art. 86
     is met and no art. 88 exclusion; no automatic negative consequence for the buyer; „za 2026 rok
     nie będą nakładane sankcje" (Q2).
   - Q4: missing KSeF invoice = „uchybienie formalne".
   - Q7: KSeF number is not in the XML; it is returned in the UPO.
   - Q8/Q9: JPK_VAT markers DI (offline24 / unavailability invoices without KSeF number yet; the
     correction to the KSeF number is tied to invoices made available to the buyer outside KSeF) and
     BFK. Superseded in part (2026-12-14 check): Q9 (modified 2026-04-29) still lists BFK for import
     of goods under art. 33a, while Q8 lists the same case under DI; MF marker guide v1.1
     (2026-07-30) removed the BFK case for import of goods. Use v1.1 and `jpk-vat-znaczniki-ksef.md`
     (fact 14, C1), not Q9.
   - Q11: Aplikacja Podatnika issues only online invoices (no offline).
   - Q12–Q14: 10 000 zł limit counts only invoices that must be issued in KSeF (not consumer
     invoices, not cash-register sales to consumers); once exceeded, KSeF obligation applies from
     that invoice on, even if later months are below.
   - Q21: invoices stored 10 years from the end of the issue year. Confidence: HIGH Tier 3
2. **FAQ KSeF 2.0 (https://ksef.podatki.gov.pl/pytania-i-odpowiedzi-ksef-20), modified 2026-11-10
   (was 2026-09-11 at the 2026-10-07 check; re-checked live 2026-12-14). New since then: section
   „Płatność z numerem KSeF/Identyfikatorem zbiorczym od 1 stycznia 2027 r.” (25 Q&A, also the page
   „Identyfikator zbiorczy”, see `numer-ksef-w-przelewie.md` update 2026-12-14) and invoicing pyt.
   46–50 (optional fields, no „do zera” correction for missing optional data, no duty to send
   XML/visualisation in parallel to a NIP buyer). Facts below were read on the 2026-09-11 version:**
   Q10: „każdy podatnik (czynny i zwolniony), który ma obowiązek wystawienia faktury, będzie
   wystawiał ją w KSeF"; Q43/Q44 (numbering varies by section of the page): art. 108g and art. 108a
   ust. 3 pkt 3 (KSeF number in the payment title) apply to payments from 2027-01-01. NOTE: the page
   has several sections each numbering from 1; older briefs' Q numbers may be off. Confidence: HIGH
3. **Manuals (https://ksef.podatki.gov.pl/pliki-do-pobrania-ksef-20/):** Podręcznik KSeF 2.0 cz. I
   (06.08.2026), cz. II (06.08.2026), cz. III, cz. IV (all 06.08.2026), Podręcznik Aplikacji
   Podatnika (06.08.2026), mobile app manual (31.08.2026). Changes in cz. II 06.08.2026 vs the
   19.02.2026 edition (word-level diff of both PDFs, 2026-12-14): §1.2 legal basis corrected (art.
   106gb ust. 4 → art. 106ga ust. 2); Dz.U. citations updated in §1.2.1, §2, §4.1.5; §6.3 drops the
   „zgłoszenie faktury scamowej" option (only hiding remains). Nothing else changed in the text.
   `podrecznik-ksef-20-czesc-ii.md` now reflects the 06.08.2026 edition. Download page re-checked
   2026-12-14: cz. I, II, IV and AP manual still 06.08.2026; cz. III is now 06.11.2026 and the
   mobile app manual 29.10.2026. Tier 2 Confidence: HIGH
4. **FA(3) information sheet**
   (https://ksef.podatki.gov.pl/media/nuclnu0w/broszura-informacyjna-dotyczaca-struktury-logicznej-fa-3.pdf):
   file in August 2026 has 173 pages (repo conversion: English March 2026 edition, 174 pages); no
   new changelog entry. Diff done: no content changes between March and August 2026 (the 173 vs 174
   difference is PL vs EN pagination); see `broszura-fa3-wydania.md`. No action on
   `packages/validator/docs/fa3-information-sheet.md`. Confidence: MEDIUM
5. **Technical notices** (https://ksef.podatki.gov.pl/komunikaty-techniczne/): profil zaufany
   outages 2026-05-05/11, 27.08 maintenance; node certificate change 2026-07-03; TEST/Demo
   maintenance 2026-06-17/22; business-event model consultation 2026-04-23; Aplikacja Podatnika
   production difficulties 2026-09-25. Tier 3
6. **Legal-basis page** (modified 2026-05-29) lists the acts: Dz.U. 2025 poz. 1203, 1740, 1742, 1815
   and states the exemptions until end of 2026: 10 000 zł invoices, cash-register invoices (also
   receipts with NIP up to 450 zł), KSeF number in payments (art. 108g); VAT RR optional from
   2026-04-01.
   https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/

## Unsettled Questions

- cz. II diff 2026-08-06 vs 2026-02 done on 2026-12-14 (see fact 3).

## Suggested Sources Section

- URLs above.

## Warning: Common Misconceptions

- FAQ question numbers differ between the two FAQ pages and between sections; always cite page and
  quote the question text.
