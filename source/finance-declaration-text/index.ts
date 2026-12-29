import { placeName } from "@sharadox/micael-pires-web-library/finance-text";
import { DECLARATION_LINE_WORDS, DECLARATION_SUBJECT_WORDS } from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceDeclarationLine } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

/**
 * The sentence saying what a declaration line is and anything particular about it, in the page's language, written
 * from its data alone (its kind, subject and place): the export sends no sentence. Expects a line
 * `checkFinanceSummary` accepted.
 *
 * @example
 * declarationLineText({ ...line, kind: "foreign-account", place: "etoro" }, "pt");
 * // "A sua conta na eToro, uma conta no estrangeiro: declare-a com o identificador…"
 */
export function declarationLineText(line: FinanceDeclarationLine, locale: HealthLocale): string {
  const words = line.subject
    ? DECLARATION_SUBJECT_WORDS[line.subject]
    : DECLARATION_LINE_WORDS[line.kind as keyof typeof DECLARATION_LINE_WORDS];
  return fillWords(words[locale], line.place ? { place: placeName(line.place) } : {});
}
