import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Fusilli with Black Beans and Spinach: an Easy recipe for lunch, dinner (1 serving, 8 minutes of work).
 *
 * @example
 * import { PASTA_BLACK_BEANS_SPINACH_RECIPE } from "@sharadox/micael-pires-web-library/recipe/pasta-black-beans-spinach";
 * PASTA_BLACK_BEANS_SPINACH_RECIPE.minutes.active; // 8
 */
export const PASTA_BLACK_BEANS_SPINACH_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "pasta-black-beans-spinach",
  title: {
    en: "Fusilli with Black Beans and Spinach",
    pt: "Fusilli com Feijão Preto e Espinafres",
  },
  description: {
    en: "Spiral pasta tossed in the same pot with black beans, spinach, the mixed vegetables, smoked paprika, olive oil and nutritional yeast: one pot, ten minutes.",
    pt: "Massa espiral envolvida no mesmo tacho com feijão preto, espinafres, a mistura de legumes, pimentão-doce fumado, azeite e levedura nutricional: um só tacho, dez minutos.",
  },
  style: "easy",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "pasta-black-beans-spinach",
    alternative: {
      en: "A drawing of a plate of spiral pasta with beans.",
      pt: "Um desenho de um prato de massa espiral com feijão.",
    },
  },
  servings: 1,
  minutes: { active: 8, waiting: 10 },
  ingredients: [
    { food: "spiral-pasta", grams: 250, words: { en: "100 g dry", pt: "100 g crua" } },
    {
      food: "black-beans",
      grams: 120,
      words: { en: "Half a can, drained and rinsed", pt: "Meia lata, escorrido e passado por água" },
    },
    { food: "spinach", grams: 100, words: { en: "4 frozen portions", pt: "4 porções congeladas" } },
    { food: "mixed-vegetables", grams: 100, words: { en: "A handful", pt: "Uma mão-cheia" } },
    { food: "olive-oil", grams: 10, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "smoked-paprika", grams: 2, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "nutritional-yeast", grams: 5, words: { en: "1 heaped tablespoon", pt: "1 colher de sopa cheia" } },
    { food: "pumpkin-seed", grams: 10, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "iodized-salt", grams: 2, words: { en: "A few pinches, in the water", pt: "Umas pitadas, na água" } },
    { food: "lemon", grams: 10, words: { en: "A squeeze of lemon", pt: "Um pouco de sumo de limão" } },
  ],
  steps: [
    {
      en: "Boil the pasta in salted water for its time on the packet.",
      pt: "Coza a massa em água com sal durante o tempo indicado no pacote.",
    },
    {
      en: "Four minutes before the end, add the frozen vegetables and spinach to the same pot.",
      pt: "Quatro minutos antes do fim, junte os legumes e os espinafres congelados no mesmo tacho.",
    },
    {
      en: "Drain, return to the pot with the beans, olive oil and smoked paprika, and stir 1 minute over low heat.",
      pt: "Escorra, volte a pôr no tacho com o feijão, o azeite e o pimentão-doce fumado e mexa 1 minuto em lume brando.",
    },
    {
      en: "Serve with the nutritional yeast, pumpkin seeds and lemon on top.",
      pt: "Sirva com a levedura nutricional, as sementes de abóbora e o limão por cima.",
    },
  ],
  why: {
    en: "Fast energy for run days with about 35 g of protein from pasta and beans together (their proteins complete each other), plenty of fiber and folate.",
    pt: "Energia rápida para os dias de corrida com cerca de 35 g de proteína da massa e do feijão juntos (as proteínas completam-se), muita fibra e folato.",
  },
  tips: [
    {
      en: "Whole-wheat fusilli doubles the fiber and triples the iron: same time, same taste with this sauce.",
      pt: "O fusilli integral duplica a fibra e triplica o ferro: o mesmo tempo, o mesmo sabor com este molho.",
    },
    {
      en: "A spoon of tahini thinned with lemon makes it creamy.",
      pt: "Uma colher de tahini desfeito em limão torna-a cremosa.",
    },
  ],
};
