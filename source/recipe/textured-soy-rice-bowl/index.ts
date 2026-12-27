import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Smoky Textured Soy and Rice Bowl: an Easy recipe for lunch, dinner (3 servings, 10 minutes of work).
 *
 * @example
 * import { TEXTURED_SOY_RICE_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/textured-soy-rice-bowl";
 * TEXTURED_SOY_RICE_BOWL_RECIPE.minutes.active; // 10
 */
export const TEXTURED_SOY_RICE_BOWL_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "textured-soy-rice-bowl",
  title: {
    en: "Smoky Textured Soy and Rice Bowl",
    pt: "Taça de Soja Texturizada Fumada com Arroz",
  },
  description: {
    en: "Textured soy soaked and pan-fried with smoked paprika and a splash of soy sauce, over whole rice with the mixed vegetables and spinach: three days of lunches in one pan.",
    pt: "Soja texturizada demolhada e salteada com pimentão-doce fumado e um pouco de molho de soja, sobre arroz integral com a mistura de legumes e espinafres: três dias de almoços numa só frigideira.",
  },
  style: "easy",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "textured-soy-rice-bowl",
    alternative: {
      en: "A drawing of a bowl of rice under browned soy and vegetables.",
      pt: "Um desenho de uma taça de arroz debaixo de soja alourada e legumes.",
    },
  },
  servings: 3,
  minutes: { active: 10, waiting: 15 },
  ingredients: [
    { food: "textured-soy", grams: 150, words: { en: "1¾ cups, dry", pt: "1¾ chávenas, seca" } },
    { food: "olive-oil", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "smoked-paprika", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "soy-sauce", grams: 15, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    {
      food: "iodized-salt",
      grams: 4.5,
      words: { en: "Three-quarters of a teaspoon", pt: "Três quartos de colher de chá" },
    },
    {
      food: "brown-rice",
      grams: 750,
      words: { en: "5½ cups cooked (250 g dry)", pt: "5½ chávenas cozido (250 g cru)" },
    },
    { food: "mixed-vegetables", grams: 450, words: { en: "Three big handfuls", pt: "Três mãos-cheias grandes" } },
    { food: "spinach", grams: 225, words: { en: "9 frozen portions", pt: "9 porções congeladas" } },
    { food: "pumpkin-seed", grams: 30, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    { food: "sesame-seed", grams: 15, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
  ],
  steps: [
    {
      en: "Cover the textured soy with boiling water for 10 minutes, then drain it and squeeze out the water with a spoon in a sieve.",
      pt: "Cubra a soja texturizada com água a ferver durante 10 minutos, escorra-a e esprema a água com uma colher num passador.",
    },
    {
      en: "Fry it in the olive oil over high heat for 5 minutes until browned, then add the smoked paprika, soy sauce and salt and cook 1 more minute.",
      pt: "Salteie-a no azeite em lume forte durante 5 minutos até alourar, junte o pimentão-doce fumado, o molho de soja e o sal e cozinhe mais 1 minuto.",
    },
    {
      en: "Push it to one side, add the frozen vegetables and spinach, cover and cook 5 minutes; stir it all together.",
      pt: "Afaste-a para um lado, junte os legumes e os espinafres congelados, tape e cozinhe 5 minutos; misture tudo.",
    },
    {
      en: "Divide the rice and the soy mixture into three boxes and top each with the seeds.",
      pt: "Divida o arroz e a mistura de soja por três caixas e cubra cada uma com as sementes.",
    },
  ],
  why: {
    en: "The cheapest protein in the shopping (about 40 g a bowl), rich in lysine and iron, with fiber, folate and magnesium.",
    pt: "A proteína mais barata das compras (cerca de 40 g por taça), rica em lisina e ferro, com fibra, folato e magnésio.",
  },
  tips: [
    {
      en: "Squeezing the soaked soy well is what lets it brown instead of steaming.",
      pt: "Espremer bem a soja demolhada é o que a deixa alourar em vez de cozer ao vapor.",
    },
    {
      en: "Finish each bowl with lemon juice: its vitamin C helps you absorb the soy's iron.",
      pt: "Termine cada taça com sumo de limão: a vitamina C ajuda a absorver o ferro da soja.",
    },
  ],
  keepsDays: 3,
};
