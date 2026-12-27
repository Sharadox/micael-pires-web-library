import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Chocolate Overnight Oats: an Easy recipe for breakfast-after-training (1 serving, 5 minutes of work).
 *
 * @example
 * import { CHOCOLATE_OVERNIGHT_OATS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/chocolate-overnight-oats";
 * CHOCOLATE_OVERNIGHT_OATS_RECIPE.minutes.active; // 5
 */
export const CHOCOLATE_OVERNIGHT_OATS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "chocolate-overnight-oats",
  title: {
    en: "Chocolate Overnight Oats",
    pt: "Papas de Aveia da Véspera de Chocolate",
  },
  description: {
    en: "The overnight oats as dessert: pure cacao, banana and peanut butter, with chia and flax for the omega-3.",
    pt: "As papas da véspera como sobremesa: cacau puro, banana e manteiga de amendoim, com chia e linhaça pelo ómega-3.",
  },
  style: "easy",
  slots: ["breakfast-after-training"],
  picture: {
    kind: "drawing",
    source: "chocolate-overnight-oats",
    alternative: {
      en: "A drawing of a jar of chocolate oats with banana slices on top.",
      pt: "Um desenho de um frasco de aveia de chocolate com rodelas de banana por cima.",
    },
  },
  servings: 1,
  minutes: { active: 5, waiting: 480 },
  ingredients: [
    { food: "oats", grams: 100, words: { en: "1 heaped cup", pt: "1 chávena bem cheia" } },
    { food: "soy-drink", grams: 300, words: { en: "A glass and a bit (300 ml)", pt: "Um copo e pouco (300 ml)" } },
    { food: "cacao-powder", grams: 10, words: { en: "2 heaped teaspoons", pt: "2 colheres de chá cheias" } },
    {
      food: "banana",
      grams: 120,
      words: {
        en: "1 banana, half mashed in, half sliced on top",
        pt: "1 banana, metade esmagada lá dentro, metade às rodelas por cima",
      },
    },
    { food: "peanut-butter", grams: 16, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "chia-seed", grams: 12, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "flax-seed", grams: 10, words: { en: "1 tablespoon, ground", pt: "1 colher de sopa, moída" } },
    { food: "iodized-salt", grams: 0.5, words: { en: "A small pinch", pt: "Uma pitada pequena" } },
  ],
  steps: [
    {
      en: "The evening before, mash half the banana in a jar and stir in the cacao, salt and a little soy drink until smooth.",
      pt: "Na véspera, esmague metade da banana num frasco e junte o cacau, o sal e um pouco de bebida de soja até ficar liso.",
    },
    {
      en: "Add the oats, chia, flax and the rest of the soy drink, stir, close and refrigerate overnight.",
      pt: "Junte a aveia, a chia, a linhaça e o resto da bebida de soja, mexa, feche e leve ao frigorífico durante a noite.",
    },
    {
      en: "After training, top with the sliced banana and the peanut butter.",
      pt: "Depois do treino, cubra com a banana às rodelas e a manteiga de amendoim.",
    },
  ],
  why: {
    en: "Same recovery as the kiwi version, with more energy for run days, and cacao's iron and magnesium instead of sugar.",
    pt: "A mesma recuperação da versão com kiwi, com mais energia para os dias de corrida, e o ferro e o magnésio do cacau em vez de açúcar.",
  },
  tips: [
    {
      en: "Have a kiwi or a mandarin on the side: their vitamin C helps you absorb the iron of the oats and cacao.",
      pt: "Coma um kiwi ou uma tangerina ao lado: a vitamina C ajuda a absorver o ferro da aveia e do cacau.",
    },
    {
      en: "Whisk the cacao with a little liquid first, or it stays in dry lumps.",
      pt: "Desfaça o cacau primeiro num pouco de líquido, ou fica em grumos secos.",
    },
  ],
  keepsDays: 3,
};
