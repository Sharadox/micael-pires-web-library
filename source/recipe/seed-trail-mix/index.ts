import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Seed and Cacao Trail Mix with a Mandarin: an Easy recipe for morning-snack, afternoon-snack (5 servings, 5 minutes of work).
 *
 * @example
 * import { SEED_TRAIL_MIX_RECIPE } from "@sharadox/micael-pires-web-library/recipe/seed-trail-mix";
 * SEED_TRAIL_MIX_RECIPE.minutes.active; // 5
 */
export const SEED_TRAIL_MIX_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "seed-trail-mix",
  title: {
    en: "Seed and Cacao Trail Mix with a Mandarin",
    pt: "Mistura de Sementes e Cacau com uma Tangerina",
  },
  description: {
    en: "Sunflower and pumpkin seeds, walnuts and squares of 100% cacao, mixed once for the week in five little boxes, each with a mandarin.",
    pt: "Sementes de girassol e de abóbora, nozes e quadrados de cacau 100%, misturados uma vez para a semana em cinco caixinhas, cada uma com uma tangerina.",
  },
  style: "easy",
  slots: ["morning-snack", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "seed-trail-mix",
    alternative: {
      en: "A drawing of a small box of seeds and chocolate pieces with a mandarin.",
      pt: "Um desenho de uma caixinha de sementes e pedaços de chocolate com uma tangerina.",
    },
  },
  servings: 5,
  minutes: { active: 5, waiting: 0 },
  ingredients: [
    {
      food: "sunflower-seed",
      grams: 75,
      words: { en: "5 tablespoons (15 g a box)", pt: "5 colheres de sopa (15 g por caixa)" },
    },
    {
      food: "pumpkin-seed",
      grams: 75,
      words: { en: "5 tablespoons (15 g a box)", pt: "5 colheres de sopa (15 g por caixa)" },
    },
    { food: "walnuts", grams: 50, words: { en: "10 walnuts (2 a box)", pt: "10 nozes (2 por caixa)" } },
    {
      food: "cacao-bar",
      grams: 50,
      words: { en: "5 squares, broken in pieces", pt: "5 quadrados, partidos aos bocados" },
    },
    { food: "mandarin", grams: 375, words: { en: "5 mandarins (1 a box)", pt: "5 tangerinas (1 por caixa)" } },
  ],
  steps: [
    {
      en: "Mix the seeds, walnuts and cacao pieces in a bowl.",
      pt: "Misture as sementes, as nozes e os pedaços de cacau numa taça.",
    },
    {
      en: "Divide them into five small boxes or jars, about 50 g each.",
      pt: "Divida por cinco caixinhas ou frascos, cerca de 50 g cada.",
    },
    {
      en: "Take one box and one mandarin each day: eat the fruit with the seeds.",
      pt: "Leve uma caixa e uma tangerina por dia: coma a fruta com as sementes.",
    },
  ],
  why: {
    en: "Zinc and magnesium from pumpkin seeds, vitamin E from sunflower, ALA omega-3 from walnuts, iron from cacao, and the mandarin's vitamin C to absorb that iron, in a snack that needs no fridge.",
    pt: "Zinco e magnésio das sementes de abóbora, vitamina E do girassol, ómega-3 ALA das nozes, ferro do cacau, e a vitamina C da tangerina para absorver esse ferro, num lanche que não precisa de frigorífico.",
  },
  tips: [
    {
      en: "Toasting the seeds in a dry pan for 3 minutes makes them much tastier; let them cool before mixing.",
      pt: "Tostar as sementes numa frigideira seca durante 3 minutos torna-as muito mais saborosas; deixe-as arrefecer antes de misturar.",
    },
    {
      en: "The boxes keep a month in a cool cupboard (the fruit, of course, goes in fresh).",
      pt: "As caixas duram um mês num armário fresco (a fruta, claro, vai fresca).",
    },
  ],
  keepsDays: 30,
};
