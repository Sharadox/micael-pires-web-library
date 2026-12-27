import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Roasted Sweet Potato and Black Bean Bowl: a Special recipe for lunch (2 servings, 15 minutes of work).
 *
 * @example
 * import { BLACK_BEAN_SWEET_POTATO_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/black-bean-sweet-potato-bowl";
 * BLACK_BEAN_SWEET_POTATO_BOWL_RECIPE.minutes.active; // 15
 */
export const BLACK_BEAN_SWEET_POTATO_BOWL_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "black-bean-sweet-potato-bowl",
  title: {
    en: "Roasted Sweet Potato and Black Bean Bowl",
    pt: "Taça de Batata-Doce Assada e Feijão Preto",
  },
  description: {
    en: "Sweet potato and red pepper roasted with cumin and smoked paprika, black beans, rice and wilted spinach, under a lemon and tahini sauce.",
    pt: "Batata-doce e pimento vermelho assados com cominhos e pimentão-doce fumado, feijão preto, arroz e espinafres salteados, com um molho de tahini e limão por cima.",
  },
  style: "special",
  slots: ["lunch"],
  picture: {
    kind: "drawing",
    source: "black-bean-sweet-potato-bowl",
    alternative: {
      en: "A drawing of a bowl of sweet potato cubes, beans and a drizzle of sauce.",
      pt: "Um desenho de uma taça de cubos de batata-doce, feijão e um fio de molho.",
    },
  },
  servings: 2,
  minutes: { active: 15, waiting: 30 },
  ingredients: [
    {
      food: "sweet-potato",
      grams: 600,
      words: { en: "2 large sweet potatoes, in cubes", pt: "2 batatas-doces grandes, aos cubos" },
    },
    { food: "red-pepper", grams: 150, words: { en: "1 red pepper, in strips", pt: "1 pimento vermelho, às tiras" } },
    { food: "olive-oil", grams: 20, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
    { food: "cumin", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "smoked-paprika", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "iodized-salt", grams: 3, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
    {
      food: "black-beans",
      grams: 240,
      words: { en: "1 can, drained and rinsed", pt: "1 lata, escorrido e passado por água" },
    },
    {
      food: "brown-rice",
      grams: 300,
      words: { en: "2¼ cups cooked (100 g dry)", pt: "2¼ chávenas cozido (100 g cru)" },
    },
    { food: "spinach", grams: 150, words: { en: "6 frozen portions", pt: "6 porções congeladas" } },
    { food: "tahini", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "lemon", grams: 30, words: { en: "Juice of 1 lemon", pt: "Sumo de 1 limão" } },
    { food: "pumpkin-seed", grams: 20, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
  ],
  steps: [
    {
      en: "Toss the sweet potato and pepper with the olive oil, cumin, smoked paprika and salt, and roast at 210 °C for 30 minutes, turning once.",
      pt: "Envolva a batata-doce e o pimento no azeite, nos cominhos, no pimentão-doce fumado e no sal e asse a 210 °C durante 30 minutos, virando uma vez.",
    },
    {
      en: "Warm the beans, rice and spinach together in a pan with a splash of water for 5 minutes.",
      pt: "Aqueça o feijão, o arroz e os espinafres juntos numa frigideira com um pouco de água durante 5 minutos.",
    },
    {
      en: "Whisk the tahini with the lemon juice and 2–3 tablespoons of water into a pourable sauce.",
      pt: "Bata o tahini com o sumo de limão e 2–3 colheres de sopa de água até ficar um molho que escorre.",
    },
    {
      en: "Fill two bowls with the beans and rice, the roasted vegetables, the sauce and the pumpkin seeds.",
      pt: "Encha duas taças com o feijão e o arroz, os legumes assados, o molho e as sementes de abóbora.",
    },
  ],
  why: {
    en: "More than the day's vitamin A, vitamin C from the pepper beside the beans' iron, and steady energy for the afternoon at work.",
    pt: "Mais do que a vitamina A do dia, vitamina C do pimento ao lado do ferro do feijão, e energia estável para a tarde de trabalho.",
  },
  tips: [
    {
      en: "Roast a double tray of sweet potato on Sunday: it reheats well for 3 days.",
      pt: "Asse um tabuleiro duplo de batata-doce ao domingo: reaquece bem durante 3 dias.",
    },
    {
      en: "If the tahini sauce seizes up when you add lemon, keep whisking in water: it turns smooth again.",
      pt: "Se o molho de tahini engrossar de repente ao juntar o limão, continue a juntar água a bater: volta a ficar liso.",
    },
  ],
  keepsDays: 3,
};
