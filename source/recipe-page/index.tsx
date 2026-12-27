import Link from "next/link";
import { Button } from "@sharadox/interface-web-library/button";
import { Card } from "@sharadox/interface-web-library/card";
import { EncryptionBadge } from "@sharadox/interface-web-library/encryption-badge";
import { ENCRYPTION_BADGE_WORDS } from "@sharadox/interface-web-library/encryption-badge-words";
import { Section } from "@sharadox/interface-web-library/section";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { servingNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { AreaShell } from "@sharadox/micael-pires-web-library/area-shell";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { NutrientTable } from "@sharadox/micael-pires-web-library/nutrient-table";
import { PlanPicture } from "@sharadox/micael-pires-web-library/plan-drawing";
import { RecipePhoto } from "@sharadox/micael-pires-web-library/recipe-photo";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { RecipePageProperties } from "@sharadox/micael-pires-web-library/recipe-page/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;

/**
 * One recipe's own page: its drawing, Easy or Special, minutes, servings and how long it keeps; the ingredients (each
 * linking to its food), the steps, why it is in the plan, the tips, one serving's nutrition, and the owner's own photo
 * of it, kept end-to-end encrypted.
 *
 * @example
 * <RecipePage locale="en" plan={HEALTH_PLAN} drawings={HEALTH_DRAWINGS} identifier="porridge" />
 */
export function RecipePage({ locale, plan, drawings, identifier }: RecipePageProperties) {
  const recipe = plan.recipes.find((item) => item.identifier === identifier);
  if (!recipe) throw new Error(`Unknown recipe "${identifier}".`);
  const title = recipe.title[locale];
  const sections = [
    { id: "recipe", title: words.recipesTitle[locale] },
    { id: "ingredients", title: words.ingredientsTitle[locale] },
    { id: "steps", title: words.stepsTitle[locale] },
    { id: "why", title: words.whyTitle[locale] },
    ...(recipe.tips.length > 0 ? [{ id: "tips", title: words.tipsTitle[locale] }] : []),
    { id: "nutrition", title: words.nutritionTitle[locale] },
    { id: "photo", title: words.photoTitle[locale] },
  ];
  return (
    <AreaShell
      locale={locale}
      area="nutrition"
      sections={sections}
      heading={{
        title,
        description: recipe.description[locale],
        before: (
          <Button look="plain" icon="arrow-start" arrow={false} href={`/${locale}/nutrition#recipes`}>
            {words.backToNutrition[locale]}
          </Button>
        ),
      }}
    >
      <Section
        id="recipe"
        title={words.recipesTitle[locale]}
        description={HEALTH_WORDS.nutrition.recipesDescription[locale]}
      >
        <Card title={undefined}>
          <PlanPicture locale={locale} picture={recipe.picture} find={drawings.recipe} title={title} />
          <div className={styles.badges}>
            <StatusBadge tone={recipe.style === "special" ? "accent" : "neutral"}>
              {HEALTH_WORDS.today[recipe.style][locale]}
            </StatusBadge>
            <StatusBadge tone="neutral" icon="clock">
              {fillWords(words.minutesActive[locale], { minutes: recipe.minutes.active })}
              {recipe.minutes.waiting > 0 &&
                ` ${fillWords(words.minutesWaiting[locale], { minutes: recipe.minutes.waiting })}`}
            </StatusBadge>
            <StatusBadge tone="neutral">{fillWords(words.servings[locale], { servings: recipe.servings })}</StatusBadge>
            {recipe.keepsDays !== undefined && (
              <StatusBadge tone="neutral">{fillWords(words.keepsDays[locale], { days: recipe.keepsDays })}</StatusBadge>
            )}
          </div>
        </Card>
      </Section>
      <Section
        id="ingredients"
        title={words.ingredientsTitle[locale]}
        description={words.ingredientsDescription[locale]}
      >
        <Card title={undefined}>
          <ul className={styles.ingredients} aria-label={words.ingredientsTitle[locale]}>
            {recipe.ingredients.map((ingredient, index) => {
              const food = plan.foods.find((item) => item.identifier === ingredient.food)!;
              return (
                <li key={index}>
                  <Link href={`/${locale}/nutrition/food/${food.identifier}`}>{food.title[locale]}</Link>
                  <span>
                    {ingredient.words[locale]} · {ingredient.grams} g
                  </span>
                  {ingredient.optional && <StatusBadge tone="neutral">{words.optional[locale]}</StatusBadge>}
                </li>
              );
            })}
          </ul>
        </Card>
      </Section>
      <Section id="steps" title={words.stepsTitle[locale]} description={words.stepsDescription[locale]}>
        <Card title={undefined}>
          <ol className={styles.list}>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step[locale]}</li>
            ))}
          </ol>
        </Card>
      </Section>
      <Section id="why" title={words.whyTitle[locale]} description={words.whyDescription[locale]}>
        <Card title={undefined}>
          <p className={styles.text}>{recipe.why[locale]}</p>
        </Card>
      </Section>
      {recipe.tips.length > 0 && (
        <Section id="tips" title={words.tipsTitle[locale]} description={words.tipsDescription[locale]}>
          <Card title={undefined}>
            <ul className={styles.list}>
              {recipe.tips.map((tip, index) => (
                <li key={index}>{tip[locale]}</li>
              ))}
            </ul>
          </Card>
        </Section>
      )}
      <Section id="nutrition" title={words.nutritionTitle[locale]} description={words.nutritionDescription[locale]}>
        <Card title={undefined}>
          <NutrientTable
            locale={locale}
            nutrients={servingNutrients(recipe, plan.foods)}
            label={words.perServing[locale]}
          />
        </Card>
      </Section>
      <Section
        id="photo"
        title={words.photoTitle[locale]}
        description={words.photoDescription[locale]}
        action={<EncryptionBadge kind="end-to-end" words={ENCRYPTION_BADGE_WORDS[locale]} />}
      >
        <Card title={undefined}>
          <RecipePhoto locale={locale} recipe={recipe.identifier} title={title} />
        </Card>
      </Section>
    </AreaShell>
  );
}
