import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The bird dog: on hands and knees, reaching an arm and the opposite leg long while the back stays still.
 *
 * @example
 * BIRD_DOG.title.en; // "Bird Dog"
 */
export const BIRD_DOG: TrainingExercise = {
  identifier: "bird-dog",
  title: { en: "Bird Dog", pt: "Cão e Pássaro" },
  description: {
    en: "On your hands and knees, you reach one arm forward and the opposite leg back, then switch. It trains the back and glutes to keep the spine steady and level, gently and with no load on the spine.",
    pt: "Apoiado nas mãos e nos joelhos, esticas um braço para a frente e a perna oposta para trás e depois trocas. Treina as costas e os glúteos a manter a coluna estável e nivelada, com suavidade e sem carga na coluna.",
  },
  category: "core",
  qualities: ["strength", "balance", "endurance"],
  muscles: {
    primary: ["lower-back", "glutes", "abdominals"],
    secondary: ["rear-shoulder", "upper-back", "hamstrings"],
  },
  equipment: ["floor", "towel"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Kneel on a folded towel with your hands under your shoulders and your knees under your hips.",
      pt: "Ajoelha-te numa toalha dobrada, com as mãos por baixo dos ombros e os joelhos por baixo da anca.",
    },
    {
      en: "Brace your stomach so your back is flat, as if a glass of water were resting on it.",
      pt: "Firma a barriga para as costas ficarem direitas, como se tivesses um copo de água pousado em cima delas.",
    },
    {
      en: "Slowly reach one arm forward and the opposite leg back until both are level with your body.",
      pt: "Estica devagar um braço para a frente e a perna oposta para trás até ficarem ao nível do corpo.",
    },
    {
      en: "Hold for two seconds, bring them back under you, and switch sides.",
      pt: "Mantém dois segundos, volta a trazê-los para baixo de ti e troca de lado.",
    },
  ],
  mistakes: [
    {
      en: "Lifting the leg too high and arching the lower back: stop when the leg is level with the hip.",
      pt: "Levantar demasiado a perna e arquear a zona lombar: para quando a perna estiver ao nível da anca.",
    },
    {
      en: "Hips tilting toward the lifted leg: keep both hip bones pointing at the floor.",
      pt: "Anca a inclinar para o lado da perna levantada: mantém os dois ossos da anca virados para o chão.",
    },
    {
      en: "Rushing: move slowly enough that the glass of water would not spill.",
      pt: "Fazer à pressa: mexe-te devagar o suficiente para o copo de água não entornar.",
    },
  ],
  breathing: {
    en: "Breathe out as you reach, breathe in as you return.",
    pt: "Expira ao esticar e inspira ao voltar.",
  },
  easier: [{ text: { en: "Reach only the arm, or only the leg.", pt: "Estica só o braço, ou só a perna." } }],
  harder: [
    { exercise: "bear-crawl-hold" },
    {
      text: {
        en: "Draw a small square with the hand and foot before returning.",
        pt: "Desenha um pequeno quadrado com a mão e o pé antes de voltar.",
      },
    },
  ],
  kneeNote: {
    en: "Kneel on a folded towel or a cushion so the kneecaps are not pressed into a hard floor, knees under the hips. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain, or pain that grows, means stop.",
    pt: "Ajoelha-te numa toalha dobrada ou numa almofada para as rótulas não ficarem apertadas contra um chão duro, com os joelhos por baixo da anca. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda, ou dor que aumenta, significa parar.",
  },
  figure: {
    facing: "right",
    duration: 6,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 46, y: 70 },
          torso: 101,
          head: 106,
          arm: {
            near: { to: { x: 71.5, y: 90 }, bend: "clockwise" },
            far: { to: { x: 71.5, y: 90 }, bend: "clockwise" },
          },
          leg: { near: { upper: 0, lower: -90, foot: -90 }, far: { upper: 0, lower: -90, foot: -90 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 46, y: 70 },
          torso: 101,
          head: 106,
          arm: { near: { upper: 100, lower: 100 }, far: { to: { x: 71.5, y: 90 }, bend: "clockwise" } },
          leg: { near: { upper: 0, lower: -90, foot: -90 }, far: { upper: -90, lower: -90, foot: -90 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 46, y: 70 },
          torso: 101,
          head: 106,
          arm: {
            near: { to: { x: 71.5, y: 90 }, bend: "clockwise" },
            far: { to: { x: 71.5, y: 90 }, bend: "clockwise" },
          },
          leg: { near: { upper: 0, lower: -90, foot: -90 }, far: { upper: 0, lower: -90, foot: -90 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 46, y: 70 },
          torso: 101,
          head: 106,
          arm: { near: { to: { x: 71.5, y: 90 }, bend: "clockwise" }, far: { upper: 100, lower: 100 } },
          leg: { near: { upper: -90, lower: -90, foot: -90 }, far: { upper: 0, lower: -90, foot: -90 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
