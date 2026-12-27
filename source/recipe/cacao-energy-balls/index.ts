import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Cacao Energy Balls: a Special recipe for before-training, morning-snack, afternoon-snack (8 servings, 20 minutes of work).
 *
 * @example
 * import { CACAO_ENERGY_BALLS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/cacao-energy-balls";
 * CACAO_ENERGY_BALLS_RECIPE.minutes.active; // 20
 */
export const CACAO_ENERGY_BALLS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "cacao-energy-balls",
  title: {
    en: "Cacao Energy Balls",
    pt: "Bolinhas Energéticas de Cacau",
  },
  description: {
    en: "No-bake chocolate balls of oats, peanut butter, banana and ground flax, rolled in toasted sesame. Two make a pre-training bite or a portable snack.",
    pt: "Bolinhas de chocolate sem forno, de aveia, manteiga de amendoim, banana e linhaça moída, envolvidas em sésamo tostado. Duas fazem um pequeno lanche antes do treino ou para levar.",
  },
  style: "special",
  slots: ["before-training", "morning-snack", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "cacao-energy-balls",
    alternative: {
      en: "A drawing of a box of round cacao energy balls.",
      pt: "Um desenho de uma caixa de bolinhas energéticas de cacau.",
    },
  },
  servings: 8,
  minutes: { active: 20, waiting: 30 },
  ingredients: [
    { food: "oats", grams: 120, words: { en: "1⅓ cups", pt: "1⅓ chávenas" } },
    {
      food: "peanut-butter",
      grams: 120,
      words: { en: "Half a cup (7–8 tablespoons)", pt: "Meia chávena (7–8 colheres de sopa)" },
    },
    { food: "banana", grams: 120, words: { en: "1 ripe banana, mashed", pt: "1 banana madura, esmagada" } },
    { food: "cacao-powder", grams: 30, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    { food: "flax-seed", grams: 30, words: { en: "3 tablespoons, ground", pt: "3 colheres de sopa, moída" } },
    {
      food: "sesame-seed",
      grams: 24,
      words: { en: "2½ tablespoons, to roll them in", pt: "2½ colheres de sopa, para as envolver" },
    },
  ],
  steps: [
    {
      en: "Toast the sesame seeds in a dry pan over medium heat for 2 minutes, stirring, and tip them onto a plate.",
      pt: "Toste as sementes de sésamo numa frigideira seca em lume médio durante 2 minutos, mexendo, e passe-as para um prato.",
    },
    {
      en: "Mash the banana in a bowl, then stir in the peanut butter, cacao, ground flax and oats until it holds together.",
      pt: "Esmague a banana numa taça e junte a manteiga de amendoim, o cacau, a linhaça moída e a aveia até a massa ganhar liga.",
    },
    {
      en: "Roll 16 balls the size of a walnut with damp hands and roll each in the sesame.",
      pt: "Faça 16 bolinhas do tamanho de uma noz com as mãos húmidas e passe cada uma pelo sésamo.",
    },
    {
      en: "Chill them for 30 minutes to firm up, then keep them in a closed box in the fridge.",
      pt: "Leve ao frigorífico 30 minutos para ganharem firmeza e guarde-as numa caixa fechada no frigorífico.",
    },
  ],
  why: {
    en: "A treat that is really a balanced snack: carbohydrate, protein, the day's ALA omega-3 from flax, and calcium and iron from sesame and cacao.",
    pt: "Um mimo que é, na verdade, um lanche equilibrado: hidratos de carbono, proteína, o ómega-3 ALA do dia da linhaça, e cálcio e ferro do sésamo e do cacau.",
  },
  tips: [
    {
      en: "Too sticky? Add a spoon of oats. Too dry? A spoon of soy drink.",
      pt: "Muito pegajosa? Junte uma colher de aveia. Muito seca? Uma colher de bebida de soja.",
    },
    {
      en: "They freeze for a month: take two out the night before.",
      pt: "Congelam durante um mês: tire duas na véspera.",
    },
  ],
  keepsDays: 7,
};
