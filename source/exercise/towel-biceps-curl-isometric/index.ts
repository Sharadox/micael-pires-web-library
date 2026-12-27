import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

/**
 * The towel biceps curl hold: standing on a towel and curling its ends up against it without moving.
 *
 * @example
 * TOWEL_BICEPS_CURL_ISOMETRIC.measure; // "seconds"
 */
export const TOWEL_BICEPS_CURL_ISOMETRIC: TrainingExercise = {
  identifier: "towel-biceps-curl-isometric",
  title: { en: "Towel Biceps Curl Hold", pt: "Curl de Bíceps Isométrico com Toalha" },
  description: {
    en: "Stand on the middle of a towel, hold its ends with your elbows bent at a right angle and curl up as hard as you can; the towel doesn't move, your biceps do the work. With no weights at home, a still, hard effort is the simplest way to load the arms that pull.",
    pt: "Pisa o meio de uma toalha, segura as pontas com os cotovelos dobrados em ângulo reto e puxa para cima com toda a força; a toalha não se mexe e são os bíceps que trabalham. Sem pesos em casa, um esforço forte e parado é a forma mais simples de dar carga aos braços que puxam.",
  },
  category: "pull",
  qualities: ["strength"],
  muscles: { primary: ["biceps", "forearm"], secondary: ["front-shoulder", "abdominals"] },
  equipment: ["towel", "floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Stand on the middle of a long towel, feet hip-width apart, and hold one end in each hand, palms up.",
      pt: "Pisa o meio de uma toalha comprida, com os pés à largura da anca, e segura uma ponta em cada mão, com as palmas para cima.",
    },
    {
      en: "Shorten your grip until the towel is tight with your elbows at your sides, bent to a right angle.",
      pt: "Encurta a pega até a toalha ficar esticada com os cotovelos junto ao corpo, dobrados em ângulo reto.",
    },
    {
      en: "Curl up against the towel, building to a hard effort over two seconds, wrists straight and shoulders down.",
      pt: "Puxa para cima contra a toalha, aumentando a força durante dois segundos, com os pulsos direitos e os ombros em baixo.",
    },
    {
      en: "Hold the effort without moving, standing tall, then ease off slowly.",
      pt: "Mantém o esforço sem te mexeres, de pé e direito, e depois alivia devagar.",
    },
  ],
  mistakes: [
    {
      en: "Leaning back to pull harder: stand tall with your stomach braced; only the arms work.",
      pt: "Inclinar para trás para puxar mais: fica direito com a barriga firme; só os braços trabalham.",
    },
    {
      en: "Shrugging the shoulders: keep them down and away from your ears.",
      pt: "Encolher os ombros: mantém-nos em baixo, longe das orelhas.",
    },
    {
      en: "Bending the wrists back: keep them straight, in line with the forearms.",
      pt: "Dobrar os pulsos para trás: mantém-nos direitos, em linha com os antebraços.",
    },
  ],
  breathing: {
    en: "Breathe steadily through the hold; never hold your breath.",
    pt: "Respira com calma durante todo o tempo; nunca prendas a respiração.",
  },
  easier: [
    {
      text: {
        en: "Pull at half effort, or for shorter holds.",
        pt: "Puxa com metade da força, ou durante menos tempo.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "One arm at a time, then three holds at different angles (elbow almost straight, at a right angle, almost fully bent).",
        pt: "Um braço de cada vez e depois três paragens em ângulos diferentes (cotovelo quase esticado, em ângulo reto e quase todo dobrado).",
      },
    },
    { exercise: "table-row" },
  ],
  kneeNote: {
    en: "Stand with soft knees, not locked back; the legs only hold the towel down. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Fica de pé com os joelhos soltos, sem os trancar para trás; as pernas só seguram a toalha. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }, { kind: "towel", from: "near-hand", to: { x: 53, y: 90 } }],
    highlight: ["near-elbow"],
    poses: [
      poseGround(
        {
          hip: { x: 46, y: 54 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 95 }, far: { upper: 5, lower: 95 } },
          leg: { near: { upper: 2, lower: -2, foot: 90 }, far: { upper: 2, lower: -2, foot: 90 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
