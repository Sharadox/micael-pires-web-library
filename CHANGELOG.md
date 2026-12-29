# Changelog

What changed in each version of `@sharadox/micael-pires-web-library`, newest first.

## 0.6.1

icon-web-library moved from the 0.10.0-development.99 build to the release ^0.10.0, the range the other Sharadox libraries use.

## 0.6.0

Frame takes storage (the site's session cookies, listed in the cookie panel through PageFrame); finance-import always hands the agent's keys from END_TO_END_ENCRYPTION_PRIVATE_KEY to readAgentKeys (a test proves no key file is ever read; end-to-end-encryption-web-library stays 0.6.0, the one copy account-web-library uses); the declaration's JSDoc says Communications go in it alone; account-web-library pinned to 0.47.0-development.472 and sharadox-web-library to 0.67.2-development.368.

## 0.5.0

application-declaration: MICAEL_PIRES_APPLICATION, the Micael Pires Application as a closed sub-Application of the Sharadox Account (finance, health, account-key and the folder Actions; read ban exceptions; return addresses for production, development and every feature branch). account-web-library pinned to 0.45.0-development.464 and sharadox-web-library to 0.67.1-development.364 (one copy of account-web-library).

## 0.4.0

Taxes and Open Questions speak the page's language: the export sends data only (a line's place and subject, source documents as kind, place and year, open questions as kind, place, channel and asset) and the library writes every sentence and name in English and European Portuguese; checkFinanceSummary refuses unknown source kinds and leftover sentences. Every year a foreign account was open has its Annex J, table 11 line (the sample too). FinanceSummary stays version 2.

## 0.3.0

Taxes is a declaration helper: each tax year (FinanceSummary version 2) has a status (Ready to Declare, Waiting on Questions, Nothing to Declare) and its IRS Modelo 3 lines (annex, quadro, code, Table X countries, figures with copy buttons in the Portal's format, source documents, blockers linking to Open Questions, accountant to confirm), its filing window, and a calm note that past years can still be declared late; replaces declared and undeclared.

## 0.2.1

Bar chart labels never run together: each slot is as wide as its longest label (weekly charts unchanged), and the new orientation="horizontal" (label, bar, value on one row) draws Finance's By Kind and By Place.

## 0.2.0

Finance area: one page with Overview (invested, value now, all-time and realized result, by kind and by place), Holdings, History (filters, paging), Taxes (Portugal, category G, Annex G and G1, Not Declared Yet) and Open Questions; end-to-end encrypted figures from the Finance folder (folderFinanceSource) or made-up Sample Data; browser prices from CoinGecko padded with fifty large coins; checkFinanceSummary and findSensitiveString refuse anything that looks like an address; the micael-pires-finance-import command writes the Finance folder's item as an artificial-intelligence Access. The application has six areas.

## 0.1.1

The exercise page's moving figure holds still when the visitor asks for less motion (it always moved before).

## 0.1.0

The content and interface of application.micaelpires.com: a zero-equipment push/pull/legs training plan (74
exercises with animated drawings, a 15-week program with deloads, running ramp and guidance), a vegan nutrition plan
(41 foods, 22 Easy and Special recipes, the meal plan and habits, all drawn), checklists and statistics, and the
owner's records end-to-end encrypted on the device (recovery phrase, encrypted export and import). Also the frame and
logo shared with micaelpires.com. Started from the Sharadox library template.
