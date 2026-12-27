import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const HAND = { x: 53, y: 52 };
const ANKLE = { x: 11, y: 90 };

/**
 * The table row (inverted row): lying under a sturdy table and pulling the chest up to its edge, the main pulling
 * exercise of a home without a bar.
 *
 * @example
 * TABLE_ROW.title.en; // "Table Row"
 */
export const TABLE_ROW: TrainingExercise = {
  identifier: "table-row",
  title: { en: "Table Row", pt: "Remada Invertida na Mesa" },
  description: {
    en: "Lie under a sturdy table, hold its edge and pull your chest up to it. Without a bar this is the closest thing to a real row: it trains the upper back, the lats and the biceps. Loads at home stay light, so the work comes from slow lowering, a pause at the top and sets taken close to failure.",
    pt: "Deita-te debaixo de uma mesa resistente, agarra a borda e puxa o peito até ela. Sem barra, é o mais parecido com uma remada a sério: trabalha a parte de cima das costas, os dorsais e os bíceps. Em casa as cargas são leves, por isso o trabalho vem da descida lenta, de uma pausa em cima e de séries levadas perto da falha.",
  },
  category: "pull",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: {
    primary: ["upper-back", "lats", "biceps"],
    secondary: ["rear-shoulder", "forearm", "abdominals", "glutes"],
  },
  equipment: ["table", "floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Check the table first: solid, heavy, legs that can't fold, and it must not tip when you pull on its edge. A dining table pushed against a wall is ideal.",
      pt: "Verifica primeiro a mesa: firme, pesada, com pernas que não dobram, e não pode tombar quando puxas pela borda. Uma mesa de jantar encostada à parede é o ideal.",
    },
    {
      en: "Lie on your back under the table with your chest under its edge, knees bent and feet flat on the floor.",
      pt: "Deita-te de costas debaixo da mesa, com o peito por baixo da borda, os joelhos dobrados e os pés bem assentes no chão.",
    },
    {
      en: "Hold the edge with both hands, shoulder-width apart, and lift your hips so your body is straight from knees to shoulders.",
      pt: "Agarra a borda com as duas mãos, à largura dos ombros, e levanta a anca para o corpo ficar direito dos joelhos aos ombros.",
    },
    {
      en: "Squeeze your shoulder blades together and pull your chest up to the edge, elbows going back along your ribs; pause for one second.",
      pt: "Junta as omoplatas e puxa o peito até à borda, com os cotovelos a irem para trás junto às costelas; faz uma pausa de um segundo.",
    },
    {
      en: "Lower yourself slowly, over three seconds, until your arms are straight again.",
      pt: "Desce devagar, durante três segundos, até os braços voltarem a ficar esticados.",
    },
  ],
  mistakes: [
    {
      en: "Hips sagging toward the floor: squeeze your glutes and keep the line from knees to shoulders.",
      pt: "Anca a descair para o chão: contrai os glúteos e mantém a linha dos joelhos aos ombros.",
    },
    {
      en: "Shrugging the shoulders up to the ears: pull the shoulder blades down and back before each pull.",
      pt: "Encolher os ombros até às orelhas: leva as omoplatas para baixo e para trás antes de cada puxada.",
    },
    {
      en: "Dropping fast after the pull: the lowering is half the work; count three seconds down.",
      pt: "Cair depressa depois da puxada: a descida é metade do trabalho; conta três segundos a descer.",
    },
  ],
  breathing: {
    en: "Breathe out as you pull up, breathe in as you lower.",
    pt: "Expira ao puxar e inspira ao descer.",
  },
  easier: [{ exercise: "table-scapular-pull" }, { exercise: "door-towel-row" }],
  harder: [
    {
      text: {
        en: "Straighten your legs so you pull more of your weight, then rest your heels on a chair.",
        pt: "Estica as pernas para puxares mais do teu peso e, depois, apoia os calcanhares numa cadeira.",
      },
    },
    { exercise: "one-arm-table-row" },
  ],
  kneeNote: {
    en: "With bent knees the knees only hold the bridge; keep the feet flat and the knees pointing at the ceiling, not falling in or out. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Com os joelhos dobrados, eles só seguram a ponte; mantém os pés assentes e os joelhos a apontar para o teto, sem caírem para dentro nem para fora. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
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
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { to: HAND, bend: "counterclockwise" } },
          leg: {
            near: { to: ANKLE, bend: "clockwise", foot: -90 },
            far: { to: ANKLE, bend: "clockwise", foot: -90 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 33, y: 66 },
          torso: 100,
          head: 100,
          arm: { near: { to: HAND, bend: "counterclockwise" }, far: { to: HAND, bend: "counterclockwise" } },
          leg: {
            near: { to: ANKLE, bend: "clockwise", foot: -90 },
            far: { to: ANKLE, bend: "clockwise", foot: -90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009", "schoenfeld-2017"],
};
