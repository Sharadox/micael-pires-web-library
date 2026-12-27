import type { NutritionGuidance } from "@sharadox/micael-pires-web-library/nutrition-guidance/type";

/**
 * The short texts the application shows beside the nutrition plan, in English and European Portuguese: how the
 * choices work, the Sunday batch, the iron habits, and honest words on what food alone leaves short.
 *
 * @example
 * import { NUTRITION_GUIDANCE } from "@sharadox/micael-pires-web-library/nutrition-guidance";
 * NUTRITION_GUIDANCE.map((item) => item.title.pt);
 */
export const NUTRITION_GUIDANCE: readonly NutritionGuidance<"en" | "pt">[] = [
  {
    identifier: "easy-and-special",
    title: { en: "Easy or Special, Every Meal", pt: "Fácil ou Especial, em Cada Refeição" },
    paragraphs: [
      {
        en: "Every meal has Easy choices and Special ones. Easy means under 10 minutes of work, mostly assembling what the Sunday batch already cooked; the first Easy choice is the default, so a day of defaults is a complete day. Special means 20–45 minutes for something tastier, still as healthy, for the days you want it.",
        pt: "Cada refeição tem escolhas Fáceis e Especiais. Fácil quer dizer menos de 10 minutos de trabalho, sobretudo juntar o que o lote de domingo já cozinhou; a primeira escolha Fácil é a habitual, por isso um dia só de escolhas habituais é um dia completo. Especial quer dizer 20–45 minutos para algo mais saboroso, igualmente saudável, para os dias em que lhe apetecer.",
      },
      {
        en: "Mix freely: any Easy or Special choice at any meal keeps the day close to its energy, so you can eat The Usual Bowl every day for years, as you like to, and still have a complete diet.",
        pt: "Misture à vontade: qualquer escolha Fácil ou Especial em qualquer refeição mantém o dia perto da sua energia, por isso pode comer A Taça de Sempre todos os dias durante anos, como gosta, e ter na mesma uma alimentação completa.",
      },
    ],
  },
  {
    identifier: "batch-cooking",
    title: { en: "The Sunday Batch", pt: "O Lote de Domingo" },
    paragraphs: [
      {
        en: "One hour on Sunday covers most Easy meals until Wednesday: cook the week's whole rice, make a pot of red lentil soup, soak and brown a pan of textured soy, mix the trail-mix boxes, grind a week of flax seeds, and set three jars of overnight oats. Do it again, smaller, on Wednesday evening.",
        pt: "Uma hora ao domingo cobre a maior parte das refeições Fáceis até quarta-feira: coza o arroz integral da semana, faça um tacho de sopa de lentilhas vermelhas, demolhe e aloure uma frigideira de soja texturizada, encha as caixinhas da mistura de sementes, moa a linhaça da semana e prepare três frascos de papas de aveia da véspera. Repita, em menor quantidade, na quarta-feira à noite.",
      },
      {
        en: "Cool cooked food quickly (spread it out, then into the fridge within an hour) and keep it 3 days; freeze what you will eat later. Rice in particular must never sit warm for hours.",
        pt: "Arrefeça depressa a comida cozinhada (espalhe-a e leve ao frigorífico em menos de uma hora) e guarde-a 3 dias; congele o que vai comer mais tarde. O arroz, em especial, nunca deve ficar horas morno.",
      },
    ],
  },
  {
    identifier: "iron-and-vitamin-c",
    title: { en: "Iron Likes Vitamin C", pt: "O Ferro Gosta de Vitamina C" },
    paragraphs: [
      {
        en: "Plant iron is absorbed less than meat's, but vitamin C eaten at the same meal can multiply how much you absorb by two to three times. That is why kiwi, mandarin, berries, red pepper, tomato and lemon sit beside the oats, beans, lentils, tofu and seeds in the recipes. The kiwi and mandarin you already buy do this job perfectly.",
        pt: "O ferro das plantas é menos absorvido do que o da carne, mas a vitamina C comida na mesma refeição pode multiplicar por duas a três vezes o que se absorve. É por isso que o kiwi, a tangerina, os frutos vermelhos, o pimento vermelho, o tomate e o limão estão ao lado da aveia, do feijão, das lentilhas, do tofu e das sementes nas receitas. O kiwi e a tangerina que já compra fazem este trabalho na perfeição.",
      },
    ],
  },
  {
    identifier: "tea-and-coffee",
    title: { en: "Tea and Coffee Away from Meals", pt: "Chá e Café Longe das Refeições" },
    paragraphs: [
      {
        en: "Tea and coffee cut iron absorption by half or more when drunk with a meal. Have them at least an hour before or after the iron-rich meals (breakfast, lunch and dinner); between meals they are fine. Cacao has a little of the same effect, which the vitamin C in those recipes makes up for.",
        pt: "O chá e o café reduzem a absorção do ferro para metade ou menos quando bebidos com a refeição. Beba-os pelo menos uma hora antes ou depois das refeições ricas em ferro (pequeno-almoço, almoço e jantar); entre refeições não há problema. O cacau tem um pouco do mesmo efeito, que a vitamina C dessas receitas compensa.",
      },
    ],
  },
  {
    identifier: "beans-soak-and-rinse",
    title: { en: "Rinse the Beans", pt: "Passe o Feijão por Água" },
    paragraphs: [
      {
        en: "Drain canned beans and chickpeas and rinse them under the tap for 10 seconds: it takes away the starchy liquid that causes most of the gas, and some salt. If you ever cook dry beans, soak them overnight and throw the soaking water away. Raise beans slowly if you are not used to them: the gut adapts in two or three weeks.",
        pt: "Escorra o feijão e o grão em lata e passe-os por água da torneira durante 10 segundos: tira o líquido espesso que causa a maior parte dos gases, e algum sal. Se alguma vez cozinhar feijão seco, demolhe-o durante a noite e deite fora a água da demolha. Aumente o feijão aos poucos se não estiver habituado: o intestino adapta-se em duas ou três semanas.",
      },
    ],
  },
  {
    identifier: "ground-flax",
    title: { en: "Why Flax Is Ground", pt: "Porque a Linhaça é Moída" },
    paragraphs: [
      {
        en: "Whole flax seeds have a hard shell that passes through the gut undigested, taking their omega-3 with them. Ground, two tablespoons a day give more than the day's plant omega-3 (ALA). Grind a week's worth at a time in a coffee or spice grinder and keep it in a closed jar in the fridge. Chia needs no grinding.",
        pt: "As sementes de linhaça inteiras têm uma casca dura que atravessa o intestino sem ser digerida, levando o ómega-3 com elas. Moídas, duas colheres de sopa por dia dão mais do que o ómega-3 vegetal (ALA) do dia. Moa a quantidade de uma semana de cada vez num moinho de café ou de especiarias e guarde-a num frasco fechado no frigorífico. A chia não precisa de ser moída.",
      },
    ],
  },
  {
    identifier: "what-food-alone-leaves-short",
    title: { en: "What Food Alone Leaves Short", pt: "O que a Comida Sozinha Não Cobre" },
    paragraphs: [
      {
        en: "This plan gets everything it can from food, as you want. Honestly, a few nutrients are hard to get that way for anyone eating vegan, and the application shows them as information, never as a push: B12 (your doctor's prescription already covers it), vitamin D in winter (the skin makes it in summer sun; from about November to February the sun in Portugal is too low), EPA and DHA (the long-chain omega-3s, found in fish and algae; the body makes some from the plan's ALA), and iodine if your salt is not iodized.",
        pt: "Este plano tira da comida tudo o que consegue, como quer. Honestamente, alguns nutrientes são difíceis de obter assim para qualquer pessoa vegana, e a aplicação mostra-os como informação, nunca como pressão: a B12 (a receita do seu médico já a cobre), a vitamina D no inverno (a pele produ-la com o sol de verão; de novembro a fevereiro, mais ou menos, o sol em Portugal está demasiado baixo), o EPA e o DHA (os ómega-3 de cadeia longa, que existem no peixe e nas algas; o corpo produz algum a partir do ALA do plano), e o iodo se o seu sal não for iodado.",
      },
      {
        en: "Whether any of them needs more than food is your doctor's decision, not this plan's: ask your doctor about a blood test (vitamin D, ferritin, B12, iodine) once a year, ideally at the end of winter.",
        pt: "Se algum deles precisa de mais do que comida é uma decisão do seu médico, não deste plano: fale com o seu médico sobre uma análise ao sangue (vitamina D, ferritina, B12, iodo) uma vez por ano, de preferência no fim do inverno.",
      },
    ],
  },
  {
    identifier: "salt-and-iodine",
    title: { en: "Salt and Iodine", pt: "Sal e Iodo" },
    paragraphs: [
      {
        en: "The plan's iodine comes from about 5 g of iodized salt a day, which is also the most salt the World Health Organization advises. With the sodium canned beans, tomato and soy drink carry, the day reaches about 3 g of sodium, above the WHO's 2 g; daily training loses some of it in sweat. Salt only with iodized salt, rinse the beans, and taste before adding more. If your blood pressure is ever high, your doctor decides how to balance the two.",
        pt: "O iodo do plano vem de cerca de 5 g de sal iodado por dia, que é também o máximo de sal que a Organização Mundial da Saúde aconselha. Com o sódio que o feijão em lata, o tomate e a bebida de soja trazem, o dia chega a cerca de 3 g de sódio, acima dos 2 g da OMS; o treino diário perde parte dele no suor. Salgue só com sal iodado, passe o feijão por água e prove antes de juntar mais. Se alguma vez tiver a tensão alta, é o seu médico quem decide como equilibrar as duas coisas.",
      },
    ],
  },
  {
    identifier: "not-medical-advice",
    title: { en: "Not Medical Advice", pt: "Não é Aconselhamento Médico" },
    paragraphs: [
      {
        en: "This plan is general information built from food composition tables and published nutrition references, not medical advice. For anything about your health, a condition or a medicine, talk to your doctor or a registered dietitian.",
        pt: "Este plano é informação geral feita a partir de tabelas de composição dos alimentos e de referências de nutrição publicadas, não é aconselhamento médico. Para tudo o que diga respeito à sua saúde, a uma doença ou a um medicamento, fale com o seu médico ou com um nutricionista.",
      },
    ],
  },
];
