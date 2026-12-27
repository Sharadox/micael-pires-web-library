import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The cool-down of the leg days (about 6 minutes): the front of the hip and thigh, the hamstrings, the hips and the
 * ankles, held long enough to count as flexibility work (30 seconds or more).
 *
 * @example
 * LOWER_BODY_COOL_DOWN.items.length; // 4
 */
export const LOWER_BODY_COOL_DOWN: Block<TrainingLocale> = {
  identifier: "cool-down",
  title: { en: "Cool-Down", pt: "Retorno à Calma" },
  description: {
    en: "About 6 minutes for the hips, thighs and ankles. Tight front thighs and hips pull on the kneecap, so these stretches are knee care too.",
    pt: "Cerca de 6 minutos para ancas, coxas e tornozelos. Coxas e ancas presas puxam pela rótula, por isso estes alongamentos também cuidam dos joelhos.",
  },
  format: "straight",
  items: [
    {
      exercise: "couch-stretch",
      dose: { sets: 1, amount: 45, rest: 0 },
      note: {
        en: "A folded towel under the knee, and only as far back as feels comfortable.",
        pt: "Uma toalha dobrada debaixo do joelho, e só até onde for confortável.",
      },
    },
    { exercise: "hamstring-floss", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "hip-switch", dose: { sets: 1, amount: 8, rest: 0 } },
    { exercise: "knee-to-wall", dose: { sets: 1, amount: 10, rest: 0 } },
  ],
};
