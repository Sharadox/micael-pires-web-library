import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Tofu Scramble with Spinach and Crispy Potatoes: a Special recipe for breakfast-after-training (2 servings, 25 minutes of work).
 *
 * @example
 * import { TOFU_SCRAMBLE_POTATOES_RECIPE } from "@sharadox/micael-pires-web-library/recipe/tofu-scramble-potatoes";
 * TOFU_SCRAMBLE_POTATOES_RECIPE.minutes.active; // 25
 */
export const TOFU_SCRAMBLE_POTATOES_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "tofu-scramble-potatoes",
  title: {
    en: "Tofu Scramble with Spinach and Crispy Potatoes",
    pt: "Tofu Mexido com Espinafres e Batatas Estaladiças",
  },
  description: {
    en: "A weekend breakfast: tofu crumbled and golden with turmeric and nutritional yeast, spinach, red pepper and pan-crisped potatoes, with a glass of soy drink.",
    pt: "Um pequeno-almoço de fim de semana: tofu esfarelado e dourado com curcuma e levedura nutricional, espinafres, pimento vermelho e batatas estaladiças na frigideira, com um copo de bebida de soja.",
  },
  style: "special",
  slots: ["breakfast-after-training"],
  picture: {
    kind: "drawing",
    source: "tofu-scramble-potatoes",
    alternative: {
      en: "A drawing of a plate of scrambled tofu with potato chunks.",
      pt: "Um desenho de um prato de tofu mexido com pedaços de batata.",
    },
  },
  servings: 2,
  minutes: { active: 25, waiting: 15 },
  ingredients: [
    {
      food: "potato",
      grams: 600,
      words: {
        en: "3 medium potatoes, boiled (the day before is best)",
        pt: "3 batatas médias, cozidas (de véspera é o ideal)",
      },
    },
    { food: "olive-oil", grams: 20, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
    { food: "firm-tofu", grams: 300, words: { en: "1 block (300 g)", pt: "1 bloco (300 g)" } },
    { food: "turmeric", grams: 1.5, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
    { food: "nutritional-yeast", grams: 10, words: { en: "2 heaped tablespoons", pt: "2 colheres de sopa cheias" } },
    { food: "red-pepper", grams: 150, words: { en: "1 red pepper, in strips", pt: "1 pimento vermelho, às tiras" } },
    { food: "spinach", grams: 150, words: { en: "6 frozen portions", pt: "6 porções congeladas" } },
    { food: "iodized-salt", grams: 2, words: { en: "2 pinches", pt: "2 pitadas" } },
    { food: "soy-drink", grams: 500, words: { en: "2 glasses, to drink", pt: "2 copos, para beber" } },
  ],
  steps: [
    {
      en: "Cut the boiled potatoes in chunks and fry them in half the olive oil over medium-high heat for 10–12 minutes, turning, until crisp. Keep them warm on a plate.",
      pt: "Corte as batatas cozidas em pedaços e frite-as em metade do azeite em lume médio-alto durante 10–12 minutos, virando, até estarem estaladiças. Mantenha-as quentes num prato.",
    },
    {
      en: "In the same pan, cook the pepper in the rest of the oil for 3 minutes, then crumble in the tofu with your hands.",
      pt: "Na mesma frigideira, salteie o pimento no resto do azeite durante 3 minutos e esfarele o tofu lá para dentro com as mãos.",
    },
    {
      en: "Add the turmeric, salt and the frozen spinach; cook 5 minutes, stirring, until the spinach is hot and the liquid gone.",
      pt: "Junte a curcuma, o sal e os espinafres congelados; cozinhe 5 minutos, mexendo, até os espinafres estarem quentes e o líquido evaporar.",
    },
    {
      en: "Take it off the heat, stir in the nutritional yeast and serve with the potatoes and a glass of soy drink each.",
      pt: "Retire do lume, junte a levedura nutricional e sirva com as batatas e um copo de bebida de soja para cada um.",
    },
  ],
  why: {
    en: "About 40 g of protein and more than half the day's calcium in one plate, with the pepper's vitamin C helping the iron of tofu and spinach.",
    pt: "Cerca de 40 g de proteína e mais de metade do cálcio do dia num só prato, com a vitamina C do pimento a ajudar o ferro do tofu e dos espinafres.",
  },
  tips: [
    {
      en: "Boil the potatoes with the Sunday batch: cold boiled potatoes crisp best.",
      pt: "Coza as batatas com o lote de domingo: as batatas cozidas frias ficam mais estaladiças.",
    },
    {
      en: "A pinch of black salt (kala namak), if you find it, gives the scramble an egg-like taste.",
      pt: "Uma pitada de sal negro (kala namak), se o encontrar, dá ao tofu mexido um sabor a ovo.",
    },
    {
      en: "The second serving keeps 3 days: reheat it in the pan.",
      pt: "A segunda dose dura 3 dias: reaqueça-a na frigideira.",
    },
  ],
  keepsDays: 3,
};
