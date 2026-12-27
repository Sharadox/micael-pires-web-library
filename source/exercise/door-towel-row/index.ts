import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ANKLE = { x: 71, y: 89 };
const LEG = { to: ANKLE, bend: "counterclockwise", foot: 90 } as const;

/**
 * The door towel row: a towel looped around the handles of a closed, locked door, leaning back and rowing the body
 * toward it.
 *
 * @example
 * DOOR_TOWEL_ROW.title.en; // "Door Towel Row"
 */
export const DOOR_TOWEL_ROW: TrainingExercise = {
  identifier: "door-towel-row",
  title: { en: "Door Towel Row", pt: "Remada com Toalha na Porta" },
  description: {
    en: "A towel around both handles of a solid, closed door becomes a rowing handle: lean back with straight arms and pull your chest to the door. The more you lean, the harder it gets. It can't load the back like a gym row, so make each repetition slow, with a pause, and take the sets close to failure.",
    pt: "Uma toalha à volta dos dois puxadores de uma porta resistente e fechada passa a ser uma pega de remada: inclina-te para trás com os braços esticados e puxa o peito até à porta. Quanto mais te inclinas, mais difícil fica. Não carrega as costas como uma remada no ginásio, por isso faz cada repetição devagar, com pausa, e leva as séries perto da falha.",
  },
  category: "pull",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["upper-back", "lats", "biceps"], secondary: ["rear-shoulder", "forearm", "abdominals"] },
  equipment: ["door", "towel"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Loop a strong towel around the handles on both sides of a solid door, close it and lock it (or have the side with the key away from you, so the door pulls shut against its frame).",
      pt: "Passa uma toalha forte à volta dos puxadores dos dois lados de uma porta resistente, fecha-a e tranca-a (ou fica do lado em que a porta fecha contra o aro, para ela não abrir quando puxas).",
    },
    {
      en: "Test the hold with a gentle lean first. Stand facing the door with your feet close to it, hip-width apart, holding one end of the towel in each hand.",
      pt: "Testa primeiro a pega com uma inclinação suave. Fica de frente para a porta com os pés perto dela, à largura da anca, com uma ponta da toalha em cada mão.",
    },
    {
      en: "Walk your hands up the towel and lean back until your arms are straight, body in one line from heels to head.",
      pt: "Ajusta as mãos na toalha e inclina-te para trás até os braços ficarem esticados, com o corpo numa linha dos calcanhares à cabeça.",
    },
    {
      en: "Squeeze your shoulder blades together and pull your chest toward your hands, elbows back by your ribs; pause one second.",
      pt: "Junta as omoplatas e puxa o peito em direção às mãos, com os cotovelos para trás junto às costelas; faz uma pausa de um segundo.",
    },
    {
      en: "Lower yourself back over three seconds until your arms are straight again.",
      pt: "Volta para trás durante três segundos, até os braços ficarem novamente esticados.",
    },
  ],
  mistakes: [
    {
      en: "Bending at the hips instead of staying in one line: squeeze your glutes and keep the body straight like a plank.",
      pt: "Dobrar pela anca em vez de ficar numa linha: contrai os glúteos e mantém o corpo direito como numa prancha.",
    },
    {
      en: "Pulling with the arms only: start each repetition by pulling the shoulder blades back, then bend the elbows.",
      pt: "Puxar só com os braços: começa cada repetição por levar as omoplatas para trás e só depois dobra os cotovelos.",
    },
    {
      en: "Trusting a door that opens toward you or a thin towel: use a solid, locked door and a thick towel, and test it before every set.",
      pt: "Confiar numa porta que abre na tua direção ou numa toalha fina: usa uma porta resistente e trancada e uma toalha grossa, e testa antes de cada série.",
    },
  ],
  breathing: {
    en: "Breathe out as you pull in, breathe in as you lean back.",
    pt: "Expira ao puxar e inspira ao voltar para trás.",
  },
  easier: [
    {
      text: {
        en: "Stand more upright, with your feet a step farther from the door, so you lift less of your weight.",
        pt: "Fica mais direito, com os pés um passo mais longe da porta, para levantares menos do teu peso.",
      },
    },
    { exercise: "door-frame-row" },
  ],
  harder: [{ exercise: "table-row" }, { exercise: "one-arm-table-row" }],
  kneeNote: {
    en: "Keep your knees soft, not locked, and your feet flat; the knees don't bend under load here. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Mantém os joelhos ligeiramente soltos, sem os trancar, e os pés assentes; aqui os joelhos não dobram com carga. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "door", x: 80 }, { kind: "towel", from: "near-hand", to: { x: 79, y: 52 } }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 55.8, y: 56.4 },
          torso: -155,
          head: -160,
          arm: {
            near: { to: { x: 69, y: 42.5 }, bend: "clockwise" },
            far: { to: { x: 69, y: 42.5 }, bend: "clockwise" },
          },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 64.8, y: 53.6 },
          torso: -170,
          head: -175,
          arm: {
            near: { to: { x: 70, y: 39 }, bend: "clockwise" },
            far: { to: { x: 70, y: 39 }, bend: "clockwise" },
          },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009", "schoenfeld-2017"],
};
