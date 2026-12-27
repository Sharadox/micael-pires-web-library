import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The warm-up of the push and pull days (about 6 minutes): the body warm, the shoulders and wrists moving, and the
 * ankle, knee and hip care every session starts with.
 *
 * @example
 * UPPER_BODY_WARM_UP.items.map((item) => item.exercise);
 */
export const UPPER_BODY_WARM_UP: Block<TrainingLocale> = {
  identifier: "warm-up",
  title: { en: "Warm-Up", pt: "Aquecimento" },
  description: {
    en: "About 6 minutes to raise your temperature and move every joint you are about to load, ankles, knees and hips included. Go easy: it should feel like waking up, not like training.",
    pt: "Cerca de 6 minutos para aquecer o corpo e mexer todas as articulações que vais carregar, incluindo tornozelos, joelhos e ancas. Com calma: deve parecer um despertar, não um treino.",
  },
  format: "straight",
  items: [
    { exercise: "marching", dose: { sets: 1, amount: 60, rest: 0 } },
    { exercise: "arm-circle", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "wrist-mobility", dose: { sets: 1, amount: 30, rest: 0 } },
    { exercise: "cat-cow", dose: { sets: 1, amount: 8, rest: 0 } },
    { exercise: "ankle-rock", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "hip-circle", dose: { sets: 1, amount: 6, rest: 0 } },
  ],
};
