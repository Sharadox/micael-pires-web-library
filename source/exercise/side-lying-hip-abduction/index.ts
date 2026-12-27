import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

const BODY = {
  hip: { x: 52, y: 85 },
  torso: -90,
  head: -90,
  arm: { near: { upper: 90, lower: 90 }, far: { upper: -90, lower: -90 } },
} as const;

/**
 * Side-lying hip abduction: lying on your side, lift the top leg toward the ceiling. Strengthens the side of the hip
 * that keeps the knee from caving in.
 *
 * @example
 * SIDE_LYING_HIP_ABDUCTION.muscles.primary; // ["abductors", "glutes"]
 */
export const SIDE_LYING_HIP_ABDUCTION: TrainingExercise = {
  identifier: "side-lying-hip-abduction",
  title: { en: "Side-Lying Hip Abduction", pt: "Abdução da Anca Deitado de Lado" },
  description: {
    en: "Lying on your side with your legs long, you raise the top leg slowly, slightly behind your body, and lower it. It strengthens the side of the hip (the gluteus medius), which holds the pelvis level and stops the knee from drifting inward when you run, land or climb stairs.",
    pt: "Deitado de lado com as pernas esticadas, sobes devagar a perna de cima, ligeiramente atrás do corpo, e voltas a descê-la. Fortalece o lado da anca (o glúteo médio), que mantém a bacia nivelada e impede o joelho de fugir para dentro quando corres, aterras ou sobes escadas.",
  },
  category: "prehab",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["abductors", "glutes"], secondary: ["obliques"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your side with your head on your lower arm, legs long and stacked, and the bottom knee bent a little for balance.",
      pt: "Deita-te de lado com a cabeça apoiada no braço de baixo, as pernas esticadas uma sobre a outra e o joelho de baixo um pouco dobrado para te equilibrares.",
    },
    {
      en: "Roll your top hip slightly forward so the toes of the top foot point forward, not up.",
      pt: "Roda a anca de cima ligeiramente para a frente, para os dedos do pé de cima apontarem para a frente e não para cima.",
    },
    {
      en: "Lift the top leg for about two seconds, just behind the line of your body, until you feel the side of the hip working.",
      pt: "Sobe a perna de cima durante cerca de dois segundos, um pouco atrás da linha do corpo, até sentires o lado da anca a trabalhar.",
    },
    {
      en: "Pause one second at the top, lower for two to three seconds, and repeat; then turn over for the other side.",
      pt: "Faz uma pausa de um segundo em cima, desce durante dois a três segundos e repete; depois vira-te para o outro lado.",
    },
  ],
  mistakes: [
    {
      en: "Rolling backward and lifting with the front of the hip: keep the top hip stacked or slightly forward, toes pointing forward.",
      pt: "Rodar para trás e subir com a frente da anca: mantém a anca de cima alinhada ou um pouco à frente, com os dedos a apontar para a frente.",
    },
    {
      en: "Swinging the leg high: lift only as high as you can with the side of the hip, usually a short distance.",
      pt: "Balançar a perna bem alto: sobe só até onde o lado da anca consegue, normalmente pouco.",
    },
    {
      en: "Bringing the leg forward of the body: keep it in line or slightly behind, or the wrong muscles take over.",
      pt: "Trazer a perna à frente do corpo: mantém-na alinhada ou ligeiramente atrás, senão outros músculos fazem o trabalho.",
    },
  ],
  breathing: {
    en: "Breathe out as you lift, breathe in as you lower.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [{ exercise: "clamshell" }],
  harder: [
    {
      text: {
        en: "Hold the top for three seconds on every repetition, or add slow small pulses at the top.",
        pt: "Mantém três segundos em cima em cada repetição, ou junta pequenos impulsos lentos lá em cima.",
      },
    },
    { exercise: "side-plank" },
  ],
  kneeNote: {
    en: "No load on the knee at all, and the hip strength it builds keeps the knee tracking over the second toe in every step. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "Nenhuma carga no joelho, e a força de anca que dá mantém o joelho alinhado com o segundo dedo do pé em cada passo. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      {
        ...BODY,
        leg: { near: { upper: 92, lower: 92, foot: 170 }, far: { upper: 80, lower: 100, foot: 170 } },
      },
      {
        ...BODY,
        leg: { near: { upper: 118, lower: 118, foot: 200 }, far: { upper: 80, lower: 100, foot: 170 } },
      },
    ],
  },
  sources: ["crossley-2016"],
};
