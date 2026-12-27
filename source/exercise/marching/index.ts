import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * Marching on the spot: knees up, arms swinging, the gentlest way to warm the body before training.
 *
 * @example
 * MARCHING.measure; // "seconds"
 */
export const MARCHING: TrainingExercise = {
  identifier: "marching",
  title: { en: "Marching on the Spot", pt: "Marcha no Lugar" },
  description: {
    en: "March in place, lifting each knee toward hip height and swinging the opposite arm. It raises the heart rate and warms the hips, knees and ankles without any impact, which is why every session starts with it.",
    pt: "Marcha no lugar, a levantar cada joelho em direção à altura da anca e a balançar o braço do lado oposto. Sobe o ritmo cardíaco e aquece as ancas, os joelhos e os tornozelos sem nenhum impacto, e por isso todas as sessões começam por aqui.",
  },
  category: "warm-up",
  qualities: ["cardio", "balance", "mobility"],
  muscles: { primary: ["hip-flexors", "heart-and-lungs"], secondary: ["calves", "abdominals", "glutes"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Stand tall, feet hip-width apart, arms bent at about a right angle.",
      pt: "Fica de pé e direito, com os pés à largura da anca e os braços dobrados em ângulo reto.",
    },
    {
      en: "Lift one knee toward hip height, landing softly on the ball of the foot as it comes down.",
      pt: "Levanta um joelho em direção à altura da anca e pousa o pé suavemente, primeiro na parte da frente.",
    },
    {
      en: "Swing the opposite arm forward as each knee rises, like walking.",
      pt: "Balança o braço do lado oposto para a frente quando cada joelho sobe, como ao caminhar.",
    },
    {
      en: "Start slowly and speed up a little over the first minute, standing tall throughout.",
      pt: "Começa devagar e acelera um pouco ao longo do primeiro minuto, sempre direito.",
    },
  ],
  mistakes: [
    {
      en: "Leaning back to lift the knees higher: lift only as high as you can while standing tall.",
      pt: "Inclinar para trás para subir mais os joelhos: sobe só até onde consegues sem perder a postura.",
    },
    {
      en: "Stamping the feet down: land quietly, as if on a thin floor.",
      pt: "Bater com os pés no chão: pousa sem fazer barulho, como num chão fino.",
    },
    {
      en: "Same arm and leg together: swing the arm opposite to the rising knee.",
      pt: "Mexer o braço e a perna do mesmo lado: balança o braço oposto ao joelho que sobe.",
    },
  ],
  breathing: {
    en: "Breathe easily through the nose and mouth; you should be able to talk.",
    pt: "Respira à vontade pelo nariz e pela boca; deves conseguir falar.",
  },
  easier: [
    {
      text: {
        en: "Lift the knees lower, with a hand on a wall for balance.",
        pt: "Levanta menos os joelhos, com uma mão na parede para te equilibrares.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "March faster with a strong arm drive, or hold each knee up for a second to train balance.",
        pt: "Marcha mais depressa com os braços a puxar com força, ou mantém cada joelho em cima um segundo para treinar o equilíbrio.",
      },
    },
    { exercise: "boxer-shuffle" },
  ],
  kneeNote: {
    en: "Raise the knee straight forward, not across the body, and land on a soft knee, never a locked one. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Sobe o joelho a direito para a frente, sem cruzar o corpo, e pousa com o joelho solto, nunca trancado. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }],
    highlight: ["near-knee"],
    poses: [
      poseGround(
        {
          hip: { x: 48, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: -30, lower: 60 }, far: { upper: 35, lower: 125 } },
          leg: { near: { upper: 75, lower: 0, foot: 70 }, far: { upper: 0, lower: 0, foot: 90 } },
        },
        "right",
      ),
      poseGround(
        {
          hip: { x: 48, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 35, lower: 125 }, far: { upper: -30, lower: 60 } },
          leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 75, lower: 0, foot: 70 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
