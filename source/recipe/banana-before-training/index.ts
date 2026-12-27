import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Banana and a Spoon of Peanut Butter: an Easy recipe for before-training (1 serving, 1 minutes of work).
 *
 * @example
 * import { BANANA_BEFORE_TRAINING_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-before-training";
 * BANANA_BEFORE_TRAINING_RECIPE.minutes.active; // 1
 */
export const BANANA_BEFORE_TRAINING_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "banana-before-training",
  title: {
    en: "Banana and a Spoon of Peanut Butter",
    pt: "Banana e uma Colher de Manteiga de Amendoim",
  },
  description: {
    en: "A large banana with a teaspoon of peanut butter and a glass of water: enough fuel for an hour of training, light enough to run on 45 minutes later.",
    pt: "Uma banana grande com uma colher de chá de manteiga de amendoim e um copo de água: combustível suficiente para uma hora de treino, leve o suficiente para correr 45 minutos depois.",
  },
  style: "easy",
  slots: ["before-training"],
  picture: {
    kind: "drawing",
    source: "banana-before-training",
    alternative: {
      en: "A drawing of a banana beside a spoon of peanut butter on a plate.",
      pt: "Um desenho de uma banana ao lado de uma colher de manteiga de amendoim num prato.",
    },
  },
  servings: 1,
  minutes: { active: 1, waiting: 0 },
  ingredients: [
    { food: "banana", grams: 150, words: { en: "1 large banana", pt: "1 banana grande" } },
    { food: "peanut-butter", grams: 8, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
  ],
  steps: [
    {
      en: "Drink a big glass of water as soon as you wake up.",
      pt: "Beba um copo grande de água assim que acordar.",
    },
    {
      en: "Peel the banana and spread or dip the peanut butter on it.",
      pt: "Descasque a banana e barre ou molhe-a na manteiga de amendoim.",
    },
    {
      en: "Eat it slowly, at least 30 minutes before you start training.",
      pt: "Coma devagar, pelo menos 30 minutos antes de começar a treinar.",
    },
  ],
  why: {
    en: "Quick carbohydrate tops up the energy the night used, so the session starts strong; the little fat and protein make it last without weighing on the stomach.",
    pt: "Os hidratos de carbono rápidos repõem a energia gasta durante a noite, para o treino começar forte; a pouca gordura e proteína fazem-na durar sem pesar no estômago.",
  },
  tips: [
    {
      en: "On easy mobility days it is optional: train fasted if you feel fine.",
      pt: "Nos dias de mobilidade leve é opcional: treine em jejum se se sentir bem.",
    },
    {
      en: "Keep the bananas on the counter, not in the fridge, where the skin turns black; a ripe, spotted banana is the easiest to digest at 04:00.",
      pt: "Guarde as bananas na bancada, não no frigorífico, onde a casca fica preta; uma banana madura, com pintas, é a mais fácil de digerir às 04:00.",
    },
  ],
};
