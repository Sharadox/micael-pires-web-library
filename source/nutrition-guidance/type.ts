import type { Translated } from "@sharadox/internationalization-web-library/locale/type";

/** One short text the application shows beside the plan: a title and its paragraphs. */
export type NutritionGuidance<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  paragraphs: readonly Translated<Locale>[];
};
