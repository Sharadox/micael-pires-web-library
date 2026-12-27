import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const HAND = { x: 53, y: 52 };
const ANKLE = { x: 11, y: 90 };
const LEG = { to: ANKLE, bend: "clockwise", foot: -90 } as const;

/**
 * The table scapular pull: hanging under a table with straight arms and lifting the chest a little by squeezing the
 * shoulder blades together, the first step toward the table row.
 *
 * @example
 * TABLE_SCAPULAR_PULL.title.en; // "Table Scapular Pull"
 */
export const TABLE_SCAPULAR_PULL: TrainingExercise = {
  identifier: "table-scapular-pull",
  title: { en: "Table Scapular Pull", pt: "Retração das Omoplatas na Mesa" },
  description: {
    en: "Hang under a sturdy table with straight arms and lift your chest a few centimeters only by pulling your shoulder blades together, elbows still straight. It teaches the first part of every pull and strengthens the muscles between the shoulder blades that long hours at a computer leave weak.",
    pt: "Pendura-te debaixo de uma mesa resistente com os braços esticados e sobe o peito uns centímetros só por juntar as omoplatas, com os cotovelos sempre esticados. Ensina a primeira parte de qualquer puxada e fortalece os músculos entre as omoplatas que muitas horas ao computador deixam fracos.",
  },
  category: "pull",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["upper-back", "rear-shoulder"], secondary: ["lats", "forearm", "glutes"] },
  equipment: ["table", "floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Check that the table is solid and cannot tip, then lie under it with your chest below the edge, knees bent and feet flat.",
      pt: "Confirma que a mesa é firme e não pode tombar e depois deita-te debaixo dela com o peito por baixo da borda, os joelhos dobrados e os pés assentes.",
    },
    {
      en: "Hold the edge with both hands, shoulder-width apart, and lift your hips into a straight line from knees to shoulders, arms straight.",
      pt: "Agarra a borda com as duas mãos, à largura dos ombros, e sobe a anca até ficares numa linha reta dos joelhos aos ombros, com os braços esticados.",
    },
    {
      en: "Let your shoulders sink toward the floor, then pull the shoulder blades together and down so your chest rises a few centimeters, elbows staying straight.",
      pt: "Deixa os ombros descer em direção ao chão e depois junta as omoplatas e leva-as para baixo para o peito subir uns centímetros, com os cotovelos sempre esticados.",
    },
    {
      en: "Hold the squeeze for two seconds, then lower slowly.",
      pt: "Mantém o aperto dois segundos e depois desce devagar.",
    },
  ],
  mistakes: [
    {
      en: "Bending the elbows: it turns into a small row; keep the arms straight and move only the shoulder blades.",
      pt: "Dobrar os cotovelos: passa a ser uma pequena remada; mantém os braços esticados e mexe só as omoplatas.",
    },
    {
      en: "Shrugging toward the ears: pull the shoulder blades down toward your back pockets as they come together.",
      pt: "Encolher os ombros para as orelhas: leva as omoplatas para baixo, em direção aos bolsos de trás, enquanto as juntas.",
    },
    {
      en: "Letting the hips drop: squeeze your glutes to keep the line.",
      pt: "Deixar a anca cair: contrai os glúteos para manter a linha.",
    },
  ],
  breathing: {
    en: "Breathe out as you squeeze, breathe in as you lower.",
    pt: "Expira ao apertar e inspira ao descer.",
  },
  easier: [
    {
      text: {
        en: "Do it standing at a door frame or a wall, leaning back only a little.",
        pt: "Faz de pé, agarrado ao aro de uma porta, inclinado só um pouco para trás.",
      },
    },
    { exercise: "reverse-snow-angel" },
  ],
  harder: [{ exercise: "table-row" }],
  kneeNote: {
    en: "The bent knees only hold the bridge; keep the feet flat and the knees pointing up, not falling in. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Os joelhos dobrados só seguram a ponte; mantém os pés assentes e os joelhos a apontar para cima, sem caírem para dentro. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "table", x: 51, width: 46, height: 38 }],
    highlight: ["near-shoulder"],
    poses: [
      poseReach(
        {
          hip: { x: 29, y: 72 },
          torso: 79,
          head: 85,
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { to: HAND, bend: "counterclockwise" } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 29, y: 71 },
          torso: 80,
          head: 88,
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { to: HAND, bend: "counterclockwise" } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
