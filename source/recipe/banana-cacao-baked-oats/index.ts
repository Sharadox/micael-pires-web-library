import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Banana and Cacao Baked Oats: a Special recipe for breakfast-after-training (2 servings, 10 minutes of work).
 *
 * @example
 * import { BANANA_CACAO_BAKED_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-cacao-baked-oats";
 * BANANA_CACAO_BAKED_OATS_RECIPE.minutes.active; // 10
 */
export const BANANA_CACAO_BAKED_OATS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "banana-cacao-baked-oats",
  title: {
    en: "Banana and Cacao Baked Oats",
    pt: "Aveia no Forno com Banana e Cacau",
  },
  description: {
    en: "Oats baked with soy drink, banana and cacao into a soft chocolate cake you eat with a spoon, studded with walnuts and berries.",
    pt: "Aveia levada ao forno com bebida de soja, banana e cacau, num bolo macio de chocolate que se come à colher, com nozes e frutos vermelhos.",
  },
  style: "special",
  slots: ["breakfast-after-training"],
  picture: {
    kind: "drawing",
    source: "banana-cacao-baked-oats",
    alternative: {
      en: "A drawing of a baking dish of chocolate baked oats with berries.",
      pt: "Um desenho de um pirex de aveia de chocolate no forno com frutos vermelhos.",
    },
  },
  servings: 2,
  minutes: { active: 10, waiting: 30 },
  ingredients: [
    { food: "oats", grams: 200, words: { en: "2¼ cups", pt: "2¼ chávenas" } },
    { food: "soy-drink", grams: 500, words: { en: "2 glasses (500 ml)", pt: "2 copos (500 ml)" } },
    { food: "banana", grams: 240, words: { en: "2 ripe bananas", pt: "2 bananas maduras" } },
    { food: "cacao-powder", grams: 20, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "flax-seed", grams: 20, words: { en: "2 tablespoons, ground", pt: "2 colheres de sopa, moída" } },
    { food: "peanut-butter", grams: 32, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "walnuts", grams: 30, words: { en: "6 walnuts, broken", pt: "6 nozes, partidas" } },
    { food: "frozen-berries", grams: 160, words: { en: "2 handfuls", pt: "2 mãos-cheias" } },
    { food: "iodized-salt", grams: 1, words: { en: "A pinch", pt: "Uma pitada" } },
  ],
  steps: [
    {
      en: "Heat the oven to 190 °C.",
      pt: "Aqueça o forno a 190 °C.",
    },
    {
      en: "In an ovenproof dish, mash the bananas, whisk in the soy drink, peanut butter, cacao, ground flax and salt, then stir in the oats.",
      pt: "Num pirex, esmague as bananas, junte a bebida de soja, a manteiga de amendoim, o cacau, a linhaça moída e o sal, batendo, e misture a aveia.",
    },
    {
      en: "Scatter the berries and walnuts over the top and press them in lightly.",
      pt: "Espalhe os frutos vermelhos e as nozes por cima e carregue levemente.",
    },
    {
      en: "Bake 25–30 minutes, until set in the middle; let it rest 5 minutes before cutting in two.",
      pt: "Leve ao forno 25–30 minutos, até estar firme no meio; deixe repousar 5 minutos antes de cortar em dois.",
    },
  ],
  why: {
    en: "A warm, filling recovery breakfast with the whole day's ALA omega-3 (flax and walnuts), a third of the calcium and plenty of iron and magnesium.",
    pt: "Um pequeno-almoço de recuperação quente e saciante, com todo o ómega-3 ALA do dia (linhaça e nozes), um terço do cálcio e muito ferro e magnésio.",
  },
  tips: [
    {
      en: "Bake it the evening before and eat it cold or warmed: it keeps 3 days.",
      pt: "Faça-a na véspera e coma fria ou aquecida: dura 3 dias.",
    },
    {
      en: "Put it in the oven before you leave for a run and it is ready when you come back.",
      pt: "Ponha-a no forno antes de sair para correr e está pronta quando voltar.",
    },
  ],
  keepsDays: 3,
};
