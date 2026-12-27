import type { Block } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The cool-down of every run: walk home easy, then the calves, ankles and hamstrings, which every running step loads.
 *
 * @example
 * WALK_COOL_DOWN.items[0]?.exercise; // "knee-to-wall"
 */
export const WALK_COOL_DOWN: Block<TrainingLocale> = {
  identifier: "cool-down",
  title: { en: "Cool-Down", pt: "Retorno à Calma" },
  description: {
    en: "Walk until your breathing is back to normal, then give the calves, ankles and hamstrings a minute: they absorb every running step.",
    pt: "Caminha até a respiração voltar ao normal e depois dá um minuto aos gémeos, aos tornozelos e aos isquiotibiais: são eles que absorvem cada passada.",
  },
  format: "straight",
  items: [
    { exercise: "knee-to-wall", dose: { sets: 1, amount: 10, rest: 0 } },
    { exercise: "hamstring-floss", dose: { sets: 1, amount: 8, rest: 0 } },
  ],
};
