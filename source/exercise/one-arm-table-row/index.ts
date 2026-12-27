import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const HAND = { x: 53, y: 52 };
const ANKLE = { x: 11, y: 90 };
const LEG = { to: ANKLE, bend: "clockwise", foot: -90 } as const;

/**
 * The one-arm table row: the table row with one hand, which doubles the load on the working side.
 *
 * @example
 * ONE_ARM_TABLE_ROW.perSide; // true
 */
export const ONE_ARM_TABLE_ROW: TrainingExercise = {
  identifier: "one-arm-table-row",
  title: { en: "One-Arm Table Row", pt: "Remada Invertida a Uma Mão" },
  description: {
    en: "The table row with one hand on the edge: one arm now pulls almost the weight two arms shared, the nearest thing to a heavy row without equipment, and the trunk must stop you from twisting. Use it once ten slow two-arm rows with straight legs feel easy.",
    pt: "A remada invertida na mesa com uma só mão na borda: um braço puxa agora quase o peso que dois partilhavam, o mais perto de uma remada pesada sem material, e o tronco tem de impedir que rodes. Usa-a quando dez remadas lentas a duas mãos, de pernas esticadas, já forem fáceis.",
  },
  category: "pull",
  qualities: ["strength", "muscle-growth"],
  muscles: {
    primary: ["upper-back", "lats", "biceps"],
    secondary: ["rear-shoulder", "forearm", "obliques", "abdominals"],
  },
  equipment: ["table", "floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Check that the table is solid and cannot tip, even when pulled at one corner, and lie under it with your chest below the edge, knees bent.",
      pt: "Confirma que a mesa é firme e não tomba, mesmo puxada por um canto, e deita-te debaixo dela com o peito por baixo da borda e os joelhos dobrados.",
    },
    {
      en: "Hold the edge with one hand in line with your shoulder; rest the other hand on your stomach.",
      pt: "Agarra a borda com uma mão alinhada com o ombro; pousa a outra mão na barriga.",
    },
    {
      en: "Lift your hips into a line, then pull your chest up to the edge without letting the body twist; pause one second.",
      pt: "Sobe a anca até ficares em linha e depois puxa o peito até à borda sem deixar o corpo rodar; faz uma pausa de um segundo.",
    },
    {
      en: "Lower over three seconds; finish every repetition on one side, then change hands.",
      pt: "Desce durante três segundos; faz todas as repetições de um lado e depois troca de mão.",
    },
  ],
  mistakes: [
    {
      en: "Rolling toward the working arm: keep both hips and shoulders level, as if balancing a glass on your stomach.",
      pt: "Rodar para o lado do braço que trabalha: mantém as duas ancas e os dois ombros nivelados, como se tivesses um copo em equilíbrio na barriga.",
    },
    {
      en: "Half repetitions: if your chest no longer reaches the edge, bend your knees more or go back to two hands.",
      pt: "Repetições a meio: se o peito já não chega à borda, dobra mais os joelhos ou volta às duas mãos.",
    },
    {
      en: "Pulling with the shoulder up by the ear: set the shoulder blade back and down before each pull.",
      pt: "Puxar com o ombro junto à orelha: leva a omoplata para trás e para baixo antes de cada puxada.",
    },
  ],
  breathing: {
    en: "Breathe out as you pull up, breathe in as you lower.",
    pt: "Expira ao puxar e inspira ao descer.",
  },
  easier: [
    { exercise: "table-row" },
    {
      text: {
        en: "Help a little with the other hand's fingertips on the edge.",
        pt: "Ajuda um pouco com as pontas dos dedos da outra mão na borda.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Straighten your legs, then add a three-second pause at the top.",
        pt: "Estica as pernas e depois junta uma pausa de três segundos em cima.",
      },
    },
  ],
  kneeNote: {
    en: "The bent knees only hold the bridge; keep the feet flat and the knees from falling in as you pull. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Os joelhos dobrados só seguram a ponte; mantém os pés assentes e não deixes os joelhos cair para dentro ao puxar. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "table", x: 51, width: 46, height: 38 }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 29, y: 72 },
          torso: 79,
          head: 85,
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { upper: -110, lower: 120 } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 33, y: 66 },
          torso: 100,
          head: 100,
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { upper: -100, lower: 130 } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009", "schoenfeld-2017"],
};
