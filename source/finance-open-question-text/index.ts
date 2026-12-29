import { placeName } from "@sharadox/micael-pires-web-library/finance-text";
import {
  OPEN_QUESTION_DETAIL_WORDS,
  OPEN_QUESTION_TITLE_WORDS,
} from "@sharadox/micael-pires-web-library/finance-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FinanceOpenQuestion } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

/**
 * An open question's title and detail in the page's language, written from its data alone (its kind, channel, asset
 * and place): the export sends no sentence. Expects a question `checkFinanceSummary` accepted.
 *
 * @example
 * openQuestionText({ identifier: "a", kind: "price-unknown", asset: "OLD" }, "pt").title; // "Sem Fonte de Preço Para OLD"
 */
export function openQuestionText(
  question: FinanceOpenQuestion,
  locale: HealthLocale,
): { title: string; detail: string } {
  const values = {
    ...(question.asset ? { asset: question.asset } : {}),
    ...(question.place ? { place: placeName(question.place) } : {}),
  };
  const detail = question.channel ? (`${question.kind}-${question.channel}` as const) : question.kind;
  return {
    title: fillWords(OPEN_QUESTION_TITLE_WORDS[question.kind][locale], values),
    detail: fillWords(OPEN_QUESTION_DETAIL_WORDS[detail as keyof typeof OPEN_QUESTION_DETAIL_WORDS][locale], values),
  };
}
