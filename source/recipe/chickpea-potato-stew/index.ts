import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Smoky Chickpea and Potato Stew: a Special recipe for dinner (4 servings, 15 minutes of work).
 *
 * @example
 * import { CHICKPEA_POTATO_STEW_RECIPE } from "@sharadox/micael-pires-web-library/recipe/chickpea-potato-stew";
 * CHICKPEA_POTATO_STEW_RECIPE.minutes.active; // 15
 */
export const CHICKPEA_POTATO_STEW_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "chickpea-potato-stew",
  title: {
    en: "Smoky Chickpea and Potato Stew",
    pt: "Guisado Fumado de Grão e Batata",
  },
  description: {
    en: "A Portuguese-style stew of chickpeas and potatoes in tomato with smoked paprika, red pepper, oregano and spinach, finished with a spoon of tahini.",
    pt: "Um guisado à portuguesa de grão e batata em tomate com pimentão-doce fumado, pimento vermelho, orégãos e espinafres, terminado com uma colher de tahini.",
  },
  style: "special",
  slots: ["dinner"],
  picture: {
    kind: "drawing",
    source: "chickpea-potato-stew",
    alternative: {
      en: "A drawing of a pot of chickpea and potato stew.",
      pt: "Um desenho de um tacho de guisado de grão e batata.",
    },
  },
  servings: 4,
  minutes: { active: 15, waiting: 30 },
  ingredients: [
    { food: "olive-oil", grams: 40, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    {
      food: "red-pepper",
      grams: 300,
      words: { en: "2 red peppers, in pieces", pt: "2 pimentos vermelhos, aos pedaços" },
    },
    { food: "smoked-paprika", grams: 8, words: { en: "4 teaspoons", pt: "4 colheres de chá" } },
    { food: "cumin", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "oregano", grams: 2, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "potato", grams: 800, words: { en: "4 medium potatoes, in chunks", pt: "4 batatas médias, aos pedaços" } },
    {
      food: "chickpeas",
      grams: 480,
      words: { en: "2 cans, drained and rinsed", pt: "2 latas, escorrido e passado por água" },
    },
    { food: "crushed-tomato", grams: 400, words: { en: "1 can (400 g)", pt: "1 lata (400 g)" } },
    { food: "spinach", grams: 200, words: { en: "8 frozen portions", pt: "8 porções congeladas" } },
    { food: "iodized-salt", grams: 5, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "tahini", grams: 60, words: { en: "4 tablespoons, to serve", pt: "4 colheres de sopa, para servir" } },
  ],
  steps: [
    {
      en: "Cook the pepper in the olive oil for 5 minutes, then stir in the smoked paprika, cumin and oregano for 30 seconds.",
      pt: "Salteie o pimento no azeite durante 5 minutos e junte o pimentão-doce fumado, os cominhos e os orégãos durante 30 segundos.",
    },
    {
      en: "Add the potatoes, chickpeas, tomato, salt and 600 ml of water; simmer 25 minutes, covered, until the potatoes are soft.",
      pt: "Junte as batatas, o grão, o tomate, o sal e 600 ml de água; deixe cozinhar tapado em lume brando 25 minutos, até as batatas estarem macias.",
    },
    {
      en: "Stir in the spinach for the last 5 minutes; crush a few potatoes against the pot to thicken it.",
      pt: "Junte os espinafres nos últimos 5 minutos; esmague algumas batatas contra o tacho para engrossar.",
    },
    {
      en: "Serve each bowl with a spoon of tahini on top.",
      pt: "Sirva cada prato com uma colher de tahini por cima.",
    },
  ],
  why: {
    en: "Warm comfort for winter evenings with lysine from chickpeas, potassium from potatoes, and the peppers' vitamin C right next to the legumes' iron.",
    pt: "Conforto quente para as noites de inverno, com lisina do grão, potássio da batata e a vitamina C dos pimentos mesmo ao lado do ferro das leguminosas.",
  },
  tips: [
    {
      en: "Leftovers thicken overnight: loosen them with a little water.",
      pt: "As sobras engrossam de um dia para o outro: solte-as com um pouco de água.",
    },
    {
      en: "Swap half the chickpeas for black beans for a change.",
      pt: "Troque metade do grão por feijão preto para variar.",
    },
  ],
  keepsDays: 4,
};
