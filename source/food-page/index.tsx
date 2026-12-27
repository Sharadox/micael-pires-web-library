import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { Section } from "@sharadox/interface-web-library/section";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { foodNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { FOOD_CATEGORY_WORDS, HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { NutrientTable } from "@sharadox/micael-pires-web-library/nutrient-table";
import { PlanPicture } from "@sharadox/micael-pires-web-library/plan-drawing";
import { RecipeCard } from "@sharadox/micael-pires-web-library/recipe-card";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { FoodPageProperties } from "@sharadox/micael-pires-web-library/food-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;

/**
 * One food's own page: its drawing, aisle and whether the owner already buys it, how it is weighed and kept, why it
 * is in the plan, its nutrition per 100 g and per usual portion (naming the food table it comes from), and the
 * recipes it goes into.
 *
 * @example
 * <FoodPage locale="en" plan={HEALTH_PLAN} drawings={HEALTH_DRAWINGS} identifier="oats" />
 */
export function FoodPage({ locale, plan, drawings, identifier }: FoodPageProperties) {
  const food = plan.foods.find((item) => item.identifier === identifier);
  if (!food) throw new Error(`Unknown food "${identifier}".`);
  const title = food.title[locale];
  const recipes = plan.recipes.filter((recipe) =>
    recipe.ingredients.some((ingredient) => ingredient.food === identifier),
  );
  const portion = fillWords(words.perPortion[locale], { words: food.portion.words[locale], grams: food.portion.grams });
  return (
    <AreaShell
      locale={locale}
      area="nutrition"
      sections={[
        { id: "food", title: words.aboutFoodTitle[locale] },
        { id: "why", title: words.whyTitle[locale] },
        { id: "nutrition", title: words.nutritionTitle[locale] },
        { id: "used-in", title: words.usedIn[locale] },
      ]}
      heading={{
        title,
        description: food.description[locale],
        before: (
          <Button look="plain" icon="arrow-start" arrow={false} href={`/${locale}/nutrition#foods`}>
            {words.backToNutrition[locale]}
          </Button>
        ),
      }}
    >
      <Section id="food" title={words.aboutFoodTitle[locale]} description={words.aboutFoodDescription[locale]}>
        <Card title={undefined}>
          <PlanPicture locale={locale} picture={food.picture} find={drawings.food} title={title} />
          <div className={styles.badges}>
            <StatusBadge tone="neutral">{FOOD_CATEGORY_WORDS[food.category][locale]}</StatusBadge>
            <StatusBadge tone={food.usual ? "success" : "info"}>
              {(food.usual ? words.usual : words.added)[locale]}
            </StatusBadge>
          </div>
          <div className={styles.text}>
            <p>{words.weighed[food.state][locale]}</p>
            {food.storage && (
              <p>
                <strong>{words.storage[locale]}:</strong> {food.storage[locale]}
              </p>
            )}
          </div>
        </Card>
      </Section>
      <Section id="why" title={words.whyTitle[locale]} description={words.foodWhyDescription[locale]}>
        <Card title={undefined}>
          <div className={styles.text}>
            <p>{food.why[locale]}</p>
          </div>
        </Card>
      </Section>
      <Section id="nutrition" title={words.nutritionTitle[locale]} description={words.foodNutritionDescription[locale]}>
        <div className={styles.pair}>
          <Card title={words.per100Grams[locale]} description={words.per100GramsDescription[locale]}>
            <NutrientTable locale={locale} nutrients={food.per100Grams} label={words.per100Grams[locale]} />
          </Card>
          <Card title={portion} description={words.perPortionDescription[locale]}>
            <NutrientTable locale={locale} nutrients={foodNutrients(food, food.portion.grams)} label={portion} />
          </Card>
        </div>
        <p className={styles.soft}>{fillWords(words.dataSource[locale], { source: food.source })}</p>
      </Section>
      <Section id="used-in" title={words.usedIn[locale]} description={words.usedInDescription[locale]}>
        {recipes.length === 0 ? (
          <Card title={undefined}>
            <p>{words.notUsed[locale]}</p>
          </Card>
        ) : (
          <div className={styles.grid}>
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.identifier}
                locale={locale}
                recipe={recipe}
                foods={plan.foods}
                drawing={drawings.recipe}
              />
            ))}
          </div>
        )}
      </Section>
    </AreaShell>
  );
}
