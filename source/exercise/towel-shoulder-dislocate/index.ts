import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { STANDING_HIP_HEIGHT } from "@sharadox/training-web-library/segment-length";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

const standing = (arm: number): Pose => ({
  hip: { x: 50, y: STANDING_HIP_HEIGHT },
  torso: 180,
  head: 180,
  arm: { near: { upper: arm, lower: arm }, far: { upper: arm, lower: arm } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
});

/**
 * Towel shoulder dislocate: holding a towel wide with straight arms, the arms sweep from the front of the hips over
 * the head to behind the back, a full turn of the shoulders.
 *
 * @example
 * TOWEL_SHOULDER_DISLOCATE.equipment; // ["towel"]
 */
export const TOWEL_SHOULDER_DISLOCATE: TrainingExercise = {
  identifier: "towel-shoulder-dislocate",
  title: { en: "Towel Shoulder Dislocate", pt: "Rotação dos Ombros com Toalha" },
  description: {
    en: "Holding a long towel wide with straight arms, you sweep it from in front of your hips, over your head, to behind your back and back again. Despite the name nothing dislocates: it moves the shoulders through their whole circle and opens a chest rounded by the desk.",
    pt: "A segurar uma toalha comprida com as mãos afastadas e os braços esticados, levas a toalha da frente da anca, por cima da cabeça, até atrás das costas, e de volta. Apesar do nome em inglês nada se desloca: mexe os ombros em todo o círculo e abre o peito fechado pela secretária.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["front-shoulder", "chest"], secondary: ["rear-shoulder", "upper-back", "lats"] },
  equipment: ["towel"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand tall holding a long towel (or a belt) in both hands, much wider than your shoulders, arms straight in front of your hips.",
      pt: "Fica de pé, direito, a segurar uma toalha comprida (ou um cinto) com as duas mãos, bem mais afastadas do que os ombros, braços esticados à frente da anca.",
    },
    {
      en: "Brace your stomach and slowly raise the towel in front of you and over your head, arms straight.",
      pt: "Firma a barriga e levanta a toalha devagar à tua frente e por cima da cabeça, com os braços esticados.",
    },
    {
      en: "Keep going back and down until the towel touches your lower back, only as far as it moves freely.",
      pt: "Continua para trás e para baixo até a toalha tocar na zona lombar, só até onde se mexer livremente.",
    },
    {
      en: "Return the same way to the front; ten slow repetitions, moving the hands closer over the weeks.",
      pt: "Volta pelo mesmo caminho até à frente; dez repetições lentas, aproximando as mãos ao longo das semanas.",
    },
  ],
  mistakes: [
    {
      en: "Bending the elbows to squeeze past the hardest point: widen the grip instead.",
      pt: "Dobrar os cotovelos para passar o ponto mais difícil: afasta mais as mãos.",
    },
    {
      en: "Arching the lower back as the arms go overhead: brace the stomach and keep the ribs down.",
      pt: "Arquear a zona lombar quando os braços passam por cima da cabeça: firma a barriga e mantém as costelas em baixo.",
    },
    {
      en: "Forcing through a pinch at the front of the shoulder: widen the grip and slow down; it should never hurt.",
      pt: "Forçar com um aperto à frente do ombro: afasta mais as mãos e abranda; nunca deve doer.",
    },
  ],
  breathing: {
    en: "Breathe in as the towel rises overhead, breathe out as it goes behind you.",
    pt: "Inspira quando a toalha sobe por cima da cabeça e expira quando passa para trás.",
  },
  easier: [
    { exercise: "arm-circle" },
    {
      text: {
        en: "Go only up to overhead and back to the front, with a very wide grip.",
        pt: "Vai só até por cima da cabeça e volta à frente, com as mãos muito afastadas.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "A narrower grip, a few centimeters at a time, still with straight arms all the way around.",
        pt: "Mãos mais próximas, poucos centímetros de cada vez, sempre com os braços esticados à volta toda.",
      },
    },
    { exercise: "reverse-snow-angel" },
  ],
  kneeNote: {
    en: "The knees stay soft and still; stand with the feet hip-width apart and don't lock them backward.",
    pt: "Os joelhos ficam soltos e quietos; fica com os pés à largura da anca e não os tranques para trás.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [standing(20), standing(180), standing(335)],
  },
};
