import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The front plank: holding a straight body on the forearms and toes.
 *
 * @example
 * FRONT_PLANK.title.en; // "Front Plank"
 */
export const FRONT_PLANK: TrainingExercise = {
  identifier: "front-plank",
  title: { en: "Front Plank", pt: "Prancha Frontal" },
  description: {
    en: "You hold your body straight like a plank, resting on your forearms and toes. It builds the trunk's endurance to keep the spine steady, which carries over to running, pushing and carrying.",
    pt: "Manténs o corpo direito como uma tábua, apoiado nos antebraços e nas pontas dos pés. Dá ao tronco resistência para manter a coluna estável, o que ajuda a correr, a empurrar e a carregar coisas.",
  },
  category: "core",
  qualities: ["endurance", "strength"],
  muscles: { primary: ["abdominals"], secondary: ["obliques", "front-shoulder", "glutes", "quadriceps"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Lie face down and put your forearms on the floor, elbows under your shoulders.",
      pt: "Deita-te de barriga para baixo e põe os antebraços no chão, com os cotovelos por baixo dos ombros.",
    },
    {
      en: "Tuck your toes and lift your body until it is one straight line from head to heels.",
      pt: "Apoia as pontas dos pés e levanta o corpo até formar uma linha reta da cabeça aos calcanhares.",
    },
    {
      en: "Squeeze your glutes, brace your stomach as if about to be poked, and push the floor away with your forearms.",
      pt: "Contrai os glúteos, firma a barriga como se te fossem tocar nela e empurra o chão com os antebraços.",
    },
    {
      en: "Hold for the prescribed seconds, breathing steadily, then lower your knees to rest.",
      pt: "Mantém durante os segundos indicados, a respirar de forma regular, e depois pousa os joelhos para descansar.",
    },
  ],
  mistakes: [
    {
      en: "Hips sagging, which loads the lower back: squeeze the glutes and tuck the pelvis slightly.",
      pt: "Anca a cair, o que carrega a zona lombar: contrai os glúteos e encaixa ligeiramente a bacia.",
    },
    {
      en: "Hips high in a tent: lower them until the body is straight.",
      pt: "Anca alta, em tenda: desce-a até o corpo ficar direito.",
    },
    {
      en: "Holding the breath: breathe slowly; if you cannot, the hold is too long.",
      pt: "Suster a respiração: respira devagar; se não conseguires, a posição está a durar demasiado.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily through the nose and mouth; never hold your breath.",
    pt: "Respira devagar e de forma regular, pelo nariz e pela boca; nunca sustenhas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Hold it from the knees, or with the forearms on a table.",
        pt: "Faz de joelhos, ou com os antebraços numa mesa.",
      },
    },
  ],
  harder: [{ exercise: "plank-shoulder-tap" }, { exercise: "bear-crawl-hold" }, { exercise: "hollow-hold" }],
  kneeNote: {
    en: "The knees stay straight and only hold the line. If you rest on the knees between holds, use a folded towel. Stop if anything hurts sharply, or if pain grows past 3 out of 10.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha. Se descansares de joelhos entre posições, usa uma toalha dobrada. Para se sentires uma dor aguda, ou se a dor passar de 3 em 10.",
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
          arm: { near: { upper: 0, lower: 90 }, far: { upper: 0, lower: 90 } },
          leg: {
            near: { to: { x: 14, y: 85 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 85 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
