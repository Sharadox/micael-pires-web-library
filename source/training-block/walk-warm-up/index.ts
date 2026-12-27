import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The warm-up of every run: five minutes of brisk walking, then leg swings and ankle rocks, so the first running
 * steps land on warm tendons.
 *
 * @example
 * WALK_WARM_UP.items[0]?.exercise; // "brisk-walk"
 */
export const WALK_WARM_UP: Block<TrainingLocale> = {
  identifier: "warm-up",
  title: { en: "Warm-Up", pt: "Aquecimento" },
  description: {
    en: "Five minutes of brisk walking, then leg swings and ankle rocks. Tendons tolerate load better warm, and the first minutes of a run are when knees complain most.",
    pt: "Cinco minutos de caminhada rápida, depois balanços de perna e balanços de tornozelo. Os tendões aguentam melhor a carga quentes, e os primeiros minutos de corrida são quando os joelhos mais se queixam.",
  },
  format: "straight",
  items: [
    { exercise: "brisk-walk", dose: { sets: 1, amount: 5, rest: 0, runShare: 0 } },
    { exercise: "leg-swing", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "ankle-rock", dose: { sets: 1, amount: 10, rest: 0 } },
  ],
};
