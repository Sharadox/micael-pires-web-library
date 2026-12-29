import { placeName } from "@sharadox/micael-pires-web-library/finance-text";
import { SOURCE_DOCUMENT_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceSourceDocument } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

/**
 * A source document's name in the page's language, from its kind, platform and year.
 *
 * @example
 * sourceDocumentText({ kind: "account-statement", place: "etoro", year: 2024 }, "pt"); // "Extrato de conta da eToro de 2024"
 */
export function sourceDocumentText(document: FinanceSourceDocument, locale: HealthLocale): string {
  return fillWords(SOURCE_DOCUMENT_WORDS[document.kind][locale], {
    year: document.year,
    ...(document.place ? { place: placeName(document.place) } : {}),
  });
}
