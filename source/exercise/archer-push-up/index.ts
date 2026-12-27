import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The archer push-up: lowering over one bent arm while the other stays straight, toward a one-arm push-up.
 *
 * @example
 * ARCHER_PUSH_UP.title.en; // "Archer Push-Up"
 */
export const ARCHER_PUSH_UP: TrainingExercise = {
  identifier: "archer-push-up",
  title: { en: "Archer Push-Up", pt: "Flexão Arqueiro" },
  description: {
    en: "A wide push-up where you lower toward one hand while the other arm stays straight out to the side, like drawing a bow. Most of your weight goes onto the bent arm: a step toward the one-arm push-up.",
    pt: "Uma flexão com as mãos afastadas em que desces para o lado de uma mão enquanto o outro braço fica esticado para o lado, como quem puxa um arco. A maior parte do peso vai para o braço dobrado: um passo para a flexão com um braço.",
  },
  category: "push",
  qualities: ["strength", "muscle-growth", "balance"],
  muscles: { primary: ["chest", "triceps", "front-shoulder"], secondary: ["abdominals", "obliques"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Start in a plank with your hands about twice shoulder-width apart, fingers turned slightly out.",
      pt: "Começa numa prancha com as mãos a cerca do dobro da largura dos ombros, com os dedos ligeiramente virados para fora.",
    },
    {
      en: "Shift your weight toward one hand and bend that elbow, keeping the other arm straight.",
      pt: "Passa o peso para uma das mãos e dobra esse cotovelo, mantendo o outro braço esticado.",
    },
    {
      en: "Lower your chest toward the bent arm's hand over two to three seconds, body straight.",
      pt: "Desce o peito em direção à mão do braço dobrado durante dois a três segundos, com o corpo direito.",
    },
    {
      en: "Push back up to the middle; finish all the repetitions on one side, then the other.",
      pt: "Empurra de volta para o meio; faz todas as repetições de um lado e depois do outro.",
    },
  ],
  mistakes: [
    {
      en: "Bending the straight arm: keep it locked, or move to a shorter version.",
      pt: "Dobrar o braço esticado: mantém-no bloqueado, ou passa para uma versão mais curta.",
    },
    {
      en: "Hips twisting toward the floor: brace the stomach and keep the hips square.",
      pt: "Anca a rodar para o chão: firma a barriga e mantém a anca nivelada.",
    },
    {
      en: "Going deeper than you can push out of: start with partial depth.",
      pt: "Descer mais do que consegues voltar a subir: começa com metade da profundidade.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [
    { exercise: "wide-push-up" },
    { text: { en: "Do it with the hands on a table.", pt: "Faz com as mãos numa mesa." } },
  ],
  harder: [
    {
      text: {
        en: "Slide the straight arm's hand further out, then work toward a one-arm push-up on a table.",
        pt: "Afasta mais a mão do braço esticado e depois avança para a flexão com um braço numa mesa.",
      },
    },
  ],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. From the knees, kneel on a folded towel. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. De joelhos, ajoelha-te numa toalha dobrada. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 3.5,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 48.8, y: 75 },
          torso: 104.8,
          head: 110,
          arm: { near: { to: { x: 70, y: 90 }, bend: "clockwise" }, far: { to: { x: 86, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 49.9, y: 81.5 },
          torso: 94.3,
          head: 99,
          arm: {
            near: { to: { x: 70, y: 90 }, bend: "clockwise" },
            far: { to: { x: 86, y: 90 }, bend: "counterclockwise" },
          },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["schoenfeld-2017"],
};
