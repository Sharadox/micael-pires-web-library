import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The warm-up of the leg days (about 7 minutes): the body warm, then ankle, knee and hip care, and the glutes
 * and trunk switched on so they share the work with the knees.
 *
 * @example
 * LOWER_BODY_WARM_UP.items.map((item) => item.exercise);
 */
export const LOWER_BODY_WARM_UP: Block<TrainingLocale> = {
  identifier: "warm-up",
  title: { en: "Warm-Up", pt: "Aquecimento" },
  description: {
    en: "About 7 minutes: warm up, move the ankles, knees and hips through easy ranges, and wake the glutes, which take load off the knees in every leg exercise.",
    pt: "Cerca de 7 minutos: aquece, mexe tornozelos, joelhos e ancas em amplitudes fáceis e acorda os glúteos, que tiram carga aos joelhos em todos os exercícios de pernas.",
  },
  format: "straight",
  items: [
    { exercise: "marching", dose: { sets: 1, amount: 60, rest: 0 } },
    { exercise: "leg-swing", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "hip-circle", dose: { sets: 1, amount: 6, rest: 0 } },
    { exercise: "ankle-rock", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "clamshell", dose: { sets: 1, amount: 12, rest: 0 } },
    {
      exercise: "bird-dog",
      dose: { sets: 1, amount: 6, rest: 0 },
      note: {
        en: "Slow, with a one-second hold at full reach: this switches on the trunk and glutes, it is not a set.",
        pt: "Lento, com um segundo parado na extensão máxima: isto ativa o tronco e os glúteos, não é uma série.",
      },
    },
  ],
};
