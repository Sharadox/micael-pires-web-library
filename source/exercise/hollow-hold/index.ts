import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The hollow hold: lying on the back with shoulders and legs lifted, the lower back pressed down.
 *
 * @example
 * HOLLOW_HOLD.title.en; // "Hollow Hold"
 */
export const HOLLOW_HOLD: TrainingExercise = {
  identifier: "hollow-hold",
  title: { en: "Hollow Hold", pt: "Posição Côncava" },
  description: {
    en: "Lying on your back, you lift your shoulders and straight legs a little off the floor and hold, lower back pressed down, like a shallow banana. It is gymnastics' base for a strong, braced trunk.",
    pt: "Deitado de costas, levantas os ombros e as pernas esticadas um pouco do chão e manténs, com a zona lombar colada ao chão, como uma banana pouco curva. É a base da ginástica para um tronco forte e firme.",
  },
  category: "core",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["abdominals"], secondary: ["hip-flexors", "obliques", "quadriceps"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Lie on your back and press your lower back into the floor.",
      pt: "Deita-te de costas e encosta a zona lombar ao chão.",
    },
    {
      en: "Lift your head and shoulder blades off the floor, chin slightly tucked, arms reaching past your ears.",
      pt: "Levanta a cabeça e as omoplatas do chão, com o queixo ligeiramente recolhido e os braços esticados para lá das orelhas.",
    },
    {
      en: "Lift your straight legs a little off the floor, toes pointed, only as low as your back stays down.",
      pt: "Levanta as pernas esticadas um pouco do chão, com as pontas dos pés esticadas, só tão baixo quanto as costas ficarem coladas.",
    },
    {
      en: "Hold for the prescribed seconds, then lower everything and rest.",
      pt: "Mantém durante os segundos indicados e depois pousa tudo e descansa.",
    },
  ],
  mistakes: [
    {
      en: "The lower back lifting off the floor: raise the legs higher, or bend the knees.",
      pt: "Zona lombar a sair do chão: sobe mais as pernas, ou dobra os joelhos.",
    },
    {
      en: "Pulling the head forward with the neck: keep the chin tucked and lift with the stomach.",
      pt: "Puxar a cabeça para a frente com o pescoço: mantém o queixo recolhido e levanta com a barriga.",
    },
    {
      en: "Holding the breath: breathe in short, steady breaths.",
      pt: "Suster a respiração: respira com inspirações curtas e regulares.",
    },
  ],
  breathing: {
    en: "Breathe in short, steady breaths without letting the stomach push out.",
    pt: "Respira com inspirações curtas e regulares, sem deixar a barriga empurrar para fora.",
  },
  easier: [
    { exercise: "dead-bug" },
    {
      text: {
        en: "Hold it with the knees bent and the arms by your sides.",
        pt: "Faz com os joelhos dobrados e os braços ao lado do corpo.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Rock gently forward and back while holding the shape.",
        pt: "Balança suavemente para a frente e para trás mantendo a forma.",
      },
    },
  ],
  kneeNote: {
    en: "Lying down takes the load off the knees completely; keep the knee bend at a comfortable angle. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain, or pain that grows, means stop.",
    pt: "Deitado, os joelhos ficam sem carga nenhuma; mantém a dobra do joelho num ângulo confortável. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda, ou dor que aumenta, significa parar.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseGround(
        {
          hip: { x: 57, y: 0 },
          torso: -108,
          head: -110,
          arm: { near: { upper: -125, lower: -125 }, far: { upper: -125, lower: -125 } },
          leg: { near: { upper: 103, lower: 103, foot: 110 }, far: { upper: 103, lower: 103, foot: 110 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
