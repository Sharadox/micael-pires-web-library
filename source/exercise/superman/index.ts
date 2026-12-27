import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The superman: lying face down and lifting the arms, chest and legs together, for the muscles along the back.
 *
 * @example
 * SUPERMAN.title.en; // "Superman"
 */
export const SUPERMAN: TrainingExercise = {
  identifier: "superman",
  title: { en: "Superman", pt: "Super-Homem" },
  description: {
    en: "Lie face down and lift your arms, chest and legs a few centimeters off the floor, then lower them. It wakes up the whole back of the body, from the upper back to the glutes, which sitting all day switches off. It is light work, so it serves as a first pulling exercise and as endurance for the back.",
    pt: "Deita-te de barriga para baixo e levanta os braços, o peito e as pernas uns centímetros do chão e depois baixa-os. Acorda toda a parte de trás do corpo, das costas aos glúteos, que passar o dia sentado desliga. É um trabalho leve, por isso serve como primeiro exercício de puxar e como resistência para as costas.",
  },
  category: "pull",
  qualities: ["endurance", "strength"],
  muscles: { primary: ["lower-back", "upper-back", "glutes"], secondary: ["rear-shoulder", "hamstrings"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie face down on a mat or carpet, legs straight, arms stretched overhead, forehead resting just above the floor.",
      pt: "Deita-te de barriga para baixo num tapete, com as pernas esticadas, os braços esticados acima da cabeça e a testa logo acima do chão.",
    },
    {
      en: "Squeeze your glutes and brace your stomach gently.",
      pt: "Contrai os glúteos e firma a barriga com suavidade.",
    },
    {
      en: "Lift your arms, chest and legs a few centimeters at the same time, looking at the floor, and hold for two seconds.",
      pt: "Levanta os braços, o peito e as pernas uns centímetros ao mesmo tempo, a olhar para o chão, e mantém dois segundos.",
    },
    {
      en: "Lower everything slowly and relax for a breath before the next repetition.",
      pt: "Baixa tudo devagar e relaxa durante uma respiração antes da repetição seguinte.",
    },
  ],
  mistakes: [
    {
      en: "Lifting as high as possible and pinching the lower back: lift only a few centimeters; length matters more than height.",
      pt: "Levantar o mais alto possível e apertar a zona lombar: levanta só uns centímetros; esticar conta mais do que subir.",
    },
    {
      en: "Looking forward and bending the neck back: keep your eyes on the floor, neck long.",
      pt: "Olhar para a frente e dobrar o pescoço para trás: mantém os olhos no chão e o pescoço comprido.",
    },
    {
      en: "Bending the knees to lift the feet: keep the legs straight and lift from the glutes.",
      pt: "Dobrar os joelhos para levantar os pés: mantém as pernas esticadas e levanta a partir dos glúteos.",
    },
  ],
  breathing: {
    en: "Breathe out as you lift, breathe in as you lower.",
    pt: "Expira ao levantar e inspira ao baixar.",
  },
  easier: [
    {
      text: {
        en: "Lift only the arms and chest, or only the legs, then both.",
        pt: "Levanta só os braços e o peito, ou só as pernas, e depois tudo.",
      },
    },
    { exercise: "bird-dog" },
  ],
  harder: [{ exercise: "prone-y-t-w-raise" }, { exercise: "reverse-snow-angel" }],
  kneeNote: {
    en: "Lying face down can press the kneecaps into a hard floor: use a mat or a folded towel under the knees. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Deitado de barriga para baixo, as rótulas podem ficar apertadas contra um chão duro: usa um tapete ou uma toalha dobrada por baixo dos joelhos. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip", "near-shoulder"],
    poses: [
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 90,
          head: 92,
          arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
          leg: { near: { upper: -90, lower: -90, foot: -60 }, far: { upper: -90, lower: -90, foot: -60 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 42, y: 80 },
          torso: 96,
          head: 98,
          arm: { near: { upper: 103, lower: 103 }, far: { upper: 103, lower: 103 } },
          leg: { near: { upper: -98, lower: -98, foot: -70 }, far: { upper: -98, lower: -98, foot: -70 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
