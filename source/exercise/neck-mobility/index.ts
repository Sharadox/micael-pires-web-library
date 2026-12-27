import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { STANDING_HIP_HEIGHT } from "@sharadox/training-web-library/segment-length";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";

const standing = (head: number): Pose => ({
  hip: { x: 50, y: STANDING_HIP_HEIGHT },
  torso: 180,
  head,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
});

/**
 * Neck mobility: chin tucks, gentle nods, turns and half circles that ease a neck held still in front of a screen.
 *
 * @example
 * NECK_MOBILITY.title.en; // "Neck Mobility"
 */
export const NECK_MOBILITY: TrainingExercise = {
  identifier: "neck-mobility",
  title: { en: "Neck Mobility", pt: "Mobilidade do Pescoço" },
  description: {
    en: "Slow chin tucks, nods, turns and half circles of the head, never forced. They ease a neck that spends hours still and pushed forward toward a screen.",
    pt: "Retrações do queixo, acenos, rotações e meios círculos da cabeça, lentos e nunca forçados. Aliviam um pescoço que passa horas parado e empurrado para a frente, em direção ao ecrã.",
  },
  category: "mobility",
  qualities: ["mobility"],
  muscles: { primary: ["neck"], secondary: ["upper-back"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand or sit tall, shoulders relaxed down. Glide your chin straight back, making a double chin, then release: five times.",
      pt: "Fica de pé ou sentado, direito, com os ombros descontraídos. Leva o queixo para trás em linha reta, fazendo papada, e solta: cinco vezes.",
    },
    {
      en: "Nod slowly: chin toward the chest, then back to looking ahead and a little up, without dropping the head back: five times.",
      pt: "Acena devagar: queixo em direção ao peito e depois de volta a olhar em frente e um pouco para cima, sem deixar a cabeça cair para trás: cinco vezes.",
    },
    {
      en: "Turn the head to look over one shoulder, then the other, as far as is comfortable: five each side.",
      pt: "Roda a cabeça para olhar por cima de um ombro e depois do outro, até onde for confortável: cinco para cada lado.",
    },
    {
      en: "Half circles: from ear toward one shoulder, roll the chin down across the chest to the other shoulder and back, never rolling the head backward: five times.",
      pt: "Meios círculos: com a orelha em direção a um ombro, rola o queixo pelo peito até ao outro ombro e volta, sem nunca rolar a cabeça para trás: cinco vezes.",
    },
  ],
  mistakes: [
    {
      en: "Full circles that roll the head backward: keep to half circles in front; the back of the neck doesn't like being cranked.",
      pt: "Círculos completos que rolam a cabeça para trás: fica-te pelos meios círculos à frente; a parte de trás do pescoço não gosta de ser forçada.",
    },
    {
      en: "Shrugging the shoulders up while moving the head: let them stay heavy and low.",
      pt: "Encolher os ombros enquanto mexes a cabeça: deixa-os pesados e em baixo.",
    },
    {
      en: "Moving fast or pushing into dizziness or pain: slow down, smaller range; stop if you feel dizzy or tingling in the arms.",
      pt: "Mexer depressa ou forçar até sentir tontura ou dor: abranda e faz mais pequeno; para se sentires tonturas ou formigueiro nos braços.",
    },
  ],
  breathing: {
    en: "Breathe slowly and normally the whole time; never hold your breath.",
    pt: "Respira devagar e normalmente o tempo todo; nunca prendas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Seated in your work chair, only chin tucks and turns, in a small range, a few times every hour.",
        pt: "Sentado na cadeira de trabalho, só retrações do queixo e rotações, numa amplitude pequena, algumas vezes a cada hora.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Chin tucks lying on your back, lifting the head a finger's width off the floor and holding 5 seconds, to strengthen the deep neck muscles.",
        pt: "Retrações do queixo deitado de costas, levantando a cabeça um dedo do chão e mantendo 5 segundos, para fortalecer os músculos profundos do pescoço.",
      },
    },
  ],
  kneeNote: {
    en: "Nothing for the knees here: stand with them soft, or sit, and do it between work blocks too.",
    pt: "Aqui não há nada para os joelhos: fica de pé com eles soltos, ou sentado, e faz também entre blocos de trabalho.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["neck"],
    poses: [standing(180), standing(145), standing(195)],
  },
};
