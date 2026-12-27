import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The towel isometric pull: sitting with a towel around the soles of the feet and rowing it as hard as possible
 * without moving.
 *
 * @example
 * TOWEL_ISOMETRIC_PULL.measure; // "seconds"
 */
export const TOWEL_ISOMETRIC_PULL: TrainingExercise = {
  identifier: "towel-isometric-pull",
  title: { en: "Towel Isometric Pull", pt: "Puxada Isométrica com Toalha" },
  description: {
    en: "Sit with your legs out, loop a towel around the soles of your feet and pull it toward your stomach as hard as you can while the legs push back, so nothing moves. An isometric (still) effort lets the back work near its maximum, which home rows can't, and it is easy on the joints.",
    pt: "Senta-te com as pernas esticadas, passa uma toalha à volta das plantas dos pés e puxa-a em direção à barriga com toda a força, enquanto as pernas empurram para a frente, de modo que nada se mexe. Um esforço isométrico (parado) deixa as costas trabalharem perto do máximo, o que as remadas em casa não conseguem, e é suave para as articulações.",
  },
  category: "pull",
  qualities: ["strength"],
  muscles: { primary: ["upper-back", "lats", "biceps"], secondary: ["rear-shoulder", "forearm", "lower-back"] },
  equipment: ["towel", "floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Sit tall on the floor with your legs straight in front of you, knees soft.",
      pt: "Senta-te direito no chão com as pernas esticadas à frente, os joelhos soltos.",
    },
    {
      en: "Loop a folded towel around the soles of both feet and hold one end in each hand, elbows bent at your sides.",
      pt: "Passa uma toalha dobrada à volta das plantas dos dois pés e segura uma ponta em cada mão, com os cotovelos dobrados junto ao corpo.",
    },
    {
      en: "Pull your shoulder blades back and down, then pull the towel toward your stomach while your feet push it away, slowly building up to a hard effort over two seconds.",
      pt: "Leva as omoplatas para trás e para baixo e depois puxa a toalha em direção à barriga enquanto os pés a empurram, aumentando a força aos poucos durante dois segundos.",
    },
    {
      en: "Hold the hard pull without moving, sitting tall, then let go slowly and rest.",
      pt: "Mantém a puxada forte sem te mexeres, sentado direito, e depois larga devagar e descansa.",
    },
  ],
  mistakes: [
    {
      en: "Rounding the back and leaning away: sit tall on your sit bones, chest up.",
      pt: "Arredondar as costas e inclinar para trás: senta-te direito sobre os ísquios, com o peito para cima.",
    },
    {
      en: "Jerking into the pull: build the effort smoothly and let go smoothly.",
      pt: "Puxar de repente: aumenta a força com suavidade e larga com suavidade.",
    },
    {
      en: "Holding your breath for the whole hold: keep breathing in short, steady breaths.",
      pt: "Prender a respiração durante todo o tempo: continua a respirar com respirações curtas e regulares.",
    },
  ],
  breathing: {
    en: "Keep breathing steadily through the hold; never hold your breath.",
    pt: "Continua a respirar com calma durante todo o tempo; nunca prendas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Pull at about half effort, or bend your knees a little if the back of your legs feels tight.",
        pt: "Puxa com cerca de metade da força, ou dobra um pouco os joelhos se sentires a parte de trás das pernas presa.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Hold for longer, then pull with one arm at a time, both hands on one end.",
        pt: "Mantém durante mais tempo e depois puxa com um braço de cada vez, com as duas mãos numa só ponta.",
      },
    },
    { exercise: "door-frame-row" },
  ],
  kneeNote: {
    en: "Keep the knees soft, never forced straight; bend them a little if the back of the knee pulls. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Mantém os joelhos soltos, nunca forçados a esticar; dobra-os um pouco se sentires puxar atrás do joelho. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }, { kind: "towel", from: "near-hand", to: { x: 69, y: 85 } }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseGround(
        poseReach(
          {
            hip: { x: 32, y: 88 },
            torso: -170,
            head: -175,
            arm: {
              near: { to: { x: 44, y: 72 }, bend: "clockwise" },
              far: { to: { x: 44, y: 72 }, bend: "clockwise" },
            },
            leg: {
              near: { upper: 92, lower: 88, foot: 175 },
              far: { upper: 92, lower: 88, foot: 175 },
            },
          },
          "right",
        ),
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
