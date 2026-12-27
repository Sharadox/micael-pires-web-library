import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The incline push-up: a push-up with the hands on a sturdy table, between the wall and the floor.
 *
 * @example
 * INCLINE_PUSH_UP.title.en; // "Incline Push-Up"
 */
export const INCLINE_PUSH_UP: TrainingExercise = {
  identifier: "incline-push-up",
  title: { en: "Incline Push-Up", pt: "Flexão Inclinada" },
  description: {
    en: "A push-up with your hands on a sturdy table or kitchen counter. Raising the hands lightens the load, so you can practice a full, controlled range and build up to the floor.",
    pt: "Uma flexão com as mãos numa mesa firme ou na bancada da cozinha. Com as mãos mais altas, a carga fica mais leve, e podes praticar a amplitude toda, com controlo, até chegares ao chão.",
  },
  category: "push",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["chest", "triceps", "front-shoulder"], secondary: ["abdominals", "glutes"] },
  equipment: ["table"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Check the table is sturdy and will not slide: push it against a wall if you can.",
      pt: "Confirma que a mesa é firme e não escorrega: encosta-a a uma parede se puderes.",
    },
    {
      en: "Put your hands on its edge a little wider than your shoulders and walk your feet back until your body is straight.",
      pt: "Põe as mãos na borda, um pouco mais afastadas do que os ombros, e recua os pés até o corpo ficar direito.",
    },
    {
      en: "Brace your stomach and squeeze your glutes, heels lifted, so your body is one line from head to heels.",
      pt: "Firma a barriga e contrai os glúteos, com os calcanhares levantados, para o corpo formar uma linha da cabeça aos calcanhares.",
    },
    {
      en: "Lower your chest to the edge over two to three seconds, elbows about 45 degrees from your body.",
      pt: "Desce o peito até à borda durante dois a três segundos, com os cotovelos a uns 45 graus do corpo.",
    },
    {
      en: "Push back up until your arms are straight, keeping the line.",
      pt: "Empurra de volta até os braços ficarem esticados, sem perder a linha.",
    },
  ],
  mistakes: [
    {
      en: "Using a light table or chair that slides: use something heavy, or brace it against a wall.",
      pt: "Usar uma mesa ou cadeira leve que escorrega: usa algo pesado, ou encosta-o a uma parede.",
    },
    {
      en: "Hips sagging or piking up: squeeze the glutes and keep the body in a straight line.",
      pt: "Anca a cair ou a subir: contrai os glúteos e mantém o corpo numa linha reta.",
    },
    {
      en: "Stopping halfway: bring the chest all the way to the edge, as far as you can control.",
      pt: "Parar a meio: leva o peito até à borda, tão longe quanto consegues controlar.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [{ exercise: "wall-push-up" }],
  harder: [{ exercise: "knee-push-up" }, { exercise: "push-up" }],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. Keep the knees straight but not forced back. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. Mantém os joelhos esticados, sem os forçar para trás. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "table", x: 70, width: 28, height: 38 }, { kind: "floor" }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 34.6, y: 60.7 },
          torso: 132.4,
          head: 137,
          arm: { near: { to: { x: 75, y: 52 }, bend: "clockwise" }, far: { to: { x: 75, y: 52 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 8, y: 85 }, bend: "counterclockwise", foot: 20 },
            far: { to: { x: 8, y: 85 }, bend: "counterclockwise", foot: 20 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 38.8, y: 66.3 },
          torso: 121.2,
          head: 126,
          arm: { near: { to: { x: 75, y: 52 }, bend: "clockwise" }, far: { to: { x: 75, y: 52 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 8, y: 85 }, bend: "counterclockwise", foot: 20 },
            far: { to: { x: 8, y: 85 }, bend: "counterclockwise", foot: 20 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
