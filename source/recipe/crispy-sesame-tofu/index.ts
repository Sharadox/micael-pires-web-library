import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Crispy Sesame Tofu with Rice: a Special recipe for lunch, dinner (2 servings, 20 minutes of work).
 *
 * @example
 * import { CRISPY_SESAME_TOFU_RECIPE } from "@sharadox/micael-pires-web-library/recipe/crispy-sesame-tofu";
 * CRISPY_SESAME_TOFU_RECIPE.minutes.active; // 20
 */
export const CRISPY_SESAME_TOFU_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "crispy-sesame-tofu",
  title: {
    en: "Crispy Sesame Tofu with Rice",
    pt: "Tofu Estaladiço com Sésamo e Arroz",
  },
  description: {
    en: "Tofu pressed, marinated in soy sauce and fresh ginger, rolled in sesame and baked until crisp, over white rice with the mixed vegetables and lemon.",
    pt: "Tofu prensado, marinado em molho de soja e gengibre fresco, envolvido em sésamo e levado ao forno até ficar estaladiço, sobre arroz branco com a mistura de legumes e limão.",
  },
  style: "special",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "crispy-sesame-tofu",
    alternative: {
      en: "A drawing of a bowl of rice with crisp tofu cubes and chopsticks.",
      pt: "Um desenho de uma taça de arroz com cubos de tofu estaladiço e pauzinhos.",
    },
  },
  servings: 2,
  minutes: { active: 20, waiting: 25 },
  ingredients: [
    { food: "firm-tofu", grams: 400, words: { en: "1⅓ blocks", pt: "1⅓ blocos" } },
    { food: "soy-sauce", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "ginger", grams: 10, words: { en: "A thumb of ginger, grated", pt: "Um polegar de gengibre, ralado" } },
    { food: "sesame-seed", grams: 30, words: { en: "3 tablespoons", pt: "3 colheres de sopa" } },
    { food: "olive-oil", grams: 20, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
    {
      food: "white-rice",
      grams: 500,
      words: { en: "3¾ cups cooked (170 g dry)", pt: "3¾ chávenas cozido (170 g cru)" },
    },
    { food: "mixed-vegetables", grams: 300, words: { en: "Two big handfuls", pt: "Duas mãos-cheias grandes" } },
    { food: "iodized-salt", grams: 2, words: { en: "2 pinches, in the rice", pt: "2 pitadas, no arroz" } },
    { food: "lemon", grams: 20, words: { en: "Juice of half a lemon", pt: "Sumo de meio limão" } },
  ],
  steps: [
    {
      en: "Wrap the tofu in a clean towel under a heavy pan for 10 minutes to press the water out, then cut it in 2 cm cubes.",
      pt: "Embrulhe o tofu num pano limpo debaixo de uma frigideira pesada durante 10 minutos para tirar a água e corte-o em cubos de 2 cm.",
    },
    {
      en: "Toss the cubes with the soy sauce, ginger and half the olive oil; leave 10 minutes, then roll them in the sesame.",
      pt: "Envolva os cubos no molho de soja, no gengibre e em metade do azeite; deixe 10 minutos e passe-os pelo sésamo.",
    },
    {
      en: "Bake on baking paper at 210 °C for 25 minutes, turning once, until golden and crisp.",
      pt: "Leve ao forno em papel vegetal a 210 °C durante 25 minutos, virando uma vez, até estarem dourados e estaladiços.",
    },
    {
      en: "Meanwhile steam the vegetables; serve the tofu over the rice and vegetables with the rest of the oil and the lemon.",
      pt: "Entretanto coza os legumes ao vapor; sirva o tofu sobre o arroz e os legumes com o resto do azeite e o limão.",
    },
  ],
  why: {
    en: "The calcium meal of the week (more than half the day's), with about 45 g of protein and sesame's iron and zinc.",
    pt: "A refeição do cálcio da semana (mais de metade do dia), com cerca de 45 g de proteína e o ferro e o zinco do sésamo.",
  },
  tips: [
    {
      en: "Pressing the tofu is what makes it crisp: don't skip it.",
      pt: "Prensar o tofu é o que o torna estaladiço: não salte esse passo.",
    },
    {
      en: "Bake a double tray: cold crispy tofu is a great snack the next day.",
      pt: "Faça um tabuleiro a dobrar: o tofu estaladiço frio é um ótimo lanche no dia seguinte.",
    },
  ],
  keepsDays: 3,
};
