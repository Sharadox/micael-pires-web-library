import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const lying = (lower: number, foot: number): Pose =>
  poseReach(
    {
      hip: { x: 55, y: 85 },
      torso: -90,
      head: -90,
      arm: {
        near: { to: { x: 51, y: 74 }, bend: "counterclockwise" },
        far: { to: { x: 51, y: 74 }, bend: "counterclockwise" },
      },
      leg: { near: { upper: 172, lower, foot }, far: { upper: 90, lower: 90, foot: 180 } },
    },
    "right",
  );

/**
 * Hamstring floss: lying on the back holding behind one thigh, the knee straightens and bends slowly, moving the
 * hamstrings and the nerve behind them without long passive pulling.
 *
 * @example
 * HAMSTRING_FLOSS.measure; // "repetitions"
 */
export const HAMSTRING_FLOSS: TrainingExercise = {
  identifier: "hamstring-floss",
  title: { en: "Hamstring Floss", pt: "Mobilização dos Isquiotibiais" },
  description: {
    en: "Lying on your back, you hold behind one thigh and slowly straighten and bend that knee. It lengthens the hamstrings, tight from sitting, with a gentle moving stretch instead of a long hold.",
    pt: "Deitado de costas, seguras por trás de uma coxa e esticas e dobras devagar esse joelho. Alonga os isquiotibiais, encurtados por estar sentado, com um alongamento suave em movimento em vez de uma posição mantida.",
  },
  category: "mobility",
  qualities: ["flexibility", "mobility"],
  muscles: { primary: ["hamstrings"], secondary: ["calves", "glutes"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your back, both legs long, a thin cushion under your head if you like.",
      pt: "Deita-te de costas com as duas pernas esticadas e, se quiseres, uma almofada fina debaixo da cabeça.",
    },
    {
      en: "Lift one knee toward your chest and hold the back of that thigh with both hands, the knee bent.",
      pt: "Leva um joelho em direção ao peito e segura a parte de trás dessa coxa com as duas mãos, com o joelho dobrado.",
    },
    {
      en: "Slowly straighten the knee toward the ceiling until you feel a mild stretch behind the thigh, pulling the toes toward you.",
      pt: "Estica devagar o joelho em direção ao teto até sentires um alongamento suave atrás da coxa, puxando os dedos dos pés para ti.",
    },
    {
      en: "Bend the knee again; repeat ten slow times, then change legs.",
      pt: "Volta a dobrar o joelho; repete dez vezes devagar e depois troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "Snapping the knee straight: straighten over about two seconds, stopping at a mild stretch.",
      pt: "Esticar o joelho de repente: estica durante cerca de dois segundos, parando num alongamento suave.",
    },
    {
      en: "Lifting the head and shoulders to pull harder: keep the head down and the hands just holding.",
      pt: "Levantar a cabeça e os ombros para puxar mais: mantém a cabeça no chão e as mãos só a segurar.",
    },
    {
      en: "Chasing a burning or tingling feeling down the leg: that is the nerve saying stop; make the range smaller.",
      pt: "Procurar uma sensação de ardor ou formigueiro pela perna abaixo: é o nervo a pedir para parar; faz a amplitude mais pequena.",
    },
  ],
  breathing: {
    en: "Breathe out as the knee straightens, breathe in as it bends.",
    pt: "Expira quando o joelho estica e inspira quando dobra.",
  },
  easier: [
    {
      text: {
        en: "Hold the thigh closer to the knee with the thigh tilted away from you, so the stretch is smaller.",
        pt: "Segura a coxa mais perto do joelho, com a coxa inclinada para longe de ti, para o alongamento ser mais pequeno.",
      },
    },
  ],
  harder: [
    { exercise: "single-leg-romanian-deadlift" },
    {
      text: {
        en: "Pull the thigh closer to the chest before straightening, and hold the end for three breaths.",
        pt: "Puxa a coxa mais para o peito antes de esticar e mantém o fim durante três respirações.",
      },
    },
  ],
  kneeNote: {
    en: "The knee carries no weight, so this is safe for sensitive knees. Straighten it without locking or forcing it, and keep any feeling behind the knee mild.",
    pt: "O joelho não suporta peso, por isso é seguro para joelhos sensíveis. Estica-o sem o trancar nem forçar e mantém suave qualquer sensação atrás do joelho.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-knee"],
    poses: [lying(90, 180), lying(176, 270)],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
