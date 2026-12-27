import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { servingNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { formatNutrient } from "@sharadox/nutrition-web-library/nutrient-unit";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { PlanPicture } from "@sharadox/micael-pires-web-library/plan-drawing";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { RecipeCardProperties } from "@sharadox/micael-pires-web-library/recipe-card/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;
const REGION = { en: "en-US", pt: "pt-PT" } as const;

/**
 * One recipe of the plan: its drawing, title, description, Easy or Special, minutes, and one serving's energy,
 * protein and fiber, with a link to its page.
 *
 * @example
 * <RecipeCard locale="en" recipe={porridge} foods={plan.foods} drawing={HEALTH_DRAWINGS.recipe} />
 */
export function RecipeCard({ locale, recipe, foods, drawing }: RecipeCardProperties) {
  const title = recipe.title[locale];
  const serving = servingNutrients(recipe, foods);
  const region = REGION[locale];
  return (
    <Card title={title} description={recipe.description[locale]}>
      <div className={styles.body}>
        <PlanPicture locale={locale} picture={recipe.picture} find={drawing} title={title} className={styles.picture} />
        <div className={styles.badges}>
          <StatusBadge tone={recipe.style === "special" ? "accent" : "neutral"}>
            {HEALTH_WORDS.today[recipe.style][locale]}
          </StatusBadge>
          <StatusBadge tone="neutral" icon="clock">
            {fillWords(words.minutesActive[locale], { minutes: recipe.minutes.active })}
          </StatusBadge>
        </div>
        <p className={styles.facts}>
          {words.perServing[locale]}: {formatNutrient("energyKilocalories", serving.energyKilocalories ?? 0, region)} ·{" "}
          {formatNutrient("proteinGrams", serving.proteinGrams ?? 0, region)} ·{" "}
          {formatNutrient("fiberGrams", serving.fiberGrams ?? 0, region)}
        </p>
        <Button
          look="secondary"
          href={`/${locale}/nutrition/recipe/${recipe.identifier}`}
          aria-label={`${HEALTH_WORDS.training.open[locale]}: ${title}`}
        >
          {HEALTH_WORDS.training.open[locale]}
        </Button>
      </div>
    </Card>
  );
}
