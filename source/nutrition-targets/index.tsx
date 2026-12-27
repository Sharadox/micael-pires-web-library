"use client";
import { Card } from "@sharadox/interface-web-library/card";
import { SkeletonValue } from "@sharadox/interface-web-library/skeleton-value";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import type { NutrientTarget } from "@sharadox/nutrition-web-library/nutrition-target/type";
import { nutritionTargets } from "@sharadox/nutrition-web-library/nutrition-target";
import { formatNutrient, NUTRIENT_TITLES } from "@sharadox/nutrition-web-library/nutrient-unit";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { RecordsGate } from "@sharadox/micael-pires-web-library/records-gate";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { NutritionTargetsProperties } from "@sharadox/micael-pires-web-library/nutrition-targets/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;
const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * A target's range in words: at least, at most, or between.
 *
 * @example
 * rangeText({ nutrient: "fiberGrams", minimum: 38, source: "x" }, "en"); // "At least 38.0 g"
 */
export function rangeText(target: NutrientTarget, locale: HealthLocale): string {
  const value = (amount: number) => formatNutrient(target.nutrient, amount, REGION[locale]);
  if (target.minimum !== undefined && target.maximum !== undefined)
    return fillWords(words.between[locale], { minimum: value(target.minimum), maximum: value(target.maximum) });
  if (target.minimum !== undefined) return fillWords(words.atLeast[locale], { value: value(target.minimum) });
  return fillWords(words.atMost[locale], { value: value(target.maximum ?? 0) });
}

/**
 * The owner's daily targets, worked out on the device from their encrypted profile: energy at rest and each day,
 * then every nutrient's range and its source. Those hard to reach from vegan food alone say so plainly, as
 * information; vitamin B12 says the prescription covers it.
 *
 * @example
 * <NutritionTargets locale="en" sources={plan.nutritionSources} />
 */
export function NutritionTargets({ locale, sources }: NutritionTargetsProperties) {
  const { profile, today } = useHealthData();
  const region = REGION[locale];
  const fallback = (
    <div className={styles.energy}>
      <Card title={words.resting[locale]} description={words.energy[locale]}>
        <SkeletonValue width="6em" />
      </Card>
      <Card title={words.daily[locale]} description={words.energy[locale]}>
        <SkeletonValue width="6em" />
      </Card>
    </div>
  );
  let content;
  if (!profile || !today) {
    content = (
      <Card
        title={HEALTH_WORDS.today.profileTitle[locale]}
        description={HEALTH_WORDS.today.profileDescription[locale]}
      />
    );
  } else {
    let targets;
    try {
      targets = nutritionTargets(profile.nutrition, today);
    } catch {
      targets = undefined;
    }
    content = !targets ? (
      <Card title={words.targetsTitle[locale]} description={HEALTH_WORDS.data.tooYoung[locale]} />
    ) : (
      <div className={styles.stack}>
        <div className={styles.energy}>
          <Card title={words.resting[locale]} description={words.energy[locale]}>
            <p className={styles.value}>{formatNutrient("energyKilocalories", targets.restingKilocalories, region)}</p>
          </Card>
          <Card title={words.daily[locale]} description={words.energy[locale]}>
            <p className={styles.value}>{formatNutrient("energyKilocalories", targets.dailyKilocalories, region)}</p>
          </Card>
        </div>
        <Card title={words.targetsTitle[locale]} description={words.targetsDescription[locale]}>
          <ul className={styles.list} aria-label={words.targetsTitle[locale]}>
            {targets.targets.map((target) => {
              const source = sources.find((item) => item.identifier === target.source);
              const prescribed = target.nutrient === "vitaminB12Micrograms";
              return (
                <li key={target.nutrient}>
                  <div className={styles.row}>
                    <span>{NUTRIENT_TITLES[target.nutrient][locale]}</span>
                    <strong>{rangeText(target, locale)}</strong>
                  </div>
                  {prescribed ? (
                    <>
                      <StatusBadge tone="success">{words.prescription[locale]}</StatusBadge>
                      <p className={styles.note}>{words.prescriptionNote[locale]}</p>
                    </>
                  ) : (
                    target.hardFromFood && (
                      <>
                        <StatusBadge tone="info">{words.hardFromFood[locale]}</StatusBadge>
                        <p className={styles.note}>{words.hardFromFoodNote[locale]}</p>
                      </>
                    )
                  )}
                  {source && (
                    <p className={styles.note}>
                      {words.source[locale]}: <a href={`#source-${source.identifier}`}>{source.title}</a>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    );
  }
  return (
    <RecordsGate locale={locale} fallback={fallback}>
      {content}
    </RecordsGate>
  );
}
