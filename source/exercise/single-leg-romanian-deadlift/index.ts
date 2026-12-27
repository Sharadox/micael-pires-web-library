import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const STANCE = { to: { x: 50, y: 90 }, bend: "counterclockwise", foot: 90 } as const;

/**
 * The single-leg Romanian deadlift: balance on one leg and hinge forward at the hip, the other leg reaching back.
 * Hamstrings, glutes and balance in one movement.
 *
 * @example
 * SINGLE_LEG_ROMANIAN_DEADLIFT.qualities.includes("balance"); // true
 */
export const SINGLE_LEG_ROMANIAN_DEADLIFT: TrainingExercise = {
  identifier: "single-leg-romanian-deadlift",
  title: { en: "Single-Leg Romanian Deadlift", pt: "Peso Morto Romeno a Uma Perna" },
  description: {
    en: "Standing on one leg with a soft knee, you tip your torso forward from the hip while the other leg reaches straight back, then return to standing. It strengthens the hamstrings and glutes, trains ankle and hip balance, and teaches the hip hinge you use to pick things up safely.",
    pt: "Apoiado numa perna com o joelho ligeiramente fletido, inclinas o tronco para a frente a partir da anca enquanto a outra perna se estica para trás, e depois voltas a ficar de pé. Fortalece os isquiotibiais e os glúteos, treina o equilíbrio do tornozelo e da anca e ensina a dobrar pela anca, como deves fazer para pegar em coisas em segurança.",
  },
  category: "legs",
  qualities: ["balance", "strength", "mobility"],
  muscles: { primary: ["hamstrings", "glutes"], secondary: ["lower-back", "foot", "calves", "abductors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand on one leg with the knee slightly bent; let the other foot hover just behind you.",
      pt: "Fica numa perna com o joelho ligeiramente dobrado; deixa o outro pé no ar, logo atrás de ti.",
    },
    {
      en: "Push your hips back and tip your torso forward as the free leg reaches straight back, keeping your back long.",
      pt: "Leva a anca para trás e inclina o tronco para a frente enquanto a perna livre se estica para trás, com as costas direitas.",
    },
    {
      en: "Go down for two to three seconds until you feel a stretch in the back of the standing thigh, hips square to the floor.",
      pt: "Desce durante dois a três segundos até sentires alongar a parte de trás da coxa de apoio, com a anca virada para o chão.",
    },
    {
      en: "Squeeze the standing glute to come back up tall; finish all repetitions on one leg, then switch.",
      pt: "Contrai o glúteo da perna de apoio para voltar a subir direito; faz todas as repetições numa perna e depois troca.",
    },
  ],
  mistakes: [
    {
      en: "Rounding the back to reach lower: go only as far as your back stays straight; the depth comes from the hip.",
      pt: "Arredondar as costas para descer mais: desce só até onde as costas se mantêm direitas; a profundidade vem da anca.",
    },
    {
      en: "The hip of the free leg opening toward the ceiling: point the back toes at the floor to keep the hips square.",
      pt: "A anca da perna livre a abrir para o teto: aponta os dedos do pé de trás para o chão para manter a anca alinhada.",
    },
    {
      en: "Losing balance and hopping: slow down, fix your eyes on a spot on the floor, or touch a wall with a fingertip.",
      pt: "Perder o equilíbrio e saltitar: abranda, fixa os olhos num ponto do chão ou toca numa parede com a ponta de um dedo.",
    },
  ],
  breathing: {
    en: "Breathe in as you hinge forward, breathe out as you stand back up.",
    pt: "Inspira ao inclinar para a frente e expira ao voltar a subir.",
  },
  easier: [
    {
      text: {
        en: "Kickstand version: keep the toes of the back foot lightly on the floor, or hold a wall with one hand.",
        pt: "Versão de apoio: mantém os dedos do pé de trás pousados levemente no chão, ou segura uma parede com uma mão.",
      },
    },
    { exercise: "glute-bridge" },
  ],
  harder: [
    {
      text: {
        en: "Pause for two seconds at the bottom, or reach your hands toward the floor in front of the foot.",
        pt: "Faz uma pausa de dois segundos em baixo, ou leva as mãos em direção ao chão à frente do pé.",
      },
    },
    { exercise: "sliding-leg-curl" },
  ],
  kneeNote: {
    en: "The standing knee stays softly bent and still, never locked and never bending more as you go down: the hip does the moving. Keep it over the second toe. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "O joelho de apoio fica ligeiramente dobrado e parado, nunca trancado e sem dobrar mais ao descer: quem se mexe é a anca. Mantém-no sobre o segundo dedo do pé. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip", "near-knee"],
    poses: [
      poseReach(
        {
          hip: { x: 49, y: 55 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: { near: STANCE, far: { upper: -15, lower: -35, foot: 60 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 46, y: 56 },
          torso: 100,
          head: 105,
          arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
          leg: { near: STANCE, far: { upper: -82, lower: -82, foot: -10 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
