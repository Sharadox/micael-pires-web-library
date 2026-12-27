import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Small Overnight Oats: an Easy recipe for before-training (1 serving, 2 minutes of work).
 *
 * @example
 * import { SMALL_OVERNIGHT_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/small-overnight-oats";
 * SMALL_OVERNIGHT_OATS_RECIPE.minutes.active; // 2
 */
export const SMALL_OVERNIGHT_OATS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "small-overnight-oats",
  title: {
    en: "Small Overnight Oats",
    pt: "Pequenas Papas de Aveia da Véspera",
  },
  description: {
    en: "Half a portion of overnight oats with half a banana and a little cacao, ready in the fridge when you wake up.",
    pt: "Meia dose de papas de aveia da véspera com meia banana e um pouco de cacau, prontas no frigorífico quando acorda.",
  },
  style: "easy",
  slots: ["before-training"],
  picture: {
    kind: "drawing",
    source: "small-overnight-oats",
    alternative: {
      en: "A drawing of a small jar of oats with banana slices.",
      pt: "Um desenho de um frasco pequeno de aveia com rodelas de banana.",
    },
  },
  servings: 1,
  minutes: { active: 2, waiting: 480 },
  ingredients: [
    { food: "oats", grams: 40, words: { en: "4 tablespoons", pt: "4 colheres de sopa" } },
    { food: "soy-drink", grams: 150, words: { en: "Two-thirds of a glass", pt: "Dois terços de copo" } },
    { food: "banana", grams: 60, words: { en: "Half a banana, sliced", pt: "Meia banana, às rodelas" } },
    { food: "cacao-powder", grams: 3, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
  ],
  steps: [
    {
      en: "The evening before, put the oats, soy drink and cacao in a small jar and stir.",
      pt: "Na véspera, ponha a aveia, a bebida de soja e o cacau num frasco pequeno e mexa.",
    },
    {
      en: "Close it and leave it in the fridge overnight.",
      pt: "Feche e deixe no frigorífico durante a noite.",
    },
    {
      en: "In the morning, add the banana and eat it cold, at least 45 minutes before training.",
      pt: "De manhã, junte a banana e coma frio, pelo menos 45 minutos antes do treino.",
    },
  ],
  why: {
    en: "Slower energy than a banana alone, for the long sessions and the runs: soaked oats are soft and easy on the stomach.",
    pt: "Energia mais lenta do que só uma banana, para os treinos longos e as corridas: a aveia demolhada é macia e fácil para o estômago.",
  },
  tips: [
    {
      en: "Make three jars at once on Sunday: they keep 3 days.",
      pt: "Faça três frascos de uma vez ao domingo: duram 3 dias.",
    },
    {
      en: "If it sits heavy before running, eat it 60 minutes before instead of 45.",
      pt: "Se pesar antes de correr, coma-o 60 minutos antes em vez de 45.",
    },
  ],
  keepsDays: 3,
};
