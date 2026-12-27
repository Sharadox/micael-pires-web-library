import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The cool-down of the push and pull days (about 5 minutes): shoulders, upper back and neck, the parts a day at the
 * computer stiffens most.
 *
 * @example
 * UPPER_BODY_COOL_DOWN.items.length; // 4
 */
export const UPPER_BODY_COOL_DOWN: Block<TrainingLocale> = {
  identifier: "cool-down",
  title: { en: "Cool-Down", pt: "Retorno à Calma" },
  description: {
    en: "About 5 minutes of slow mobility for the shoulders, upper back and neck while your breathing settles. Hold stretches where you feel a gentle pull, never pain.",
    pt: "Cerca de 5 minutos de mobilidade lenta para ombros, parte de cima das costas e pescoço, enquanto a respiração acalma. Mantém os alongamentos onde sentes uma tensão suave, nunca dor.",
  },
  format: "straight",
  items: [
    { exercise: "towel-shoulder-dislocate", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "open-book-rotation", dose: { sets: 1, amount: 6, rest: 0 } },
    { exercise: "childs-pose", dose: { sets: 1, amount: 45, rest: 0 } },
    { exercise: "neck-mobility", dose: { sets: 1, amount: 30, rest: 0 } },
  ],
};
