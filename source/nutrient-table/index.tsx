import { formatNutrient, NUTRIENT_NAMES, NUTRIENT_TITLES } from "@sharadox/nutrition-web-library/nutrient-unit";
import type { NutrientTableProperties } from "@sharadox/micael-pires-web-library/nutrient-table/type";
import styles from "./index.module.scss";

const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * Nutrients as a list of names and amounts, in the plan's display order, each in its unit; those not given are left
 * out (vitamin B12 included: food isn't counted for it).
 *
 * @example
 * <NutrientTable locale="en" nutrients={servingNutrients(recipe, foods)} label="Per Serving" />
 */
export function NutrientTable({ locale, nutrients, label }: NutrientTableProperties) {
  return (
    <dl className={styles.table} aria-label={label}>
      {NUTRIENT_NAMES.filter((name) => nutrients[name] !== undefined).map((name) => (
        <div key={name} style={{ display: "contents" }}>
          <dt>{NUTRIENT_TITLES[name][locale]}</dt>
          <dd>{formatNutrient(name, nutrients[name]!, REGION[locale])}</dd>
        </div>
      ))}
    </dl>
  );
}
