import type { ComponentType } from "react";
import type { Exercise } from "@sharadox/training-web-library/exercise/type";
import type { Program } from "@sharadox/training-web-library/program/type";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import type { HealthLocale, HealthText } from "@sharadox/micael-pires-web-library/health-locale/type";

/** A short text beside the plan: a title and its paragraphs. */
export type PlanGuidance = {
  identifier: string;
  title: HealthText;
  paragraphs: readonly HealthText[];
  sources?: readonly string[];
};

/** A study or guideline the plan leans on. */
export type PlanSource = {
  identifier: string;
  title: string;
  authors: string;
  publication?: string;
  year?: number;
  doi?: string;
  address: string;
  /** What the plan takes from it. */
  finding?: HealthText;
};

/** The properties of a food's or a recipe's drawing. */
export type PlanDrawingProperties = { className?: string; title: string };

/** Finds the drawing of a food or a recipe by its identifier. */
export type PlanDrawingFind = (identifier: string) => ComponentType<PlanDrawingProperties> | undefined;

/**
 * The plan's content, the same for everyone (Not Encrypted): the training program and its exercises, the meal plan,
 * recipes and foods, the guidance and the sources. The application's pages take it as a property, so they render on
 * the server from the content modules and tests use small fixtures.
 */
export type HealthPlan = {
  program: Program<HealthLocale>;
  exercises: readonly (Exercise<HealthLocale> & { sources?: readonly string[] })[];
  trainingGuidance: readonly PlanGuidance[];
  trainingSources: readonly PlanSource[];
  mealPlan: MealPlan<HealthLocale>;
  recipes: readonly Recipe<HealthLocale>[];
  foods: readonly Food<HealthLocale>[];
  nutritionGuidance: readonly PlanGuidance[];
  nutritionSources: readonly PlanSource[];
};

/** The drawings of foods and recipes: components, so only server pages and their client islands import them. */
export type HealthDrawings = { food: PlanDrawingFind; recipe: PlanDrawingFind };
