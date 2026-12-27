import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Spaghetti with Textured Soy Bolognese: a Special recipe for lunch, dinner (4 servings, 20 minutes of work).
 *
 * @example
 * import { SPAGHETTI_SOY_BOLOGNESE_RECIPE } from "@sharadox/micael-pires-web-library/recipe/spaghetti-soy-bolognese";
 * SPAGHETTI_SOY_BOLOGNESE_RECIPE.minutes.active; // 20
 */
export const SPAGHETTI_SOY_BOLOGNESE_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "spaghetti-soy-bolognese",
  title: {
    en: "Spaghetti with Textured Soy Bolognese",
    pt: "Esparguete à Bolonhesa de Soja Texturizada",
  },
  description: {
    en: "A slow-tasting bolognese built on browned textured soy, chopped vegetables, tomato, smoked paprika, oregano and a splash of soy sauce for depth, over spaghetti.",
    pt: "Uma bolonhesa com sabor a cozinhado lento, feita de soja texturizada alourada, legumes picados, tomate, pimentão-doce fumado, orégãos e um pouco de molho de soja para dar profundidade, sobre esparguete.",
  },
  style: "special",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "spaghetti-soy-bolognese",
    alternative: {
      en: "A drawing of a plate of spaghetti with sauce and a fork.",
      pt: "Um desenho de um prato de esparguete com molho e um garfo.",
    },
  },
  servings: 4,
  minutes: { active: 20, waiting: 25 },
  ingredients: [
    { food: "textured-soy", grams: 160, words: { en: "2 cups, dry", pt: "2 chávenas, seca" } },
    { food: "olive-oil", grams: 40, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    {
      food: "mixed-vegetables",
      grams: 400,
      words: { en: "A third of a bag, chopped small", pt: "Um terço de saco, picado miúdo" },
    },
    { food: "crushed-tomato", grams: 800, words: { en: "2 cans (400 g each)", pt: "2 latas (400 g cada)" } },
    { food: "smoked-paprika", grams: 6, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "oregano", grams: 3, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "soy-sauce", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    {
      food: "iodized-salt",
      grams: 4,
      words: {
        en: "Three-quarters of a teaspoon, in the pasta water",
        pt: "Três quartos de colher de chá, na água da massa",
      },
    },
    { food: "spaghetti", grams: 1000, words: { en: "400 g dry", pt: "400 g cru" } },
    {
      food: "nutritional-yeast",
      grams: 20,
      words: { en: "4 heaped tablespoons, to serve", pt: "4 colheres de sopa cheias, para servir" },
    },
  ],
  steps: [
    {
      en: "Soak the textured soy in boiling water for 10 minutes, drain and squeeze it dry.",
      pt: "Demolhe a soja texturizada em água a ferver durante 10 minutos, escorra e esprema bem.",
    },
    {
      en: "Brown it in the olive oil over high heat for 6–8 minutes, without stirring too often, until it has dark edges.",
      pt: "Aloure-a no azeite em lume forte durante 6–8 minutos, sem mexer muitas vezes, até ter as bordas escuras.",
    },
    {
      en: "Add the chopped vegetables, smoked paprika and oregano for 3 minutes, then the tomato and soy sauce; simmer 20 minutes, half covered.",
      pt: "Junte os legumes picados, o pimentão-doce fumado e os orégãos durante 3 minutos, depois o tomate e o molho de soja; deixe cozinhar em lume brando 20 minutos, meio tapado.",
    },
    {
      en: "Meanwhile cook the spaghetti in salted water; serve the sauce over it with the nutritional yeast.",
      pt: "Entretanto coza o esparguete em água com sal; sirva o molho por cima com a levedura nutricional.",
    },
  ],
  why: {
    en: "About 40 g of protein a plate with plenty of lysine and iron, and the tomato's vitamin C in the same sauce: comfort food that is still a recovery meal.",
    pt: "Cerca de 40 g de proteína por prato, com bastante lisina e ferro, e a vitamina C do tomate no mesmo molho: comida de conforto que continua a ser uma refeição de recuperação.",
  },
  tips: [
    {
      en: "Browning the soy well is the whole secret: the dark edges taste meaty.",
      pt: "Alourar bem a soja é todo o segredo: as bordas escuras sabem a carne.",
    },
    {
      en: "The sauce freezes for 3 months: make a double batch.",
      pt: "O molho congela 3 meses: faça a dobrar.",
    },
    {
      en: "With whole-wheat spaghetti it carries twice the fiber.",
      pt: "Com esparguete integral leva o dobro da fibra.",
    },
  ],
  keepsDays: 4,
};
