import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * Sunday's rest: nothing required, with an optional easy walk and ten minutes of gentle mobility.
 *
 * @example
 * SUNDAY_REST.kind; // "rest"
 */
export const SUNDAY_REST: Session<TrainingLocale> = {
  identifier: "sunday-rest",
  kind: "rest",
  title: { en: "Rest Day", pt: "Dia de Descanso" },
  description: {
    en: "Rest is when the body rebuilds what the week asked of it. Nothing here is required: if you feel like moving, take an easy walk and do ten minutes of gentle mobility, and stop whenever you like.",
    pt: "O descanso é quando o corpo reconstrói o que a semana lhe pediu. Nada aqui é obrigatório: se te apetecer mexer, dá uma caminhada fácil e faz dez minutos de mobilidade suave, e para quando quiseres.",
  },
  startsAt: "06:00",
  minutes: 40,
  blocks: [
    {
      identifier: "optional-walk",
      title: { en: "Optional Easy Walk", pt: "Caminhada Fácil Opcional" },
      description: {
        en: "An unhurried walk, slower than the weekday ones.",
        pt: "Uma caminhada sem pressa, mais lenta do que as dos outros dias.",
      },
      format: "straight",
      items: [{ exercise: "brisk-walk", dose: { sets: 1, amount: [20, 30], rest: 0, runShare: 0 } }],
    },
    {
      identifier: "optional-mobility",
      title: { en: "Optional Gentle Mobility", pt: "Mobilidade Suave Opcional" },
      description: {
        en: "Ten easy minutes on the floor.",
        pt: "Dez minutos fáceis no chão.",
      },
      format: "straight",
      items: [
        { exercise: "cat-cow", dose: { sets: 1, amount: 10, rest: 0 } },
        { exercise: "hip-switch", dose: { sets: 1, amount: 8, rest: 0 } },
        { exercise: "open-book-rotation", dose: { sets: 1, amount: 6, rest: 0 } },
        { exercise: "childs-pose", dose: { sets: 1, amount: 60, rest: 0 } },
      ],
    },
  ],
};
