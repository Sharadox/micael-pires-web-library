import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The pseudo-planche lean: a plank with the shoulders leaning past the hands, for strong shoulders and straight arms.
 *
 * @example
 * PSEUDO_PLANCHE_LEAN.title.en; // "Pseudo-Planche Lean"
 */
export const PSEUDO_PLANCHE_LEAN: TrainingExercise = {
  identifier: "pseudo-planche-lean",
  title: { en: "Pseudo-Planche Lean", pt: "Inclinação de Pseudo-Prancha" },
  description: {
    en: "From a high plank with your fingers turned out, you lean your shoulders forward past your hands and hold. It builds straight-arm strength in the shoulders and wrists, a later step for gymnastics-style pushing.",
    pt: "A partir de uma prancha alta com os dedos virados para fora, inclinas os ombros para a frente, para lá das mãos, e manténs. Dá força de braços esticados aos ombros e aos pulsos, um passo mais avançado para empurrar ao estilo da ginástica.",
  },
  category: "push",
  qualities: ["strength", "balance"],
  muscles: { primary: ["front-shoulder", "chest"], secondary: ["forearm", "abdominals", "biceps"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Warm your wrists first, then start in a high plank with your fingers turned out to the sides or back.",
      pt: "Aquece primeiro os pulsos e depois começa numa prancha alta com os dedos virados para os lados ou para trás.",
    },
    {
      en: "Lock your elbows, push the floor away and round your upper back slightly.",
      pt: "Bloqueia os cotovelos, empurra o chão e arredonda ligeiramente a parte de cima das costas.",
    },
    {
      en: "Walk onto the tips of your toes and lean your shoulders forward past your hands, keeping the body straight.",
      pt: "Põe-te nas pontas dos pés e inclina os ombros para a frente, para lá das mãos, com o corpo direito.",
    },
    {
      en: "Hold the lean for the prescribed seconds, then shift back to a normal plank.",
      pt: "Mantém a inclinação durante os segundos indicados e depois volta a uma prancha normal.",
    },
  ],
  mistakes: [
    {
      en: "Bent elbows: keep the arms locked straight; lean less if you cannot.",
      pt: "Cotovelos dobrados: mantém os braços bem esticados; inclina menos se não conseguires.",
    },
    {
      en: "Sagging lower back: squeeze the glutes and brace the stomach.",
      pt: "Zona lombar a cair: contrai os glúteos e firma a barriga.",
    },
    {
      en: "Leaning too far too soon and straining the wrists: increase the lean a centimeter at a time over weeks.",
      pt: "Inclinar demasiado cedo e forçar os pulsos: aumenta a inclinação um centímetro de cada vez, ao longo de semanas.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily through the hold.",
    pt: "Respira devagar e de forma regular durante a posição.",
  },
  easier: [
    { exercise: "plank-shoulder-tap" },
    { text: { en: "Lean only a little past the hands.", pt: "Inclina só um pouco para lá das mãos." } },
  ],
  harder: [
    {
      text: {
        en: "Lean further, or hold the lean while doing push-ups (pseudo-planche push-ups).",
        pt: "Inclina mais, ou faz flexões mantendo a inclinação (flexões de pseudo-prancha).",
      },
    },
  ],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. Being high on the toes asks more of the feet and calves, not the knees. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. Estar nas pontas dos pés pede mais aos pés e aos gémeos, não aos joelhos. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "near-hand"],
    poses: [
      poseReach(
        {
          hip: { x: 48.4, y: 73.7 },
          torso: 107,
          head: 112,
          arm: { near: { to: { x: 73, y: 90 }, bend: "clockwise" }, far: { to: { x: 73, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 54.3, y: 74 },
          torso: 107.9,
          head: 113,
          arm: { near: { to: { x: 73, y: 90 }, bend: "clockwise" }, far: { to: { x: 73, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 20, y: 85 }, bend: "counterclockwise", foot: 10 },
            far: { to: { x: 20, y: 85 }, bend: "counterclockwise", foot: 10 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
