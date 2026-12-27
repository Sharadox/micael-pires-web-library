import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * Leg swings: one leg swinging forward and back like a pendulum, a hand on a wall, to loosen the hips before
 * running and leg days.
 *
 * @example
 * LEG_SWING.perSide; // true
 */
export const LEG_SWING: TrainingExercise = {
  identifier: "leg-swing",
  title: { en: "Leg Swing", pt: "Balanço de Perna" },
  description: {
    en: "Stand side-on to a wall with one hand on it and swing the outside leg forward and back like a pendulum, a little higher each time. It loosens the hip flexors, hamstrings and glutes with movement rather than holding, the way the hips will work when you run.",
    pt: "Fica de lado para a parede, com uma mão apoiada, e balança a perna de fora para a frente e para trás como um pêndulo, um pouco mais alto de cada vez. Solta os flexores da anca, os isquiotibiais e os glúteos com movimento em vez de alongamentos parados, tal como as ancas vão trabalhar ao correr.",
  },
  category: "warm-up",
  qualities: ["mobility", "balance"],
  muscles: { primary: ["hip-flexors", "hamstrings"], secondary: ["glutes", "abdominals"] },
  equipment: ["wall", "floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand side-on to a wall, the near hand on it at shoulder height, weight on the leg next to the wall.",
      pt: "Fica de lado para a parede, com a mão mais próxima apoiada à altura do ombro e o peso na perna junto à parede.",
    },
    {
      en: "Let the outside leg hang loose, knee soft, and stand tall with the stomach lightly braced.",
      pt: "Deixa a perna de fora solta, com o joelho descontraído, e fica direito com a barriga ligeiramente firme.",
    },
    {
      en: "Swing that leg forward and back in a smooth arc, starting small and getting a little higher each swing, never forced.",
      pt: "Balança essa perna para a frente e para trás num arco suave, a começar pequeno e a subir um pouco em cada balanço, sem nunca forçar.",
    },
    {
      en: "Do all the swings on one leg, then turn around and change legs.",
      pt: "Faz todos os balanços com uma perna e depois vira-te e troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "Rounding the back to kick higher: keep the chest up; the height comes from the hip.",
      pt: "Arredondar as costas para chutar mais alto: mantém o peito para cima; a altura vem da anca.",
    },
    {
      en: "Kicking hard at the top: swing, don't kick; let the leg fall back on its own.",
      pt: "Chutar com força no topo: balança, não chutes; deixa a perna voltar sozinha.",
    },
    {
      en: "Locking the standing knee: keep it soft.",
      pt: "Trancar o joelho da perna de apoio: mantém-no descontraído.",
    },
  ],
  breathing: {
    en: "Breathe freely in rhythm with the swing.",
    pt: "Respira livremente, ao ritmo do balanço.",
  },
  easier: [
    {
      text: {
        en: "Smaller swings, holding the wall with both hands.",
        pt: "Balanços mais pequenos, com as duas mãos na parede.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Bigger swings, then side-to-side swings across the body facing the wall.",
        pt: "Balanços maiores e depois balanços de um lado para o outro, à frente do corpo, de frente para a parede.",
      },
    },
    { exercise: "worlds-greatest-stretch" },
  ],
  kneeNote: {
    en: "Keep the swinging knee soft and the standing knee unlocked, over the second toe. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Mantém o joelho que balança descontraído e o de apoio destrancado, alinhado com o segundo dedo do pé. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseGround(
        {
          hip: { x: 48, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 10, lower: 10 }, far: { upper: 80, lower: 95 } },
          leg: { near: { upper: 55, lower: 40, foot: 120 }, far: { upper: 0, lower: 0, foot: 90 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 48, y: 54 },
          torso: 177,
          head: 178,
          arm: { near: { upper: -10, lower: -10 }, far: { upper: 80, lower: 95 } },
          leg: { near: { upper: -30, lower: -38, foot: 50 }, far: { upper: 0, lower: 0, foot: 90 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
