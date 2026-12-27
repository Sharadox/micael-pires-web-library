import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Banana Oat Cookies: a Special recipe for before-training, afternoon-snack (6 servings, 10 minutes of work).
 *
 * @example
 * import { BANANA_OAT_COOKIES_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-oat-cookies";
 * BANANA_OAT_COOKIES_RECIPE.minutes.active; // 10
 */
export const BANANA_OAT_COOKIES_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "banana-oat-cookies",
  title: {
    en: "Banana Oat Cookies",
    pt: "Bolachas de Banana e Aveia",
  },
  description: {
    en: "Soft baked cookies of banana, oats, peanut butter, chia and a little cacao, sweetened only by the fruit.",
    pt: "Bolachas macias de forno, de banana, aveia, manteiga de amendoim, chia e um pouco de cacau, adoçadas só pela fruta.",
  },
  style: "special",
  slots: ["before-training", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "banana-oat-cookies",
    alternative: {
      en: "A drawing of a baking tray of round oat cookies.",
      pt: "Um desenho de um tabuleiro de bolachas redondas de aveia.",
    },
  },
  servings: 6,
  minutes: { active: 10, waiting: 18 },
  ingredients: [
    { food: "banana", grams: 360, words: { en: "3 ripe bananas", pt: "3 bananas maduras" } },
    { food: "oats", grams: 200, words: { en: "2¼ cups", pt: "2¼ chávenas" } },
    { food: "peanut-butter", grams: 64, words: { en: "4 tablespoons", pt: "4 colheres de sopa" } },
    { food: "chia-seed", grams: 24, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "cacao-powder", grams: 15, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
  ],
  steps: [
    {
      en: "Heat the oven to 180 °C and line a tray with baking paper.",
      pt: "Aqueça o forno a 180 °C e forre um tabuleiro com papel vegetal.",
    },
    {
      en: "Mash the bananas with a fork, then stir in the peanut butter, chia, cacao and oats; leave it 5 minutes so the chia thickens it.",
      pt: "Esmague as bananas com um garfo e junte a manteiga de amendoim, a chia, o cacau e a aveia; deixe repousar 5 minutos para a chia engrossar a massa.",
    },
    {
      en: "Spoon 12 heaps onto the tray and flatten each with the back of a spoon.",
      pt: "Ponha 12 montinhos no tabuleiro e espalme cada um com as costas de uma colher.",
    },
    {
      en: "Bake 15–18 minutes, until firm at the edges, and cool on the tray.",
      pt: "Leve ao forno 15–18 minutos, até estarem firmes nas bordas, e deixe arrefecer no tabuleiro.",
    },
  ],
  why: {
    en: "Two cookies give the same easy fuel as a banana, with more staying power for long sessions, and nothing artificial.",
    pt: "Duas bolachas dão o mesmo combustível fácil de uma banana, com mais duração para os treinos longos, e nada artificial.",
  },
  tips: [
    {
      en: "The riper (more spotted) the bananas, the sweeter the cookies.",
      pt: "Quanto mais maduras (mais pintadas) as bananas, mais doces as bolachas.",
    },
    {
      en: "Keep them in a closed box for 5 days, or freeze them.",
      pt: "Guarde-as numa caixa fechada 5 dias, ou congele-as.",
    },
  ],
  keepsDays: 5,
};
