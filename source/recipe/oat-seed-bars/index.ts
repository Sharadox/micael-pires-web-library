import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Oat and Seed Bars with Cacao: a Special recipe for morning-snack, afternoon-snack (8 servings, 15 minutes of work).
 *
 * @example
 * import { OAT_SEED_BARS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/oat-seed-bars";
 * OAT_SEED_BARS_RECIPE.minutes.active; // 15
 */
export const OAT_SEED_BARS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "oat-seed-bars",
  title: {
    en: "Oat and Seed Bars with Cacao",
    pt: "Barras de Aveia e Sementes com Cacau",
  },
  description: {
    en: "Chewy baked bars of oats, banana and peanut butter packed with sunflower, pumpkin, flax and sesame seeds and pieces of 100% cacao: a week of portable snacks from one tray.",
    pt: "Barras de forno macias de aveia, banana e manteiga de amendoim, cheias de sementes de girassol, abóbora, linhaça e sésamo e pedaços de cacau 100%: uma semana de lanches para levar de um só tabuleiro.",
  },
  style: "special",
  slots: ["morning-snack", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "oat-seed-bars",
    alternative: {
      en: "A drawing of a tray of seed bars cut in squares.",
      pt: "Um desenho de um tabuleiro de barras de sementes cortadas em quadrados.",
    },
  },
  servings: 8,
  minutes: { active: 15, waiting: 25 },
  ingredients: [
    { food: "oats", grams: 250, words: { en: "2¾ cups", pt: "2¾ chávenas" } },
    { food: "banana", grams: 240, words: { en: "2 ripe bananas, mashed", pt: "2 bananas maduras, esmagadas" } },
    { food: "peanut-butter", grams: 120, words: { en: "Half a cup", pt: "Meia chávena" } },
    { food: "sunflower-seed", grams: 40, words: { en: "4 tablespoons", pt: "4 colheres de sopa" } },
    { food: "pumpkin-seed", grams: 40, words: { en: "4 tablespoons", pt: "4 colheres de sopa" } },
    { food: "flax-seed", grams: 30, words: { en: "3 tablespoons, ground", pt: "3 colheres de sopa, moída" } },
    { food: "sesame-seed", grams: 30, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    { food: "cacao-bar", grams: 40, words: { en: "4 squares, chopped", pt: "4 quadrados, picados" } },
    { food: "iodized-salt", grams: 1, words: { en: "A pinch", pt: "Uma pitada" } },
  ],
  steps: [
    {
      en: "Heat the oven to 180 °C and line a 20 × 20 cm tin with baking paper.",
      pt: "Aqueça o forno a 180 °C e forre uma forma de 20 × 20 cm com papel vegetal.",
    },
    {
      en: "Mash the bananas with the peanut butter and salt, then stir in the oats, seeds, ground flax and cacao.",
      pt: "Esmague as bananas com a manteiga de amendoim e o sal e junte a aveia, as sementes, a linhaça moída e o cacau.",
    },
    {
      en: "Press it firmly into the tin with the back of a spoon: firm pressing keeps the bars whole.",
      pt: "Calque bem na forma com as costas de uma colher: calcar com força mantém as barras inteiras.",
    },
    {
      en: "Bake 25 minutes until golden, cool completely in the tin, then cut into 8 bars.",
      pt: "Leve ao forno 25 minutos até dourar, deixe arrefecer completamente na forma e corte em 8 barras.",
    },
  ],
  why: {
    en: "All five seeds in one snack: zinc, magnesium, vitamin E, calcium, iron and ALA omega-3, with slow energy for the afternoon at work.",
    pt: "As cinco sementes num só lanche: zinco, magnésio, vitamina E, cálcio, ferro e ómega-3 ALA, com energia lenta para a tarde de trabalho.",
  },
  tips: [
    {
      en: "Wrap each bar in baking paper: they keep a week in a box, or a month in the freezer.",
      pt: "Embrulhe cada barra em papel vegetal: duram uma semana numa caixa, ou um mês no congelador.",
    },
    {
      en: "Eat a mandarin or a kiwi with it for the vitamin C.",
      pt: "Coma uma tangerina ou um kiwi com ela pela vitamina C.",
    },
  ],
  keepsDays: 7,
};
