import type { Measure } from "@sharadox/training-web-library/exercise/type";
import type { Dose } from "@sharadox/training-web-library/program/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";

/**
 * An amount in its measure: "8–12 reps", "30 s", "400 m".
 *
 * @example
 * amountText([8, 12], "repetitions", "en"); // "8–12 reps"
 */
export function amountText(amount: Dose["amount"], measure: Measure, locale: HealthLocale): string {
  const value = typeof amount === "number" ? String(amount) : `${amount[0]}–${amount[1]}`;
  return `${value} ${HEALTH_WORDS.measure[measure][locale]}`;
}

/**
 * A dose in words: sets × amount, each side, the rest between sets, the repetitions in reserve and the share of a
 * walk–run spent running, joined by " · ".
 *
 * @example
 * doseText({ sets: 3, amount: [8, 12], rest: 90, reserve: 2 }, "repetitions", false, "en");
 * // "3 × 8–12 reps · 90 s rest · 2 in reserve"
 */
export function doseText(dose: Dose, measure: Measure, perSide: boolean, locale: HealthLocale): string {
  const words = HEALTH_WORDS.training;
  const parts = [fillWords(words.sets[locale], { sets: dose.sets, amount: amountText(dose.amount, measure, locale) })];
  if (perSide) parts.push(words.perSide[locale]);
  if (dose.rest > 0) parts.push(fillWords(words.rest[locale], { seconds: dose.rest }));
  if (dose.reserve !== undefined) parts.push(fillWords(words.reserve[locale], { reserve: dose.reserve }));
  if (dose.runShare !== undefined)
    parts.push(fillWords(words.runShare[locale], { share: Math.round(dose.runShare * 100) }));
  return parts.join(" · ");
}
