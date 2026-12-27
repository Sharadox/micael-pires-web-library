import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The reverse crunch: lying on the back, curling the hips off the floor toward the chest.
 *
 * @example
 * REVERSE_CRUNCH.title.en; // "Reverse Crunch"
 */
export const REVERSE_CRUNCH: TrainingExercise = {
  identifier: "reverse-crunch",
  title: { en: "Reverse Crunch", pt: "Abdominal Invertido" },
  description: {
    en: "Lying on your back with your knees bent up, you curl your hips off the floor toward your chest and lower them slowly. It trains the lower part of the stomach muscles without pulling on the neck.",
    pt: "Deitado de costas com os joelhos dobrados no ar, enrolas a anca para fora do chão em direção ao peito e desces devagar. Treina a parte de baixo dos músculos da barriga sem puxar pelo pescoço.",
  },
  category: "core",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["abdominals"], secondary: ["obliques", "hip-flexors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie on your back, arms by your sides with palms down, hips and knees bent at 90 degrees.",
      pt: "Deita-te de costas, com os braços ao lado do corpo e as palmas para baixo, a anca e os joelhos dobrados a 90 graus.",
    },
    {
      en: "Breathe out and curl your hips off the floor, bringing your knees toward your chest.",
      pt: "Expira e enrola a anca para fora do chão, a trazer os joelhos em direção ao peito.",
    },
    { en: "Pause for a moment at the top without swinging.", pt: "Faz uma pequena pausa em cima, sem balançar." },
    {
      en: "Lower your hips back down over two to three seconds, one vertebra at a time.",
      pt: "Desce a anca durante dois a três segundos, uma vértebra de cada vez.",
    },
  ],
  mistakes: [
    {
      en: "Swinging the legs to throw the hips up: make the movement small and slow.",
      pt: "Balançar as pernas para atirar a anca para cima: faz o movimento pequeno e lento.",
    },
    {
      en: "Pushing hard with the hands: keep them relaxed on the floor.",
      pt: "Empurrar com força com as mãos: mantém-nas relaxadas no chão.",
    },
    {
      en: "Dropping the hips down fast: lower over two to three seconds.",
      pt: "Deixar cair a anca depressa: desce durante dois a três segundos.",
    },
  ],
  breathing: {
    en: "Breathe out as you curl up, breathe in as you lower.",
    pt: "Expira ao enrolar e inspira ao descer.",
  },
  easier: [
    { exercise: "dead-bug" },
    {
      text: {
        en: "Make the curl smaller: just lift the tailbone.",
        pt: "Faz o movimento mais pequeno: levanta só o cóccix.",
      },
    },
  ],
  harder: [
    { exercise: "hollow-hold" },
    {
      text: {
        en: "Start with the legs straighter, or pause three seconds at the top.",
        pt: "Começa com as pernas mais esticadas, ou faz uma pausa de três segundos em cima.",
      },
    },
  ],
  kneeNote: {
    en: "Lying down takes the load off the knees completely; keep the knee bend at a comfortable angle. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain, or pain that grows, means stop.",
    pt: "Deitado, os joelhos ficam sem carga nenhuma; mantém a dobra do joelho num ângulo confortável. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda, ou dor que aumenta, significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseGround(
        {
          hip: { x: 62, y: 0 },
          torso: -90,
          head: -90,
          arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
          leg: { near: { upper: 180, lower: 90, foot: 180 }, far: { upper: 180, lower: 90, foot: 180 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 62, y: 0 },
          torso: -80,
          head: -85,
          arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
          leg: { near: { upper: -150, lower: 175, foot: 175 }, far: { upper: -150, lower: 175, foot: 175 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
