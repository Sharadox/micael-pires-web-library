import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Red Lentil and Vegetable Soup: an Easy recipe for dinner (4 servings, 8 minutes of work).
 *
 * @example
 * import { RED_LENTIL_SOUP_RECIPE } from "@sharadox/micael-pires-web-library/recipe/red-lentil-soup";
 * RED_LENTIL_SOUP_RECIPE.minutes.active; // 8
 */
export const RED_LENTIL_SOUP_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "red-lentil-soup",
  title: {
    en: "Red Lentil and Vegetable Soup",
    pt: "Sopa de Lentilhas Vermelhas e Legumes",
  },
  description: {
    en: "A thick, golden soup of red lentils, potato, the mixed vegetables, spinach and tomato with cumin and lemon, topped with pumpkin seeds: four light dinners from one pot.",
    pt: "Uma sopa espessa e dourada de lentilhas vermelhas, batata, a mistura de legumes, espinafres e tomate com cominhos e limão, com sementes de abóbora por cima: quatro jantares leves de um só tacho.",
  },
  style: "easy",
  slots: ["dinner"],
  picture: {
    kind: "drawing",
    source: "red-lentil-soup",
    alternative: {
      en: "A drawing of a pot of soup with steam rising.",
      pt: "Um desenho de um tacho de sopa a fumegar.",
    },
  },
  servings: 4,
  minutes: { active: 8, waiting: 20 },
  ingredients: [
    { food: "red-lentils", grams: 280, words: { en: "1½ cups, dry", pt: "1½ chávenas, cruas" } },
    { food: "potato", grams: 400, words: { en: "2 medium potatoes, in chunks", pt: "2 batatas médias, aos pedaços" } },
    { food: "mixed-vegetables", grams: 600, words: { en: "Half a bag", pt: "Meio saco" } },
    { food: "spinach", grams: 200, words: { en: "8 frozen portions", pt: "8 porções congeladas" } },
    { food: "crushed-tomato", grams: 400, words: { en: "1 can (400 g)", pt: "1 lata (400 g)" } },
    { food: "olive-oil", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "cumin", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "turmeric", grams: 2, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
    { food: "iodized-salt", grams: 8, words: { en: "1½ teaspoons", pt: "1½ colheres de chá" } },
    { food: "lemon", grams: 40, words: { en: "Juice of 1 lemon", pt: "Sumo de 1 limão" } },
    {
      food: "pumpkin-seed",
      grams: 40,
      words: { en: "4 tablespoons, to serve", pt: "4 colheres de sopa, para servir" },
    },
  ],
  steps: [
    {
      en: "Warm the olive oil in a large pot with the cumin and turmeric for 30 seconds.",
      pt: "Aqueça o azeite num tacho grande com os cominhos e a curcuma durante 30 segundos.",
    },
    {
      en: "Add the rinsed lentils, potato, frozen vegetables, tomato, salt and 1.5 liters of water; boil, then simmer 20 minutes, stirring now and then.",
      pt: "Junte as lentilhas passadas por água, a batata, os legumes congelados, o tomate, o sal e 1,5 litros de água; deixe ferver e depois cozer em lume brando 20 minutos, mexendo de vez em quando.",
    },
    {
      en: "Add the spinach for the last 5 minutes; blend half of it if you like it creamy.",
      pt: "Junte os espinafres nos últimos 5 minutos; triture metade se a quiser cremosa.",
    },
    {
      en: "Serve with lemon juice and a tablespoon of pumpkin seeds per bowl.",
      pt: "Sirva com sumo de limão e uma colher de sopa de sementes de abóbora por prato.",
    },
  ],
  why: {
    en: "An easy dinner two hours before bed: about 25 g of protein and the most lysine and iron of any dinner, with folate, potassium and the tomato and lemon's vitamin C.",
    pt: "Um jantar leve duas horas antes de dormir: cerca de 25 g de proteína e a maior quantidade de lisina e ferro de todos os jantares, com folato, potássio e a vitamina C do tomate e do limão.",
  },
  tips: [
    {
      en: "It thickens in the fridge: add a little water when reheating.",
      pt: "Engrossa no frigorífico: junte um pouco de água ao reaquecer.",
    },
    {
      en: "Freeze two portions for the week after: it keeps 3 months.",
      pt: "Congele duas doses para a semana seguinte: dura 3 meses.",
    },
  ],
  keepsDays: 4,
};
