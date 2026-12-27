"use client";
import Link from "next/link";
import { Card } from "@sharadox/interface-web-library/card";
import { Checkbox } from "@sharadox/interface-web-library/checkbox";
import { PendingMark } from "@sharadox/interface-web-library/pending-mark";
import { Select } from "@sharadox/interface-web-library/select";
import { Switch } from "@sharadox/interface-web-library/switch";
import { choicesFor, dayPlanFor } from "@sharadox/nutrition-web-library/meal-choice";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import { setMeal } from "@sharadox/micael-pires-web-library/health-day-change";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { MealChecklistProperties } from "@sharadox/micael-pires-web-library/meal-checklist/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.today;

/**
 * The day's meals at their times, one card each: Easy or Special (a switch), the recipe among that style's choices,
 * Eaten, and a link to the recipe. A meal not chosen yet shows the slot's default Easy recipe. Every change shows at
 * once and goes back if it can't be saved.
 *
 * @example
 * <MealChecklist locale="en" date="2026-12-28" mealPlan={plan.mealPlan} recipes={plan.recipes} />
 */
export function MealChecklist({ locale, date, mealPlan, recipes }: MealChecklistProperties) {
  const { days, pending, changeDay } = useHealthData();
  const planned = dayPlanFor(mealPlan, days.get(date)?.nutrition);
  return (
    <div className={styles.meals}>
      {mealPlan.slots.map((slot, index) => {
        const meal = planned[index]!;
        // Every recipe a meal plan or a record names is in the plan (the plan's own test checks it).
        const recipe = recipes.find((item) => item.identifier === meal.recipe)!;
        const style = recipe.style;
        const choices = choicesFor(slot, style, recipes);
        const key = `${date}:meal:${slot.identifier}`;
        const save = async (recipeIdentifier: string, done: boolean) =>
          changeDay(date, key, (day) =>
            setMeal(day, slot.identifier, { recipe: recipeIdentifier, servings: meal.servings, done }),
          );
        return (
          <Card
            key={slot.identifier}
            title={`${slot.at} · ${slot.title[locale]}`}
            description={slot.description[locale]}
          >
            <div className={styles.meal}>
              <Switch
                label={words.special[locale]}
                checked={style === "special"}
                disabled={slot.special.length === 0}
                onChange={(special) => save(slot[special ? "special" : "easy"][0]!, meal.done)}
              />
              <Select
                label={words.recipe[locale]}
                options={choices.map((choice) => ({ value: choice.identifier, label: choice.title[locale] }))}
                value={meal.recipe}
                onChange={(value) => void save(value, meal.done)}
              />
              <p className={styles.minutes}>
                {fillWords(HEALTH_WORDS.nutrition.minutesActive[locale], { minutes: recipe.minutes.active })}
                {recipe.minutes.waiting > 0 &&
                  ` ${fillWords(HEALTH_WORDS.nutrition.minutesWaiting[locale], { minutes: recipe.minutes.waiting })}`}
              </p>
              <div className={styles.row}>
                <Checkbox
                  label={words.eaten[locale]}
                  checked={meal.done}
                  onChange={(event) => void save(meal.recipe, event.target.checked)}
                />
                {pending.has(key) && <PendingMark label={HEALTH_WORDS.save.saving[locale]} />}
                <Link href={`/${locale}/nutrition/recipe/${meal.recipe}`}>{words.openRecipe[locale]}</Link>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
