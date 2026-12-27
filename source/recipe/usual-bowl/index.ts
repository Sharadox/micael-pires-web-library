import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * The Usual Bowl: an Easy recipe for lunch, dinner (1 serving, 8 minutes of work).
 *
 * @example
 * import { USUAL_BOWL_RECIPE } from "@sharadox/micael-pires-web-library/recipe/usual-bowl";
 * USUAL_BOWL_RECIPE.minutes.active; // 8
 */
export const USUAL_BOWL_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "usual-bowl",
  title: {
    en: "The Usual Bowl",
    pt: "A Taça de Sempre",
  },
  description: {
    en: "Your everyday meal, made complete: whole rice, tofu, black beans, the mixed vegetables and spinach, with pumpkin and sesame seeds, olive oil and lemon. Ready in eight minutes from the batch in the fridge.",
    pt: "A sua refeição de todos os dias, completa: arroz integral, tofu, feijão preto, a mistura de legumes e espinafres, com sementes de abóbora e sésamo, azeite e limão. Pronta em oito minutos com o lote do frigorífico.",
  },
  style: "easy",
  slots: ["lunch", "dinner"],
  picture: {
    kind: "drawing",
    source: "usual-bowl",
    alternative: {
      en: "A drawing of a bowl of rice with tofu cubes, beans, vegetables and seeds.",
      pt: "Um desenho de uma taça de arroz com cubos de tofu, feijão, legumes e sementes.",
    },
  },
  servings: 1,
  minutes: { active: 8, waiting: 5 },
  ingredients: [
    { food: "brown-rice", grams: 220, words: { en: "1⅔ cups cooked (75 g dry)", pt: "1⅔ chávenas cozido (75 g cru)" } },
    { food: "firm-tofu", grams: 150, words: { en: "Half a block, in cubes", pt: "Meio bloco, aos cubos" } },
    {
      food: "black-beans",
      grams: 100,
      words: { en: "A third of a can, drained and rinsed", pt: "Um terço de lata, escorrido e passado por água" },
    },
    { food: "mixed-vegetables", grams: 150, words: { en: "A big handful", pt: "Uma mão-cheia grande" } },
    { food: "spinach", grams: 75, words: { en: "3 frozen portions", pt: "3 porções congeladas" } },
    { food: "pumpkin-seed", grams: 10, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "sesame-seed", grams: 5, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "olive-oil", grams: 5, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    {
      food: "iodized-salt",
      grams: 2.5,
      words: { en: "2 good pinches (about half a teaspoon)", pt: "2 boas pitadas (cerca de meia colher de chá)" },
    },
    { food: "lemon", grams: 10, words: { en: "A squeeze of lemon", pt: "Um pouco de sumo de limão" } },
  ],
  steps: [
    {
      en: "Put the frozen vegetables and spinach in a pan with 3 tablespoons of water, cover and cook 5 minutes over medium heat (or 4 minutes in the microwave).",
      pt: "Ponha os legumes congelados e os espinafres num tacho com 3 colheres de sopa de água, tape e cozinhe 5 minutos em lume médio (ou 4 minutos no micro-ondas).",
    },
    {
      en: "Add the cooked rice, tofu cubes and rinsed beans and heat 2 more minutes, stirring.",
      pt: "Junte o arroz cozido, os cubos de tofu e o feijão passado por água e aqueça mais 2 minutos, mexendo.",
    },
    {
      en: "Tip it into a bowl, season with the salt, olive oil and lemon, and scatter the seeds on top.",
      pt: "Passe para uma taça, tempere com o sal, o azeite e o limão e espalhe as sementes por cima.",
    },
  ],
  why: {
    en: "The habit you already have, balanced: complete protein from tofu and beans (about 45 g), three-quarters of the day's calcium and iron, fiber, zinc from the seeds, and the iodine of the day's salt.",
    pt: "O hábito que já tem, equilibrado: proteína completa do tofu e do feijão (cerca de 45 g), três quartos do cálcio e do ferro do dia, fibra, zinco das sementes, e o iodo do sal do dia.",
  },
  tips: [
    {
      en: "Sunday batch: cook 450 g of dry whole rice (about 1.3 kg cooked) for the week's bowls and keep it in portions: 3 days in the fridge, the rest frozen.",
      pt: "Lote de domingo: coza 450 g de arroz integral cru (cerca de 1,3 kg cozido) para as taças da semana e guarde-o em porções: 3 dias no frigorífico, o resto congelado.",
    },
    {
      en: "Change one thing a day to keep it interesting: chickpeas instead of beans, textured soy instead of tofu, a red pepper, or a tahini and lemon sauce.",
      pt: "Mude uma coisa por dia para não cansar: grão em vez de feijão, soja texturizada em vez de tofu, um pimento vermelho, ou um molho de tahini e limão.",
    },
    {
      en: "Leave the tea or coffee for an hour after this meal: it blocks some of the iron.",
      pt: "Deixe o chá ou o café para uma hora depois desta refeição: bloqueia parte do ferro.",
    },
  ],
  keepsDays: 3,
};
