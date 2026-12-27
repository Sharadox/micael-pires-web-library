import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The side plank: holding a straight body on one forearm and the side of the feet.
 *
 * @example
 * SIDE_PLANK.title.en; // "Side Plank"
 */
export const SIDE_PLANK: TrainingExercise = {
  identifier: "side-plank",
  title: { en: "Side Plank", pt: "Prancha Lateral" },
  description: {
    en: "Lying on your side, you lift your hips so your body is straight, resting on one forearm and your feet. It trains the obliques and the side of the hip that keep the pelvis level when you run on one leg at a time.",
    pt: "Deitado de lado, levantas a anca para o corpo ficar direito, apoiado num antebraço e nos pés. Treina os oblíquos e a parte lateral da anca, que mantêm a bacia nivelada quando corres, apoiado numa perna de cada vez.",
  },
  category: "core",
  qualities: ["endurance", "strength", "balance"],
  muscles: { primary: ["obliques", "abductors"], secondary: ["abdominals", "side-shoulder", "glutes"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: true,
  steps: [
    {
      en: "Lie on your side with your elbow under your shoulder and your forearm pointing forward; stack your feet, or put the top foot in front.",
      pt: "Deita-te de lado com o cotovelo por baixo do ombro e o antebraço virado para a frente; põe um pé em cima do outro, ou o de cima à frente.",
    },
    {
      en: "Lift your hips until your body is a straight line from head to feet.",
      pt: "Levanta a anca até o corpo formar uma linha reta da cabeça aos pés.",
    },
    {
      en: "Reach the top arm to the ceiling, or rest the hand on your hip, and keep the hips stacked, not rolling forward.",
      pt: "Estica o braço de cima para o teto, ou pousa a mão na anca, e mantém as ancas alinhadas uma sobre a outra, sem rodar para a frente.",
    },
    {
      en: "Hold for the prescribed seconds, lower gently, and switch sides.",
      pt: "Mantém durante os segundos indicados, desce com cuidado e troca de lado.",
    },
  ],
  mistakes: [
    {
      en: "Hips sagging toward the floor: lift them until the body is straight, or bend the knees.",
      pt: "Anca a descer para o chão: levanta-a até o corpo ficar direito, ou dobra os joelhos.",
    },
    {
      en: "Shoulder sinking toward the ear: push the floor away with the forearm.",
      pt: "Ombro a afundar em direção à orelha: empurra o chão com o antebraço.",
    },
    {
      en: "Rolling the chest toward the floor: keep the shoulders and hips stacked.",
      pt: "Rodar o peito para o chão: mantém os ombros e as ancas alinhados uns sobre os outros.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily throughout the hold.",
    pt: "Respira devagar e de forma regular durante toda a posição.",
  },
  easier: [
    {
      text: {
        en: "Do it with the knees bent, resting on the bottom knee.",
        pt: "Faz com os joelhos dobrados, apoiado no joelho de baixo.",
      },
    },
  ],
  harder: [
    { exercise: "copenhagen-plank" },
    { text: { en: "Lift the top leg while you hold.", pt: "Levanta a perna de cima enquanto manténs a posição." } },
  ],
  kneeNote: {
    en: "The knees stay straight and are not loaded; in the bent-knee version, put a folded towel under the bottom knee. Stop if anything hurts sharply, or if pain grows past 3 out of 10.",
    pt: "Os joelhos ficam esticados e sem carga; na versão com os joelhos dobrados, põe uma toalha dobrada por baixo do joelho de baixo. Para se sentires uma dor aguda, ou se a dor passar de 3 em 10.",
  },
  figure: {
    facing: "right",
    duration: 1,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 49.6, y: 79.8 },
          torso: 98.4,
          head: 103,
          arm: { near: { upper: 0, lower: 90 }, far: { upper: 180, lower: 180 } },
          leg: {
            near: { to: { x: 14, y: 85 }, bend: "counterclockwise", foot: 0 },
            far: { to: { x: 14, y: 85 }, bend: "counterclockwise", foot: 0 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
