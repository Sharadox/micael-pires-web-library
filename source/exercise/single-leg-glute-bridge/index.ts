import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ARMS_ON_FLOOR = {
  near: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
  far: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
} as const;
const NEAR_FOOT = { to: { x: 64, y: 89 }, bend: "counterclockwise", foot: 90 } as const;

/**
 * The single-leg glute bridge: the glute bridge on one foot, the other leg held out. Twice the load for the working
 * glute and a test of hip control, still without any knee bending under load.
 *
 * @example
 * SINGLE_LEG_GLUTE_BRIDGE.perSide; // true
 */
export const SINGLE_LEG_GLUTE_BRIDGE: TrainingExercise = {
  identifier: "single-leg-glute-bridge",
  title: { en: "Single-Leg Glute Bridge", pt: "Ponte de Glúteos a Uma Perna" },
  description: {
    en: "A glute bridge on one foot, with the other leg held straight in line with its thigh. It doubles the work for each glute and teaches the pelvis to stay level, the same control that keeps the knee from caving in when you run or climb stairs.",
    pt: "Uma ponte de glúteos apoiada num só pé, com a outra perna esticada na linha da coxa. Duplica o trabalho de cada glúteo e ensina a bacia a manter-se nivelada, o mesmo controlo que impede o joelho de cair para dentro quando corres ou sobes escadas.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["glutes", "hamstrings"], secondary: ["abdominals", "obliques", "lower-back"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your back with both knees bent and feet flat, then straighten one leg so both thighs stay side by side.",
      pt: "Deita-te de costas com os dois joelhos dobrados e os pés no chão e depois estica uma perna, mantendo as coxas lado a lado.",
    },
    {
      en: "Press your arms into the floor and brace your stomach so your pelvis stays level from side to side.",
      pt: "Pressiona os braços contra o chão e firma a barriga para a bacia ficar nivelada de um lado ao outro.",
    },
    {
      en: "Push through the heel on the floor to lift your hips until shoulder, hip and knee form a line, the straight leg rising with them.",
      pt: "Empurra o chão com o calcanhar apoiado para subir a anca até ombro, anca e joelho ficarem em linha, com a perna esticada a subir junto.",
    },
    {
      en: "Hold one second at the top, lower slowly for two to three seconds, do every repetition on this side, then switch.",
      pt: "Mantém um segundo em cima, desce devagar durante dois a três segundos, faz todas as repetições deste lado e depois troca.",
    },
  ],
  mistakes: [
    {
      en: "The hip of the lifted leg dropping: lift less high and keep both hip bones level, like a tray you must not spill.",
      pt: "A anca do lado da perna levantada a descair: sobe menos e mantém os dois ossos da anca nivelados, como um tabuleiro que não podes entornar.",
    },
    {
      en: "Pushing with the lower back: brace your stomach and stop when your body is straight, without arching.",
      pt: "Empurrar com a zona lombar: firma a barriga e para quando o corpo estiver reto, sem arquear.",
    },
    {
      en: "The standing knee drifting inward: keep it pointing over your second toe for the whole repetition.",
      pt: "O joelho de apoio a fugir para dentro: mantém-no apontado para o segundo dedo do pé durante toda a repetição.",
    },
  ],
  breathing: {
    en: "Breathe out as you lift, breathe in as you lower.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [{ exercise: "glute-bridge" }],
  harder: [
    {
      text: {
        en: "Put the working foot on a low step, or do it as a single-leg hip thrust with your upper back on a sofa.",
        pt: "Põe o pé de apoio num degrau baixo, ou faz o exercício como uma elevação de anca a uma perna, com a parte de cima das costas num sofá.",
      },
    },
  ],
  kneeNote: {
    en: "The working knee stays still at about a right angle, so it carries load without moving. Keep it over the second toe; mild discomfort up to 3 out of 10 that settles by the next morning is acceptable, but sharp or growing pain means stop and go back to two feet.",
    pt: "O joelho de apoio fica parado, mais ou menos em ângulo reto, por isso suporta carga sem se mexer. Mantém-no sobre o segundo dedo do pé; um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável, mas dor aguda ou a aumentar significa parar e voltar aos dois pés.",
  },
  figure: {
    facing: "right",
    duration: 3.5,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 40, y: 85 },
          torso: -90,
          head: -90,
          arm: ARMS_ON_FLOOR,
          leg: { near: NEAR_FOOT, far: { upper: 125, lower: 125, foot: 180 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 40, y: 72 },
          torso: -62.5,
          head: -90,
          arm: ARMS_ON_FLOOR,
          leg: { near: NEAR_FOOT, far: { upper: 90, lower: 90, foot: 180 } },
        },
        "right",
      ),
    ],
  },
  sources: ["crossley-2016"],
};
