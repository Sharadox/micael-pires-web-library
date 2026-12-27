import { ProgressBar } from "@sharadox/interface-web-library/progress-bar";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { formatNutrient, NUTRIENT_TITLES } from "@sharadox/nutrition-web-library/nutrient-unit";
import type { NutrientCoverage } from "@sharadox/nutrition-web-library/nutrient-coverage/type";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { CoverageListProperties } from "@sharadox/micael-pires-web-library/coverage-list/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;
const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * How much of each daily target a day (or the average day) reached: the amount against the target, a bar, and the
 * honest notes: vitamin B12 covered by the prescription (never counted from food), choline undercounted by the food
 * tables, sodium above the reference calmly explained, and the nutrients hard from food alone shown as information
 * ("ask your doctor about a blood test"), never as a push to buy anything.
 *
 * @example
 * <CoverageList locale="en" coverage={dayCoverage(day, context, targets)} label="Today's Nutrients" />
 */
export function CoverageList({ locale, coverage, nutrients, label }: CoverageListProperties) {
  const shown = nutrients ? nutrients.flatMap((name) => coverage.filter((item) => item.nutrient === name)) : coverage;
  const format = (item: NutrientCoverage, amount: number) => formatNutrient(item.nutrient, amount, REGION[locale]);
  return (
    <ul className={styles.list} aria-label={label}>
      {shown.map((item) => {
        const title = NUTRIENT_TITLES[item.nutrient][locale];
        const target = item.minimum ?? item.maximum!;
        const prescribed = item.nutrient === "vitaminB12Micrograms";
        return (
          <li key={item.nutrient} className={styles.item}>
            <div className={styles.head}>
              <span className={styles.name}>{title}</span>
              {prescribed ? (
                <StatusBadge tone="success">{words.prescription[locale]}</StatusBadge>
              ) : (
                <span className={styles.value}>
                  {fillWords(words.ofTarget[locale], {
                    amount: format(item, item.amount),
                    target: format(item, target),
                  })}
                </span>
              )}
            </div>
            {prescribed ? (
              <p className={styles.note}>{words.prescriptionNote[locale]}</p>
            ) : (
              <>
                <ProgressBar
                  label={title}
                  hideLabel
                  value={Math.round(Math.min(item.share, 1) * 100)}
                  max={100}
                  tone={item.state === "within" ? "success" : item.state === "above" ? "warning" : "accent"}
                  valueText={`${words[item.state][locale]} · ${Math.round(item.share * 100)}%`}
                />
                {item.nutrient === "cholineMilligrams" && <p className={styles.note}>{words.cholineNote[locale]}</p>}
                {item.nutrient === "sodiumMilligrams" && item.state === "above" && (
                  <p className={styles.note}>{words.sodiumNote[locale]}</p>
                )}
                {item.hardFromFood && <p className={styles.note}>{words.hardFromFoodNote[locale]}</p>}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
