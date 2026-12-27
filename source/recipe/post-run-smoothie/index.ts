import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Post-Run Chocolate Smoothie: an Easy recipe for breakfast-after-training, morning-snack (1 serving, 5 minutes of work).
 *
 * @example
 * import { POST_RUN_SMOOTHIE_RECIPE } from "@sharadox/micael-pires-web-library/recipe/post-run-smoothie";
 * POST_RUN_SMOOTHIE_RECIPE.minutes.active; // 5
 */
export const POST_RUN_SMOOTHIE_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "post-run-smoothie",
  title: {
    en: "Post-Run Chocolate Smoothie",
    pt: "Batido de Chocolate Pós-Corrida",
  },
  description: {
    en: "Banana, fortified soy drink, oats, cacao, ground flax, peanut butter and frozen berries, blended in one minute: drinkable recovery when you are not hungry yet after a run.",
    pt: "Banana, bebida de soja enriquecida, aveia, cacau, linhaça moída, manteiga de amendoim e frutos vermelhos congelados, batidos num minuto: uma recuperação para beber quando ainda não tem fome depois de correr.",
  },
  style: "easy",
  slots: ["breakfast-after-training", "morning-snack"],
  picture: {
    kind: "drawing",
    source: "post-run-smoothie",
    alternative: {
      en: "A drawing of a tall glass of smoothie with a straw.",
      pt: "Um desenho de um copo alto de batido com uma palhinha.",
    },
  },
  servings: 1,
  minutes: { active: 5, waiting: 0 },
  ingredients: [
    {
      food: "banana",
      grams: 120,
      words: { en: "1 banana (frozen in slices is best)", pt: "1 banana (congelada às rodelas é o ideal)" },
    },
    { food: "soy-drink", grams: 300, words: { en: "A glass and a bit (300 ml)", pt: "Um copo e pouco (300 ml)" } },
    { food: "oats", grams: 50, words: { en: "5 tablespoons", pt: "5 colheres de sopa" } },
    { food: "cacao-powder", grams: 5, words: { en: "1 heaped teaspoon", pt: "1 colher de chá cheia" } },
    { food: "flax-seed", grams: 10, words: { en: "1 tablespoon, ground", pt: "1 colher de sopa, moída" } },
    { food: "peanut-butter", grams: 16, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "frozen-berries", grams: 80, words: { en: "A handful", pt: "Uma mão-cheia" } },
  ],
  steps: [
    {
      en: "Put everything in the blender, soy drink first so the blades turn freely.",
      pt: "Ponha tudo na liquidificadora, a bebida de soja primeiro para as lâminas rodarem livremente.",
    },
    {
      en: "Blend for a minute until completely smooth.",
      pt: "Bata durante um minuto até ficar completamente liso.",
    },
    {
      en: "Drink it within 30 minutes of finishing the run, and rinse the blender at once (dried oats set like glue).",
      pt: "Beba nos 30 minutos a seguir à corrida e passe logo a liquidificadora por água (a aveia seca agarra-se como cola).",
    },
  ],
  why: {
    en: "Fluid, carbohydrate and about 25 g of protein at once, easy to get down when a hard run leaves you without appetite; the berries' vitamin C helps the iron.",
    pt: "Líquido, hidratos de carbono e cerca de 25 g de proteína de uma vez, fácil de beber quando uma corrida dura deixa sem apetite; a vitamina C dos frutos vermelhos ajuda o ferro.",
  },
  tips: [
    {
      en: "Freeze ripe bananas in slices: the smoothie comes out cold and thick without ice.",
      pt: "Congele bananas maduras às rodelas: o batido fica frio e espesso sem gelo.",
    },
    {
      en: "As a morning snack, it replaces the trail mix on long run days.",
      pt: "Como lanche da manhã, substitui a mistura de sementes nos dias de corrida longa.",
    },
  ],
};
