"use client";
import Link from "next/link";
import { Card } from "@sharadox/interface-web-library/card";
import { StatusBadge } from "@sharadox/interface-web-library/status-badge";
import { dayPlanFor } from "@sharadox/nutrition-web-library/meal-choice";
import { shoppingList } from "@sharadox/nutrition-web-library/shopping-list";
import { useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import {
  FOOD_CATEGORY_DESCRIPTIONS,
  FOOD_CATEGORY_WORDS,
  HEALTH_WORDS,
} from "@sharadox/micael-pires-web-library/health-words";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import type { ShoppingCardProperties } from "@sharadox/micael-pires-web-library/shopping-card/type";
import styles from "./index.module.scss";

const words = HEALTH_WORDS.nutrition;

/**
 * Seven days of shopping, by aisle: today's chosen recipes once the records are open (the default Easy ones until
 * then, which are the plan itself, nothing about the owner), each food's grams and portions, and the foods the plan
 * adds to the owner's usual shopping marked.
 *
 * @example
 * <ShoppingCard locale="en" mealPlan={plan.mealPlan} recipes={plan.recipes} foods={plan.foods} />
 */
export function ShoppingCard({ locale, mealPlan, recipes, foods }: ShoppingCardProperties) {
  const { days, today } = useHealthData();
  const meals = dayPlanFor(mealPlan, days.get(today)?.nutrition).map(({ recipe, servings }) => ({ recipe, servings }));
  const list = shoppingList(meals, 7, { recipes, foods });
  return (
    <div className={styles.groups}>
      {list.groups.map((group) => (
        <Card
          key={group.category}
          title={FOOD_CATEGORY_WORDS[group.category][locale]}
          description={FOOD_CATEGORY_DESCRIPTIONS[group.category][locale]}
        >
          <ul className={styles.list} aria-label={FOOD_CATEGORY_WORDS[group.category][locale]}>
            {group.items.map((item) => {
              const food = foods.find((entry) => entry.identifier === item.food)!;
              return (
                <li key={item.food}>
                  <Link href={`/${locale}/nutrition/food/${item.food}`}>{food.title[locale]}</Link>
                  <span>
                    {item.grams} g ·{" "}
                    {fillWords(words.portions[locale], { portions: item.portions, words: food.portion.words[locale] })}
                  </span>
                  {!item.usual && <StatusBadge tone="info">{words.added[locale]}</StatusBadge>}
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
