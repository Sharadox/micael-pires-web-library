import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

const SHINS = { lower: -90, foot: -90 } as const;

/**
 * The Nordic hamstring curl: kneeling with the feet anchored, lean forward as slowly as you can. A far harder
 * version for later: the strongest bodyweight hamstring exercise.
 *
 * @example
 * NORDIC_HAMSTRING_CURL.harder.length; // 1
 */
export const NORDIC_HAMSTRING_CURL: TrainingExercise = {
  identifier: "nordic-hamstring-curl",
  title: { en: "Nordic Hamstring Curl", pt: "Flexão Nórdica de Isquiotibiais" },
  description: {
    en: "Kneeling on a padded floor with your heels hooked under a heavy sofa, you lower your straight body forward as slowly as you can and catch yourself with your hands. A far harder version for when the sliding leg curl is easy: it loads the hamstrings while they lengthen, which is known to protect them from strains in sprinting and kicking.",
    pt: "De joelhos num chão almofadado, com os calcanhares presos debaixo de um sofá pesado, desces o corpo direito para a frente o mais devagar possível e amparas-te com as mãos. Uma versão muito mais difícil para quando a flexão de pernas a deslizar estiver fácil: carrega os isquiotibiais enquanto se alongam, o que os protege de distensões em sprints e pontapés.",
  },
  category: "legs",
  qualities: ["strength", "muscle-growth"],
  muscles: { primary: ["hamstrings"], secondary: ["glutes", "calves", "lower-back"] },
  equipment: ["floor", "towel"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Kneel on a folded towel or cushion and hook your heels under a heavy sofa, or have someone hold your ankles.",
      pt: "Ajoelha-te numa toalha dobrada ou numa almofada e prende os calcanhares debaixo de um sofá pesado, ou pede a alguém que te segure os tornozelos.",
    },
    {
      en: "Straighten your body from knees to head, squeeze your glutes and hold your hands in front of your chest, ready to catch.",
      pt: "Põe o corpo direito dos joelhos à cabeça, contrai os glúteos e mantém as mãos à frente do peito, prontas para te amparar.",
    },
    {
      en: "Lean forward from the knees as slowly as you can, keeping the hips straight, resisting with the back of your thighs.",
      pt: "Inclina-te para a frente a partir dos joelhos o mais devagar possível, com a anca direita, a travar com a parte de trás das coxas.",
    },
    {
      en: "When you can't hold any longer, catch yourself softly with your hands and push back up to kneeling.",
      pt: "Quando já não conseguires aguentar, ampara-te suavemente com as mãos e empurra para voltares a ficar de joelhos.",
    },
  ],
  mistakes: [
    {
      en: "Bending at the hips to stay up: keep one straight line from knees to head; lower less far if needed.",
      pt: "Dobrar pela anca para aguentar: mantém uma linha reta dos joelhos à cabeça; desce menos se for preciso.",
    },
    {
      en: "Dropping fast after the first few centimeters: aim for three to five slow seconds of lowering, however short the range.",
      pt: "Cair depressa depois dos primeiros centímetros: procura três a cinco segundos lentos de descida, mesmo que a amplitude seja curta.",
    },
    {
      en: "Kneeling on a hard floor: always pad the knees with a folded towel or cushion.",
      pt: "Ajoelhar num chão duro: protege sempre os joelhos com uma toalha dobrada ou uma almofada.",
    },
  ],
  breathing: {
    en: "Breathe in before you lean, breathe out slowly while you lower.",
    pt: "Inspira antes de inclinar e expira devagar enquanto desces.",
  },
  easier: [{ exercise: "sliding-leg-curl" }],
  harder: [
    {
      text: {
        en: "Lower further and more slowly, then use less push from the hands to come back up.",
        pt: "Desce mais e mais devagar e depois usa menos impulso das mãos para voltar a subir.",
      },
    },
  ],
  kneeNote: {
    en: "Kneeling puts pressure on the kneecaps: always pad them, and skip this exercise while kneeling hurts. Start with very few repetitions; the soreness afterwards is strong. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "Ajoelhar faz pressão nas rótulas: protege-as sempre e não faças este exercício enquanto ajoelhar doer. Começa com muito poucas repetições; a dor muscular nos dias seguintes é forte. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 5,
    props: [{ kind: "floor" }],
    highlight: ["near-knee", "hip"],
    poses: [
      {
        hip: { x: 40, y: 71 },
        torso: 180,
        head: 180,
        arm: { near: { upper: 20, lower: 160 }, far: { upper: 20, lower: 160 } },
        leg: { near: { upper: 0, ...SHINS }, far: { upper: 0, ...SHINS } },
      },
      {
        hip: { x: 54.74, y: 78.68 },
        torso: 125,
        head: 125,
        arm: { near: { upper: 60, lower: 40 }, far: { upper: 60, lower: 40 } },
        leg: { near: { upper: -55, ...SHINS }, far: { upper: -55, ...SHINS } },
      },
    ],
  },
  sources: ["lauersen-2014", "schoenfeld-2017"],
};
