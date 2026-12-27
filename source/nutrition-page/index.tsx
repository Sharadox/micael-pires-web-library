import Link from "next/link";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import type { FoodCategory } from "@sharadox/nutrition-web-library/food/type";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { FoodCard } from "@sharadox/micael-pires-web-library/food-card";
import { GuidanceList } from "@sharadox/micael-pires-web-library/guidance-list";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import {
  FOOD_CATEGORY_DESCRIPTIONS,
  FOOD_CATEGORY_WORDS,
  HEALTH_WORDS,
} from "@sharadox/micael-pires-web-library/health-words";
import { NutritionTargets } from "@sharadox/micael-pires-web-library/nutrition-targets";
import { RecipeCard } from "@sharadox/micael-pires-web-library/recipe-card";
import { ShoppingCard } from "@sharadox/micael-pires-web-library/shopping-card";
import { SourceList } from "@sharadox/micael-pires-web-library/source-list";
import type { NutritionPageProperties } from "@sharadox/micael-pires-web-library/nutrition-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;
const CATEGORIES: readonly FoodCategory[] = [
  "legume",
  "soy",
  "grain",
  "vegetable",
  "fruit",
  "seed",
  "nut",
  "cacao",
  "drink",
  "condiment",
];

function RecipeLinks({
  locale,
  plan,
  identifiers,
}: {
  locale: HealthLocale;
  plan: HealthPlan;
  identifiers: readonly string[];
}) {
  return (
    <ul>
      {identifiers.map((identifier) => (
        <li key={identifier}>
          <Link href={`/${locale}/nutrition/recipe/${identifier}`}>
            {plan.recipes.find((recipe) => recipe.identifier === identifier)!.title[locale]}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * The Nutrition area: the owner's daily targets (worked out on the device from their encrypted profile), the meal
 * plan with its Easy and Special choices and habits, every recipe and food with its picture, a seven-day shopping
 * list, the guidance and the sources. The plan itself is the same for everyone and renders on the server.
 *
 * @example
 * <NutritionPage locale="en" plan={HEALTH_PLAN} drawings={HEALTH_DRAWINGS} />
 */
export function NutritionPage({ locale, plan, drawings }: NutritionPageProperties) {
  const styleGroups = (["easy", "special"] as const).map((style) => ({
    style,
    recipes: plan.recipes.filter((recipe) => recipe.style === style),
  }));
  return (
    <AreaShell locale={locale} area="nutrition">
      <Section
        id="targets"
        title={words.targetsTitle[locale]}
        description={words.targetsDescription[locale]}
        action={<EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />}
      >
        <NutritionTargets locale={locale} sources={plan.nutritionSources} />
      </Section>
      <Section id="meal-plan" title={words.planTitle[locale]} description={words.planDescription[locale]}>
        <div className={styles.grid}>
          {plan.mealPlan.slots.map((slot) => (
            <Card
              key={slot.identifier}
              title={`${slot.at} · ${slot.title[locale]}`}
              description={slot.description[locale]}
            >
              <div className={styles.choices}>
                <p>{HEALTH_WORDS.today.easy[locale]}</p>
                <RecipeLinks locale={locale} plan={plan} identifiers={slot.easy} />
                {slot.special.length > 0 && (
                  <>
                    <p>{HEALTH_WORDS.today.special[locale]}</p>
                    <RecipeLinks locale={locale} plan={plan} identifiers={slot.special} />
                  </>
                )}
              </div>
            </Card>
          ))}
          <Card title={words.habitsPlanTitle[locale]} description={words.habitsPlanDescription[locale]}>
            <div className={styles.choices}>
              <ul>
                {plan.mealPlan.habits.map((habit) => (
                  <li key={habit.identifier}>
                    {habit.at ? `${habit.at} · ${habit.title[locale]}` : habit.title[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </Section>
      <Section id="recipes" title={words.recipesTitle[locale]} description={words.recipesDescription[locale]}>
        {styleGroups.map(({ style, recipes }) => (
          <Section
            key={style}
            id={`recipes-${style}`}
            level={3}
            title={words[style === "easy" ? "easyRecipes" : "specialRecipes"][locale]}
            description={words[style === "easy" ? "easyRecipesDescription" : "specialRecipesDescription"][locale]}
          >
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
          </Section>
        ))}
      </Section>
      <Section id="foods" title={words.foodsTitle[locale]} description={words.foodsDescription[locale]}>
        {CATEGORIES.map((category) => {
          const foods = plan.foods.filter((food) => food.category === category);
          if (foods.length === 0) return null;
          return (
            <Section
              key={category}
              id={`foods-${category}`}
              level={3}
              title={FOOD_CATEGORY_WORDS[category][locale]}
              description={FOOD_CATEGORY_DESCRIPTIONS[category][locale]}
            >
              <div className={styles.grid}>
                {foods.map((food) => (
                  <FoodCard key={food.identifier} locale={locale} food={food} drawing={drawings.food} />
                ))}
              </div>
            </Section>
          );
        })}
      </Section>
      <Section id="shopping" title={words.shoppingTitle[locale]} description={words.shoppingDescription[locale]}>
        <ShoppingCard locale={locale} mealPlan={plan.mealPlan} recipes={plan.recipes} foods={plan.foods} />
      </Section>
      <Section id="guidance" title={words.guidanceTitle[locale]} description={words.guidanceDescription[locale]}>
        <GuidanceList locale={locale} guidance={plan.nutritionGuidance} sources={plan.nutritionSources} />
      </Section>
      <Section id="sources" title={words.sourcesTitle[locale]} description={words.sourcesDescription[locale]}>
        <Card title={undefined}>
          <SourceList locale={locale} sources={plan.nutritionSources} label={words.sourcesTitle[locale]} />
        </Card>
      </Section>
    </AreaShell>
  );
}
