import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The chair dip: lowering and pushing up with the hands on a chair behind, for the triceps.
 *
 * @example
 * CHAIR_DIP.title.en; // "Chair Dip"
 */
export const CHAIR_DIP: TrainingExercise = {
  identifier: "chair-dip",
  title: { en: "Chair Dip", pt: "Afundo de Tríceps na Cadeira" },
  description: {
    en: "With your hands on the edge of a sturdy chair behind you, you lower your body a little and push it back up. It trains the triceps hard; done shallow, with the shoulders down, it stays kind to the shoulders.",
    pt: "Com as mãos na borda de uma cadeira firme atrás de ti, desces um pouco o corpo e voltas a empurrá-lo para cima. Trabalha bem os tríceps; feito pouco fundo e com os ombros em baixo, é suave para os ombros.",
  },
  category: "push",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["triceps"], secondary: ["chest", "front-shoulder"] },
  equipment: ["chair"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Brace a sturdy chair against a wall and sit on its front edge, hands beside your hips, fingers forward.",
      pt: "Encosta uma cadeira firme a uma parede e senta-te na borda da frente, com as mãos ao lado da anca e os dedos para a frente.",
    },
    {
      en: "Slide your hips just off the seat, knees bent and feet flat on the floor, arms straight.",
      pt: "Desliza a anca para fora do assento, com os joelhos dobrados, os pés bem assentes no chão e os braços esticados.",
    },
    {
      en: "Keeping your shoulders down and back, bend your elbows straight backward to lower your hips over two to three seconds.",
      pt: "Com os ombros em baixo e para trás, dobra os cotovelos diretamente para trás para descer a anca durante dois a três segundos.",
    },
    {
      en: "Stop when your upper arms are level with the floor or sooner, then push back up to straight arms.",
      pt: "Para quando os braços ficarem paralelos ao chão, ou antes, e empurra de volta até os esticar.",
    },
  ],
  mistakes: [
    {
      en: "Dipping too deep, which stretches the front of the shoulder: stop at upper arms level with the floor, or higher.",
      pt: "Descer demasiado, o que estica a frente do ombro: para com os braços paralelos ao chão, ou mais acima.",
    },
    {
      en: "Shoulders rolling forward and up to the ears: keep the chest open and the shoulders pulled down.",
      pt: "Ombros a rolar para a frente e a subir até às orelhas: mantém o peito aberto e os ombros puxados para baixo.",
    },
    {
      en: "Hips drifting away from the chair: keep your back close to the seat.",
      pt: "Anca a afastar-se da cadeira: mantém as costas perto do assento.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [
    {
      text: {
        en: "Bend your knees more and bring your feet closer, or lower only halfway.",
        pt: "Dobra mais os joelhos e aproxima os pés, ou desce só até meio.",
      },
    },
    { exercise: "diamond-push-up" },
  ],
  harder: [
    { text: { en: "Straighten your legs, heels on the floor.", pt: "Estica as pernas, com os calcanhares no chão." } },
    { exercise: "diamond-push-up" },
  ],
  kneeNote: {
    en: "Keep the knees bent at about 90 degrees with the feet flat, knees over the second toe; the legs only steady you. If the front of the shoulder hurts, skip this exercise and do the diamond push-up instead. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain means stop.",
    pt: "Mantém os joelhos dobrados a cerca de 90 graus com os pés bem assentes, os joelhos alinhados com o segundo dedo do pé; as pernas só te equilibram. Se a frente do ombro doer, salta este exercício e faz a flexão diamante. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, é aceitável; dor aguda significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "chair", x: 20 }, { kind: "floor" }],
    highlight: ["near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 36, y: 72 },
          torso: 178,
          head: 180,
          arm: { near: { to: { x: 33, y: 70 }, bend: "clockwise" }, far: { to: { x: 33, y: 70 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 64, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { to: { x: 64, y: 90 }, bend: "counterclockwise", foot: 90 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 37.5, y: 82 },
          torso: 176,
          head: 180,
          arm: { near: { to: { x: 33, y: 70 }, bend: "clockwise" }, far: { to: { x: 33, y: 70 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 64, y: 90 }, bend: "counterclockwise", foot: 90 },
            far: { to: { x: 64, y: 90 }, bend: "counterclockwise", foot: 90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
