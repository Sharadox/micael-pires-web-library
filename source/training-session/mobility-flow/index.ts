import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * Tuesday's mobility flow after Pull A: two slow rounds through the spine, hips, shoulders, neck and wrists.
 *
 * @example
 * MOBILITY_FLOW.blocks[0]?.format; // "circuit"
 */
export const MOBILITY_FLOW: Session<TrainingLocale> = {
  identifier: "mobility-flow",
  kind: "mobility",
  title: { en: "Mobility Flow", pt: "Sequência de Mobilidade" },
  description: {
    en: "Twenty unhurried minutes that move every big joint through its full range: the work that keeps you able to squat, reach and turn as the years go by, and undoes hours of sitting.",
    pt: "Vinte minutos sem pressa a mexer cada articulação grande em toda a sua amplitude: o trabalho que te mantém capaz de agachar, alcançar e rodar com o passar dos anos, e que desfaz horas sentado.",
  },
  startsAt: "05:45",
  minutes: 20,
  blocks: [
    {
      identifier: "flow",
      title: { en: "Flow", pt: "Sequência" },
      description: {
        en: "Two rounds, one exercise after the other, breathing slowly. Move to where you feel a gentle stretch and no further.",
        pt: "Duas voltas, um exercício a seguir ao outro, a respirar devagar. Vai até sentires um alongamento suave e não mais.",
      },
      format: "circuit",
      items: [
        { exercise: "cat-cow", dose: { sets: 2, amount: 8, rest: 0 } },
        { exercise: "worlds-greatest-stretch", dose: { sets: 2, amount: 4, rest: 0 } },
        { exercise: "hip-switch", dose: { sets: 2, amount: 8, rest: 0 } },
        { exercise: "open-book-rotation", dose: { sets: 2, amount: 6, rest: 0 } },
        { exercise: "downward-dog", dose: { sets: 2, amount: 30, rest: 0 } },
        { exercise: "childs-pose", dose: { sets: 2, amount: 45, rest: 0 } },
        { exercise: "neck-mobility", dose: { sets: 2, amount: 30, rest: 0 } },
        { exercise: "wrist-mobility", dose: { sets: 2, amount: 30, rest: 30 } },
      ],
    },
  ],
};
