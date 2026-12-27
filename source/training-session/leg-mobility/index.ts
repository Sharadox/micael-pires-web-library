import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * Wednesday's mobility after Legs A: longer holds for the hips, thighs, ankles and shoulders.
 *
 * @example
 * LEG_MOBILITY.minutes; // 15
 */
export const LEG_MOBILITY: Session<TrainingLocale> = {
  identifier: "leg-mobility",
  kind: "mobility",
  title: { en: "Hips and Ankles Mobility", pt: "Mobilidade de Ancas e Tornozelos" },
  description: {
    en: "Fifteen minutes of longer holds while the legs are warm: the front of the hips, the hamstrings, the ankles and a deep squat. Mobile hips and ankles let the knees track straight in every squat and running step.",
    pt: "Quinze minutos de posições mais longas com as pernas quentes: a frente das ancas, os isquiotibiais, os tornozelos e um agachamento profundo. Ancas e tornozelos com mobilidade deixam os joelhos alinhados em cada agachamento e em cada passada.",
  },
  startsAt: "05:45",
  minutes: 15,
  blocks: [
    {
      identifier: "flow",
      title: { en: "Holds", pt: "Posições" },
      description: {
        en: "Two rounds. Hold each stretch for the time shown, breathing out slowly to sink a little deeper, never into pain.",
        pt: "Duas voltas. Mantém cada alongamento o tempo indicado, a expirar devagar para descer um pouco mais, nunca até à dor.",
      },
      format: "circuit",
      items: [
        { exercise: "couch-stretch", dose: { sets: 2, amount: 45, rest: 0 } },
        { exercise: "knee-to-wall", dose: { sets: 2, amount: 10, rest: 0 } },
        { exercise: "hamstring-floss", dose: { sets: 2, amount: 10, rest: 0 } },
        {
          exercise: "supported-deep-squat",
          dose: { sets: 2, amount: 45, rest: 0 },
          note: {
            en: "Holding the table, only as deep as the knees are comfortable.",
            pt: "Agarrado à mesa, só até onde os joelhos estiverem confortáveis.",
          },
        },
        { exercise: "towel-shoulder-dislocate", dose: { sets: 2, amount: 10, rest: 30 } },
      ],
    },
  ],
};
