import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The plank shoulder tap: a high plank, touching each shoulder in turn without letting the hips sway.
 *
 * @example
 * PLANK_SHOULDER_TAP.title.en; // "Plank Shoulder Tap"
 */
export const PLANK_SHOULDER_TAP: TrainingExercise = {
  identifier: "plank-shoulder-tap",
  title: { en: "Plank Shoulder Tap", pt: "Prancha com Toque no Ombro" },
  description: {
    en: "From a high plank, you lift one hand to tap the opposite shoulder, then the other. Holding the body still on three points trains the shoulders and the trunk's resistance to twisting.",
    pt: "A partir de uma prancha alta, levantas uma mão para tocar no ombro oposto e depois a outra. Manter o corpo parado em três apoios treina os ombros e a resistência do tronco à rotação.",
  },
  category: "push",
  qualities: ["endurance", "strength", "balance"],
  muscles: { primary: ["front-shoulder", "abdominals", "obliques"], secondary: ["chest", "triceps", "glutes"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Start in a high plank, hands under your shoulders, feet a little wider than your hips.",
      pt: "Começa numa prancha alta, com as mãos por baixo dos ombros e os pés um pouco mais afastados do que a anca.",
    },
    {
      en: "Brace your stomach and squeeze your glutes so the body is one straight line.",
      pt: "Firma a barriga e contrai os glúteos para o corpo ficar numa linha reta.",
    },
    {
      en: "Lift one hand and tap the opposite shoulder, keeping your hips level and still.",
      pt: "Levanta uma mão e toca no ombro oposto, com a anca nivelada e parada.",
    },
    {
      en: "Put the hand back down and tap with the other hand; one tap on each side is one repetition per side.",
      pt: "Volta a pousar a mão e toca com a outra; um toque de cada lado conta uma repetição por lado.",
    },
  ],
  mistakes: [
    {
      en: "Hips rocking side to side: widen the feet and slow down.",
      pt: "Anca a balançar de um lado para o outro: afasta mais os pés e abranda.",
    },
    {
      en: "Hips rising into a pike: squeeze the glutes and keep the line from head to heels.",
      pt: "Anca a subir em pique: contrai os glúteos e mantém a linha da cabeça aos calcanhares.",
    },
    {
      en: "Rushing the taps: pause a moment on each shoulder.",
      pt: "Fazer os toques à pressa: faz uma pequena pausa em cada ombro.",
    },
  ],
  breathing: {
    en: "Breathe steadily, a short breath out with each tap; never hold your breath.",
    pt: "Respira de forma regular, com uma expiração curta em cada toque; nunca sustenhas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Do it with the hands on a table, or from the knees.",
        pt: "Faz com as mãos numa mesa, ou de joelhos.",
      },
    },
    { exercise: "front-plank" },
  ],
  harder: [
    { text: { en: "Bring the feet together, or tap the opposite hip.", pt: "Junta os pés, ou toca na anca oposta." } },
    { exercise: "bear-crawl-hold" },
  ],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. From the knees, kneel on a folded towel. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. De joelhos, ajoelha-te numa toalha dobrada. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 48.3, y: 73.4 },
          torso: 107.5,
          head: 112,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 71, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 48.3, y: 73.4 },
          torso: 107.5,
          head: 112,
          arm: { near: { to: { x: 70, y: 70 }, bend: "clockwise" }, far: { to: { x: 71, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 48.3, y: 73.4 },
          torso: 107.5,
          head: 112,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 71, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 48.3, y: 73.4 },
          torso: 107.5,
          head: 112,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 70, y: 70 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
