import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Red Lentil and Spinach Dal: a Special recipe for lunch, dinner (4 servings, 20 minutes of work).
 *
 * @example
 * import { RED_LENTIL_DAL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/red-lentil-dal";
 * RED_LENTIL_DAL_RECIPE.minutes.active; // 20
 */
export const RED_LENTIL_DAL_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "red-lentil-dal",
  title: {
    en: "Red Lentil and Spinach Dal",
    pt: "Dal de Lentilhas Vermelhas e Espinafres",
  },
  description: {
    en: "A fragrant, creamy dal without coconut: red lentils simmered with tomato, fresh ginger, cumin and turmeric, finished with spinach and lemon, over whole rice.",
    pt: "Um dal perfumado e cremoso sem coco: lentilhas vermelhas cozinhadas com tomate, gengibre fresco, cominhos e curcuma, terminado com espinafres e limão, sobre arroz integral.",
  },
  style: "special",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "red-lentil-dal",
    alternative: {
      en: "A drawing of a bowl of dal with a spoon.",
      pt: "Um desenho de uma taça de dal com uma colher.",
    },
  },
  servings: 4,
  minutes: { active: 20, waiting: 25 },
  ingredients: [
    { food: "olive-oil", grams: 40, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    { food: "cumin", grams: 6, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "turmeric", grams: 4, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "ginger", grams: 20, words: { en: "2 thumbs of ginger, grated", pt: "2 polegares de gengibre, ralados" } },
    { food: "red-lentils", grams: 300, words: { en: "1⅔ cups, dry", pt: "1⅔ chávenas, cruas" } },
    { food: "crushed-tomato", grams: 400, words: { en: "1 can (400 g)", pt: "1 lata (400 g)" } },
    { food: "spinach", grams: 300, words: { en: "12 frozen portions", pt: "12 porções congeladas" } },
    { food: "iodized-salt", grams: 5, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "lemon", grams: 30, words: { en: "Juice of 1 lemon", pt: "Sumo de 1 limão" } },
    { food: "brown-rice", grams: 800, words: { en: "6 cups cooked (270 g dry)", pt: "6 chávenas cozido (270 g cru)" } },
  ],
  steps: [
    {
      en: "Warm the olive oil in a pot and fry the cumin for 30 seconds, then the ginger and turmeric for 1 minute.",
      pt: "Aqueça o azeite num tacho e frite os cominhos 30 segundos, depois o gengibre e a curcuma durante 1 minuto.",
    },
    {
      en: "Add the rinsed lentils, tomato, salt and 900 ml of water; simmer 20–25 minutes, stirring often, until the lentils melt.",
      pt: "Junte as lentilhas passadas por água, o tomate, o sal e 900 ml de água; deixe cozinhar em lume brando 20–25 minutos, mexendo muitas vezes, até as lentilhas se desfazerem.",
    },
    {
      en: "Stir in the frozen spinach for the last 5 minutes.",
      pt: "Junte os espinafres congelados nos últimos 5 minutos.",
    },
    {
      en: "Finish with the lemon juice and serve over the rice.",
      pt: "Termine com o sumo de limão e sirva sobre o arroz.",
    },
  ],
  why: {
    en: "Lentils bring the lysine that grains lack, plus iron and folate; tomato and lemon carry the vitamin C that helps absorb that iron.",
    pt: "As lentilhas trazem a lisina que falta aos cereais, mais ferro e folato; o tomate e o limão levam a vitamina C que ajuda a absorver esse ferro.",
  },
  tips: [
    {
      en: "Frying the spices in oil first is what gives dal its depth: don't add them to the water.",
      pt: "Fritar primeiro as especiarias no azeite é o que dá profundidade ao dal: não as junte à água.",
    },
    {
      en: "It tastes even better the next day; it keeps 4 days, or 3 months frozen.",
      pt: "Sabe ainda melhor no dia seguinte; dura 4 dias, ou 3 meses congelado.",
    },
  ],
  keepsDays: 4,
};
