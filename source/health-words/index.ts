import type { Equipment, ExerciseCategory, Muscle, Quality } from "@sharadox/training-web-library/exercise/type";
import type { SessionKind } from "@sharadox/training-web-library/program/type";
import type { FoodCategory } from "@sharadox/nutrition-web-library/food/type";
import type { HealthText } from "@sharadox/micael-pires-web-library/health-locale/type";

/** What a word list of a fixed set of names looks like. */
type NameWords<Name extends string> = Readonly<Record<Name, HealthText>>;

/** The names of what an exercise builds. */
export const QUALITY_WORDS: NameWords<Quality> = {
  strength: { en: "Strength", pt: "Força" },
  endurance: { en: "Endurance", pt: "Resistência" },
  cardio: { en: "Cardio", pt: "Cardio" },
  mobility: { en: "Mobility", pt: "Mobilidade" },
  flexibility: { en: "Flexibility", pt: "Flexibilidade" },
  agility: { en: "Agility", pt: "Agilidade" },
  balance: { en: "Balance", pt: "Equilíbrio" },
  power: { en: "Power", pt: "Potência" },
  "muscle-growth": { en: "Muscle Growth", pt: "Crescimento Muscular" },
};

/** The names of the exercise categories, with a sentence each for the library's sections. */
export const CATEGORY_WORDS: NameWords<ExerciseCategory> = {
  push: { en: "Push", pt: "Empurrar" },
  pull: { en: "Pull", pt: "Puxar" },
  legs: { en: "Legs", pt: "Pernas" },
  core: { en: "Core", pt: "Core" },
  mobility: { en: "Mobility", pt: "Mobilidade" },
  prehab: { en: "Joint Care", pt: "Cuidado das Articulações" },
  cardio: { en: "Cardio", pt: "Cardio" },
  agility: { en: "Agility", pt: "Agilidade" },
  "warm-up": { en: "Warm-Up", pt: "Aquecimento" },
};

/** What each category of exercises is for, in one sentence. */
export const CATEGORY_DESCRIPTIONS: NameWords<ExerciseCategory> = {
  push: {
    en: "Pressing away from you: chest, shoulders and triceps.",
    pt: "Empurrar para longe: peito, ombros e tríceps.",
  },
  pull: { en: "Pulling toward you: back, biceps and grip.", pt: "Puxar para si: costas, bíceps e pega." },
  legs: {
    en: "Squats, lunges and hinges, kind to the knees.",
    pt: "Agachamentos, afundos e flexões da anca, amigos dos joelhos.",
  },
  core: {
    en: "The trunk that keeps every other movement steady.",
    pt: "O tronco que mantém estável todo o outro movimento.",
  },
  mobility: { en: "Range of motion to keep for life.", pt: "Amplitude de movimento para manter a vida toda." },
  prehab: {
    en: "Small exercises that keep knees, ankles and shoulders sound.",
    pt: "Pequenos exercícios que mantêm joelhos, tornozelos e ombros saudáveis.",
  },
  cardio: { en: "Running and walking for the heart and lungs.", pt: "Corrida e marcha para o coração e os pulmões." },
  agility: {
    en: "Quick feet and coordination, the base for boxing one day.",
    pt: "Pés rápidos e coordenação, a base para o boxe um dia.",
  },
  "warm-up": { en: "Gentle movements that get the body ready.", pt: "Movimentos suaves que preparam o corpo." },
};

/** The names of the muscles. */
export const MUSCLE_WORDS: NameWords<Muscle> = {
  chest: { en: "Chest", pt: "Peito" },
  "front-shoulder": { en: "Front Shoulder", pt: "Ombro Anterior" },
  "side-shoulder": { en: "Side Shoulder", pt: "Ombro Lateral" },
  "rear-shoulder": { en: "Rear Shoulder", pt: "Ombro Posterior" },
  triceps: { en: "Triceps", pt: "Tríceps" },
  biceps: { en: "Biceps", pt: "Bíceps" },
  forearm: { en: "Forearm", pt: "Antebraço" },
  "upper-back": { en: "Upper Back", pt: "Parte Superior das Costas" },
  lats: { en: "Lats", pt: "Dorsais" },
  "lower-back": { en: "Lower Back", pt: "Lombar" },
  abdominals: { en: "Abdominals", pt: "Abdominais" },
  obliques: { en: "Obliques", pt: "Oblíquos" },
  glutes: { en: "Glutes", pt: "Glúteos" },
  "hip-flexors": { en: "Hip Flexors", pt: "Flexores da Anca" },
  adductors: { en: "Adductors", pt: "Adutores" },
  abductors: { en: "Abductors", pt: "Abdutores" },
  quadriceps: { en: "Quadriceps", pt: "Quadríceps" },
  hamstrings: { en: "Hamstrings", pt: "Isquiotibiais" },
  calves: { en: "Calves", pt: "Gémeos" },
  tibialis: { en: "Shins", pt: "Tibiais" },
  foot: { en: "Feet", pt: "Pés" },
  neck: { en: "Neck", pt: "Pescoço" },
  "heart-and-lungs": { en: "Heart and Lungs", pt: "Coração e Pulmões" },
};

/** The names of what an exercise needs. */
export const EQUIPMENT_WORDS: NameWords<Equipment> = {
  floor: { en: "Floor", pt: "Chão" },
  wall: { en: "Wall", pt: "Parede" },
  table: { en: "Sturdy Table", pt: "Mesa Firme" },
  chair: { en: "Chair", pt: "Cadeira" },
  towel: { en: "Towel", pt: "Toalha" },
  door: { en: "Door", pt: "Porta" },
  step: { en: "Step", pt: "Degrau" },
  outdoors: { en: "Outdoors", pt: "Ao Ar Livre" },
};

/** The names of the kinds of session. */
export const SESSION_KIND_WORDS: NameWords<SessionKind> = {
  push: { en: "Push", pt: "Empurrar" },
  pull: { en: "Pull", pt: "Puxar" },
  legs: { en: "Legs", pt: "Pernas" },
  run: { en: "Run", pt: "Corrida" },
  mobility: { en: "Mobility", pt: "Mobilidade" },
  rest: { en: "Rest", pt: "Descanso" },
};

/** The names of the food categories, as the shopping list groups them. */
export const FOOD_CATEGORY_WORDS: NameWords<FoodCategory> = {
  legume: { en: "Legumes", pt: "Leguminosas" },
  soy: { en: "Soy", pt: "Soja" },
  grain: { en: "Grains", pt: "Cereais" },
  vegetable: { en: "Vegetables", pt: "Legumes e Verduras" },
  fruit: { en: "Fruit", pt: "Fruta" },
  seed: { en: "Seeds", pt: "Sementes" },
  nut: { en: "Nuts", pt: "Frutos Secos" },
  cacao: { en: "Cacao", pt: "Cacau" },
  drink: { en: "Drinks", pt: "Bebidas" },
  condiment: { en: "Seasonings", pt: "Temperos" },
};

/** What each aisle of foods brings to the plan, one sentence each. */
export const FOOD_CATEGORY_DESCRIPTIONS: NameWords<FoodCategory> = {
  legume: {
    en: "Beans and lentils: protein, lysine, iron and fiber.",
    pt: "Feijão e lentilhas: proteína, lisina, ferro e fibra.",
  },
  soy: { en: "Tofu and soy: complete protein and calcium.", pt: "Tofu e soja: proteína completa e cálcio." },
  grain: { en: "Oats, rice and pasta: steady energy and fiber.", pt: "Aveia, arroz e massa: energia estável e fibra." },
  vegetable: {
    en: "Vegetables and greens: vitamins, minerals and color.",
    pt: "Legumes e verduras: vitaminas, minerais e cor.",
  },
  fruit: {
    en: "Fruit: vitamin C (which helps take in iron) and quick energy.",
    pt: "Fruta: vitamina C (que ajuda a absorver o ferro) e energia rápida.",
  },
  seed: {
    en: "Seeds: omega-3, zinc, iron and healthy fats.",
    pt: "Sementes: ómega-3, zinco, ferro e gorduras saudáveis.",
  },
  nut: { en: "Nuts: selenium, healthy fats and energy.", pt: "Frutos secos: selénio, gorduras saudáveis e energia." },
  cacao: { en: "Pure cacao: magnesium, iron and flavor.", pt: "Cacau puro: magnésio, ferro e sabor." },
  drink: { en: "Drinks that add to the day.", pt: "Bebidas que acrescentam ao dia." },
  condiment: {
    en: "Seasonings, including the iodized salt that brings iodine.",
    pt: "Temperos, incluindo o sal iodado que traz o iodo.",
  },
};

/** The names of the days of the week, Monday (1) to Sunday (7). */
export const WEEKDAY_WORDS: Readonly<Record<1 | 2 | 3 | 4 | 5 | 6 | 7, HealthText>> = {
  1: { en: "Monday", pt: "Segunda-Feira" },
  2: { en: "Tuesday", pt: "Terça-Feira" },
  3: { en: "Wednesday", pt: "Quarta-Feira" },
  4: { en: "Thursday", pt: "Quinta-Feira" },
  5: { en: "Friday", pt: "Sexta-Feira" },
  6: { en: "Saturday", pt: "Sábado" },
  7: { en: "Sunday", pt: "Domingo" },
};

/**
 * Every word of application.micaelpires.com's screens, in American English and European Portuguese: Title Case for
 * titles, labels and buttons (Portuguese keeps its small words lowercase), sentences for descriptions. Places to fill
 * are written `{name}` (see `fillWords`).
 *
 * @example
 * HEALTH_WORDS.area.today.title.pt; // "Hoje"
 */
export const HEALTH_WORDS = {
  site: {
    name: { en: "Health", pt: "Saúde" },
    areas: { en: "Areas", pt: "Áreas" },
    sections: { en: "On This Page", pt: "Nesta Página" },
    notifications: { en: "Notifications", pt: "Notificações" },
    dismiss: { en: "Close", pt: "Fechar" },
    close: { en: "Close", pt: "Fechar" },
    back: { en: "Back", pt: "Voltar" },
  },
  area: {
    today: {
      title: { en: "Today", pt: "Hoje" },
      description: {
        en: "What to do today: the training sessions, the meals and the habits, each with a checklist.",
        pt: "O que fazer hoje: os treinos, as refeições e os hábitos, cada um com a sua lista.",
      },
    },
    training: {
      title: { en: "Training", pt: "Treino" },
      description: {
        en: "The whole training plan: the week, the phases, every exercise and why it is done this way.",
        pt: "Todo o plano de treino: a semana, as fases, cada exercício e porque se faz assim.",
      },
    },
    nutrition: {
      title: { en: "Nutrition", pt: "Nutrição" },
      description: {
        en: "The vegan eating plan: your daily targets, the meals with an Easy and a Special choice, the recipes and the foods.",
        pt: "O plano alimentar vegano: as suas metas diárias, as refeições com uma escolha Fácil e uma Especial, as receitas e os alimentos.",
      },
    },
    progress: {
      title: { en: "Progress", pt: "Progresso" },
      description: {
        en: "How it is going, from your own records: streaks, sessions, running, nutrients, body and pain.",
        pt: "Como está a correr, a partir dos seus registos: sequências, treinos, corrida, nutrientes, corpo e dor.",
      },
    },
    finance: {
      title: { en: "Finance", pt: "Finanças" },
      description: {
        en: "Your investments, end-to-end encrypted: what you hold and where, what it is worth, every transaction, your taxes and what is still open.",
        pt: "Os seus investimentos, encriptados ponta a ponta: o que tem e onde, quanto vale, cada transação, os seus impostos e o que está em aberto.",
      },
    },
    data: {
      title: { en: "Data", pt: "Dados" },
      description: {
        en: "Your profile, the encryption of your records, what is stored and where the plan comes from.",
        pt: "O seu perfil, a encriptação dos seus registos, o que é guardado e de onde vem o plano.",
      },
    },
  },
  vault: {
    loading: { en: "Opening Your Records…", pt: "A Abrir os Seus Registos…" },
    lockedTitle: { en: "Your Data Is Locked", pt: "Os Seus Dados Estão Trancados" },
    lockedDescription: {
      en: "Your records are end-to-end encrypted on this device. Unlock them with your 24-word recovery phrase to see and add to them.",
      pt: "Os seus registos estão encriptados de ponta a ponta neste dispositivo. Desbloqueie-os com a sua frase de recuperação de 24 palavras para os ver e acrescentar.",
    },
    unlockAction: { en: "Use Your Recovery Phrase", pt: "Usar a Sua Frase de Recuperação" },
    emptyTitle: { en: "Set Up Your Private Records", pt: "Configure os Seus Registos Privados" },
    emptyDescription: {
      en: "Your checklists, runs, meals and measurements are encrypted on this device before they are kept, and only your recovery phrase opens them. Set it up once to start.",
      pt: "As suas listas, corridas, refeições e medidas são encriptadas neste dispositivo antes de serem guardadas, e só a sua frase de recuperação as abre. Configure-a uma vez para começar.",
    },
    setUpAction: { en: "Set Up Encryption", pt: "Configurar a Encriptação" },
    unavailableTitle: {
      en: "This Browser Can't Keep Your Records",
      pt: "Este Navegador Não Consegue Guardar os Seus Registos",
    },
    unavailableDescription: {
      en: "It has no private storage or no encryption here (a private window, or an old browser). Open the application in a current browser window.",
      pt: "Não tem armazenamento privado ou encriptação aqui (uma janela privada, ou um navegador antigo). Abra a aplicação numa janela normal de um navegador atual.",
    },
    setUpTitle: { en: "Your Recovery Phrase", pt: "A Sua Frase de Recuperação" },
    setUpWarning: {
      en: "Keep these 24 words somewhere safe: they are the only key to your records. If you lose them, your data is gone for good: Sharadox can't recover it, and nobody else can.",
      pt: "Guarde estas 24 palavras num lugar seguro: são a única chave dos seus registos. Se as perder, os seus dados perdem-se para sempre: a Sharadox não os consegue recuperar, e mais ninguém consegue.",
    },
    understand: {
      en: "I Understand That Sharadox Can't Recover My Data",
      pt: "Compreendo Que a Sharadox Não Consegue Recuperar os Meus Dados",
    },
    download: { en: "Download the Words", pt: "Descarregar as Palavras" },
    copy: { en: "Copy the Words", pt: "Copiar as Palavras" },
    copied: { en: "Copied", pt: "Copiado" },
    next: { en: "Next", pt: "Seguinte" },
    confirmTitle: { en: "Type Three Words Back", pt: "Escreva Três Palavras" },
    confirmDescription: {
      en: "To be sure the words are kept, type these three of them.",
      pt: "Para ter a certeza de que guardou as palavras, escreva estas três.",
    },
    wordNumber: { en: "Word {number}", pt: "Palavra {number}" },
    wordWrong: { en: "That isn't word {number}.", pt: "Essa não é a palavra {number}." },
    keepDevice: { en: "Keep This Device Unlocked", pt: "Manter Este Dispositivo Desbloqueado" },
    keepDeviceHint: {
      en: "Only on a device that is yours alone: it opens your records here without the phrase.",
      pt: "Só num dispositivo só seu: abre os seus registos aqui sem a frase.",
    },
    finish: { en: "Finish Set-Up", pt: "Concluir a Configuração" },
    replaceFinish: { en: "Use the New Phrase", pt: "Usar a Nova Frase" },
    finishing: { en: "Encrypting…", pt: "A Encriptar…" },
    setUpDone: {
      en: "Your records are set up and encrypted.",
      pt: "Os seus registos estão configurados e encriptados.",
    },
    unlockTitle: { en: "Unlock Your Records", pt: "Desbloquear os Seus Registos" },
    phrase: { en: "Recovery Phrase", pt: "Frase de Recuperação" },
    phraseHint: {
      en: "The 24 words, in order, separated by spaces.",
      pt: "As 24 palavras, por ordem, separadas por espaços.",
    },
    phraseInvalid: {
      en: "These aren't 24 valid recovery words.",
      pt: "Estas não são 24 palavras de recuperação válidas.",
    },
    phraseWrong: { en: "This phrase doesn't open these records.", pt: "Esta frase não abre estes registos." },
    unlock: { en: "Unlock", pt: "Desbloquear" },
    unlocking: { en: "Unlocking…", pt: "A Desbloquear…" },
    unlocked: { en: "Your records are unlocked.", pt: "Os seus registos estão desbloqueados." },
    lock: { en: "Lock This Device", pt: "Trancar Este Dispositivo" },
    locked: { en: "Your records are locked.", pt: "Os seus registos estão trancados." },
    cancel: { en: "Cancel", pt: "Cancelar" },
    fileName: { en: "micael-pires-health-recovery-phrase.txt", pt: "micael-pires-saude-frase-de-recuperacao.txt" },
    fileText: {
      en: "Micael Pires Health: recovery phrase\n\nThese 24 words are the only key to your records. Keep them somewhere safe and private.\nIf you lose them, your data is gone for good: Sharadox can't recover it, and nobody else can.\n\n{words}\n",
      pt: "Micael Pires Saúde: frase de recuperação\n\nEstas 24 palavras são a única chave dos seus registos. Guarde-as num lugar seguro e privado.\nSe as perder, os seus dados perdem-se para sempre: a Sharadox não os consegue recuperar, e mais ninguém consegue.\n\n{words}\n",
    },
    failed: { en: "That didn't work. Please try again.", pt: "Não resultou. Tente novamente." },
  },
  save: {
    saving: { en: "Saving…", pt: "A Guardar…" },
    saved: { en: "Saved.", pt: "Guardado." },
    failed: {
      en: "Your change couldn't be saved, so it was undone. Please try again.",
      pt: "Não foi possível guardar a alteração, por isso foi desfeita. Tente novamente.",
    },
  },
  today: {
    week: { en: "Week {week}", pt: "Semana {week}" },
    beforeStart: { en: "The program starts on {date}.", pt: "O programa começa a {date}." },
    sessionsTitle: { en: "Training", pt: "Treino" },
    sessionsDescription: {
      en: "Today's sessions, set by set. Tick each set as you finish it; typing what you did is optional.",
      pt: "Os treinos de hoje, série a série. Marque cada série ao terminá-la; escrever o que fez é opcional.",
    },
    restDay: { en: "Rest Day", pt: "Dia de Descanso" },
    restDayDescription: {
      en: "Nothing planned today: rest is when the body adapts. A walk is always welcome.",
      pt: "Nada planeado hoje: é no descanso que o corpo se adapta. Uma caminhada é sempre bem-vinda.",
    },
    setLabel: { en: "Set {number}", pt: "Série {number}" },
    amountLabel: { en: "Set {number} Amount", pt: "Quantidade da Série {number}" },
    amountHint: { en: "What you did, if not the plan's.", pt: "O que fez, se não o do plano." },
    numberWords: { decrease: { en: "Less", pt: "Menos" }, increase: { en: "More", pt: "Mais" } },
    sessionDone: { en: "Session Done", pt: "Treino Feito" },
    setsDone: { en: "Sets Done", pt: "Séries Feitas" },
    pain: { en: "Pain (0–10)", pt: "Dor (0–10)" },
    painHint: { en: "0 is none; anything from 4 means stop.", pt: "0 é nenhuma; a partir de 4 significa parar." },
    effort: { en: "Effort (1–10)", pt: "Esforço (1–10)" },
    effortHint: { en: "How hard the whole session felt.", pt: "Quão duro pareceu o treino todo." },
    stopTitle: { en: "Stop and Look After It", pt: "Pare e Cuide Disso" },
    stopGuidance: {
      en: "Pain of 4 or more means stop the exercise that causes it today. Rest it, and try an easier version next time. If knee pain comes back for more than a few days, or swelling, clicking with pain or giving way appears, see a physiotherapist before training it again.",
      pt: "Dor de 4 ou mais significa parar hoje o exercício que a causa. Descanse, e experimente uma versão mais fácil da próxima vez. Se a dor no joelho voltar por mais de alguns dias, ou surgir inchaço, estalidos com dor ou falha do joelho, consulte um fisioterapeuta antes de o voltar a treinar.",
    },
    runTitle: { en: "Run Entry", pt: "Registo de Corrida" },
    runDescription: {
      en: "Write down how the run went: distance and time give the pace.",
      pt: "Registe como correu: a distância e o tempo dão o ritmo.",
    },
    distance: { en: "Distance", pt: "Distância" },
    minutes: { en: "Minutes", pt: "Minutos" },
    seconds: { en: "Seconds", pt: "Segundos" },
    pace: { en: "Pace", pt: "Ritmo" },
    paceValue: { en: "{pace} per km", pt: "{pace} por km" },
    addRun: { en: "Add Run", pt: "Adicionar Corrida" },
    runAdded: { en: "Run added.", pt: "Corrida adicionada." },
    runList: { en: "Runs Today", pt: "Corridas de Hoje" },
    deleteRun: { en: "Delete Run", pt: "Apagar Corrida" },
    mealsTitle: { en: "Meals", pt: "Refeições" },
    mealsDescription: {
      en: "Today's meals at their times. Choose Easy or Special for each, pick the recipe, and tick it once eaten.",
      pt: "As refeições de hoje às suas horas. Escolha Fácil ou Especial em cada uma, escolha a receita, e marque-a quando a comer.",
    },
    special: { en: "Special", pt: "Especial" },
    easy: { en: "Easy", pt: "Fácil" },
    recipe: { en: "Recipe", pt: "Receita" },
    eaten: { en: "Eaten", pt: "Comida" },
    openRecipe: { en: "Open Recipe", pt: "Abrir Receita" },
    habitsTitle: { en: "Habits", pt: "Hábitos" },
    habitsDescription: {
      en: "The small daily things that aren't meals.",
      pt: "As pequenas coisas diárias que não são refeições.",
    },
    coverageTitle: { en: "Today's Nutrients", pt: "Nutrientes de Hoje" },
    coverageDescription: {
      en: "How much of each daily target the meals ticked so far give.",
      pt: "Quanto de cada meta diária dão as refeições já marcadas.",
    },
    coverageNeedsProfile: {
      en: "Add your profile in Data to see your targets.",
      pt: "Adicione o seu perfil em Dados para ver as suas metas.",
    },
    openProfile: { en: "Open Your Profile", pt: "Abrir o Seu Perfil" },
    profileTitle: { en: "Your Numbers First", pt: "Primeiro, os Seus Números" },
    profileDescription: {
      en: "The plan needs your birth date, height, weight and start date to work out the program week and your targets.",
      pt: "O plano precisa da sua data de nascimento, altura, peso e data de início para calcular a semana do programa e as suas metas.",
    },
  },
  training: {
    weekTitle: { en: "The Week", pt: "A Semana" },
    weekDescription: {
      en: "Push, pull and legs twice a week, with running and mobility beside them, at the same early hour every day.",
      pt: "Empurrar, puxar e pernas duas vezes por semana, com corrida e mobilidade ao lado, à mesma hora cedo todos os dias.",
    },
    minutesValue: { en: "{minutes} min", pt: "{minutes} min" },
    phasesTitle: { en: "Phases", pt: "Fases" },
    phasesDescription: {
      en: "Blocks of weeks with one goal each; a lighter week now and then lets the body catch up.",
      pt: "Blocos de semanas com um objetivo cada; uma semana mais leve de vez em quando deixa o corpo recuperar.",
    },
    weeks: { en: "Weeks {from}–{to}", pt: "Semanas {from}–{to}" },
    deload: { en: "Lighter Week", pt: "Semana Mais Leve" },
    youAreHere: { en: "You Are Here", pt: "Está Aqui" },
    position: { en: "Week {week} of the program: {phase}.", pt: "Semana {week} do programa: {phase}." },
    notStarted: { en: "The program starts on {date}.", pt: "O programa começa a {date}." },
    positionNeedsProfile: {
      en: "Add your program start date in Data.",
      pt: "Adicione a data de início do programa em Dados.",
    },
    libraryTitle: { en: "Exercises", pt: "Exercícios" },
    libraryDescription: {
      en: "Every exercise of the plan by what it trains, each with its drawing, how to do it and how to make it easier or harder.",
      pt: "Todos os exercícios do plano pelo que treinam, cada um com o seu desenho, como o fazer e como o tornar mais fácil ou mais difícil.",
    },
    open: { en: "Open", pt: "Abrir" },
    guidanceTitle: { en: "Guidance", pt: "Orientações" },
    guidanceDescription: {
      en: "The rules that keep training safe: pain, rest, warm-up and sleep.",
      pt: "As regras que mantêm o treino seguro: dor, descanso, aquecimento e sono.",
    },
    sourcesTitle: { en: "Sources", pt: "Fontes" },
    sourcesDescription: {
      en: "The studies and guidelines the training plan leans on.",
      pt: "Os estudos e as orientações em que o plano de treino se apoia.",
    },
    backToTraining: { en: "Training", pt: "Treino" },
    stepsTitle: { en: "How to Do It", pt: "Como Fazer" },
    stepsDescription: { en: "Step by step, at a calm pace.", pt: "Passo a passo, a um ritmo calmo." },
    mistakesTitle: { en: "Common Mistakes", pt: "Erros Comuns" },
    mistakesDescription: {
      en: "What usually goes wrong, and the fix.",
      pt: "O que costuma correr mal, e como corrigir.",
    },
    breathing: { en: "Breathing", pt: "Respiração" },
    kneeNote: { en: "Knees and Ankles", pt: "Joelhos e Tornozelos" },
    variationsTitle: { en: "Easier and Harder", pt: "Mais Fácil e Mais Difícil" },
    variationsDescription: {
      en: "Step down when it hurts or the form breaks; step up when the top of the range feels easy.",
      pt: "Desça um nível quando dói ou a técnica falha; suba quando o topo do intervalo parece fácil.",
    },
    easier: { en: "Easier", pt: "Mais Fácil" },
    harder: { en: "Harder", pt: "Mais Difícil" },
    easierDescription: {
      en: "Where to step back when a set is too hard or something hurts.",
      pt: "Para onde recuar quando uma série é difícil demais ou algo dói.",
    },
    harderDescription: {
      en: "Where to go next once the top of the range feels easy.",
      pt: "Para onde avançar quando o topo do intervalo parece fácil.",
    },
    detailsTitle: { en: "Details", pt: "Detalhes" },
    detailsDescription: {
      en: "What it builds, the muscles and what it needs.",
      pt: "O que constrói, os músculos e o que precisa.",
    },
    qualities: { en: "Builds", pt: "Constrói" },
    primaryMuscles: { en: "Main Muscles", pt: "Músculos Principais" },
    secondaryMuscles: { en: "Also Works", pt: "Também Trabalha" },
    equipment: { en: "Needs", pt: "Precisa" },
    perSide: { en: "Each side", pt: "Cada lado" },
    placesTitle: { en: "In the Week", pt: "Na Semana" },
    placesDescription: {
      en: "Where it appears in the week, with its dose in each phase.",
      pt: "Onde aparece na semana, com a sua dose em cada fase.",
    },
    notInWeek: {
      en: "Not in the weekly plan: a variation to step to.",
      pt: "Não está no plano semanal: uma variação para onde mudar.",
    },
    progressionTitle: { en: "Your Progression", pt: "A Sua Progressão" },
    progressionDescription: {
      en: "The most you did in one set on each day you trained it.",
      pt: "O máximo que fez numa série em cada dia em que o treinou.",
    },
    progressionEmpty: { en: "No sets recorded yet.", pt: "Ainda sem séries registadas." },
    best: { en: "Best", pt: "Melhor" },
    stillPoses: { en: "Key Positions", pt: "Posições-Chave" },
    stillPosesDescription: {
      en: "The movement's key positions, side by side.",
      pt: "As posições-chave do movimento, lado a lado.",
    },
    movementTitle: { en: "The Movement", pt: "O Movimento" },
    movementDescription: { en: "One repetition, played again and again.", pt: "Uma repetição, repetida sem parar." },
    safetyTitle: { en: "Breathing and Safety", pt: "Respiração e Segurança" },
    safetyDescription: {
      en: "How to breathe, and how to keep the joints safe.",
      pt: "Como respirar, e como proteger as articulações.",
    },
    measure: { en: "Counted In", pt: "Conta-Se Em" },
    measureNames: {
      repetitions: { en: "Repetitions", pt: "Repetições" },
      seconds: { en: "Seconds", pt: "Segundos" },
      minutes: { en: "Minutes", pt: "Minutos" },
      meters: { en: "Meters", pt: "Metros" },
    },
    exerciseSourcesDescription: {
      en: "The studies this exercise leans on.",
      pt: "Os estudos em que este exercício se apoia.",
    },
    sets: { en: "{sets} × {amount}", pt: "{sets} × {amount}" },
    rest: { en: "{seconds} s rest", pt: "{seconds} s de descanso" },
    reserve: { en: "{reserve} in reserve", pt: "{reserve} em reserva" },
    runShare: { en: "{share}% running", pt: "{share}% a correr" },
    circuit: { en: "Circuit", pt: "Circuito" },
  },
  measure: {
    repetitions: { en: "reps", pt: "rep." },
    seconds: { en: "s", pt: "s" },
    minutes: { en: "min", pt: "min" },
    meters: { en: "m", pt: "m" },
  },
  nutrition: {
    targetsTitle: { en: "Your Daily Targets", pt: "As Suas Metas Diárias" },
    targetsDescription: {
      en: "Worked out from your profile with published references; every number names its source.",
      pt: "Calculadas a partir do seu perfil com referências publicadas; cada número indica a sua fonte.",
    },
    energy: { en: "Energy", pt: "Energia" },
    resting: { en: "At Rest", pt: "Em Repouso" },
    daily: { en: "Each Day", pt: "Por Dia" },
    atLeast: { en: "At least {value}", pt: "Pelo menos {value}" },
    atMost: { en: "At most {value}", pt: "No máximo {value}" },
    between: { en: "{minimum} to {maximum}", pt: "{minimum} a {maximum}" },
    hardFromFood: { en: "Hard From Food Alone", pt: "Difícil Só com Comida" },
    hardFromFoodNote: {
      en: "Vegan food alone often falls short here. This is information, not a push: ask your doctor about a blood test.",
      pt: "Só com comida vegana fica muitas vezes aquém. É informação, não um incentivo: pergunte ao seu médico por uma análise ao sangue.",
    },
    source: { en: "Source", pt: "Fonte" },
    ofTarget: { en: "{amount} of {target}", pt: "{amount} de {target}" },
    below: { en: "Below", pt: "Abaixo" },
    within: { en: "Within", pt: "Dentro" },
    above: { en: "Above", pt: "Acima" },
    prescription: { en: "Covered by Your Prescription", pt: "Coberta pela Sua Receita Médica" },
    prescriptionNote: {
      en: "Plants don't provide B12 reliably, so it isn't counted from food: your prescribed supplement covers it.",
      pt: "As plantas não dão B12 de forma fiável, por isso não é contada a partir da comida: o suplemento receitado cobre-a.",
    },
    cholineNote: {
      en: "Undercounted: the food tables have no choline values for several of these foods.",
      pt: "Subcontada: as tabelas de alimentos não têm valores de colina para vários destes alimentos.",
    },
    sodiumNote: {
      en: "Above the reference, mostly from the iodized salt that brings the day's iodine. Use it lightly; see the guidance.",
      pt: "Acima da referência, sobretudo pelo sal iodado que traz o iodo do dia. Use-o com moderação; veja as orientações.",
    },
    planTitle: { en: "Meal Plan", pt: "Plano de Refeições" },
    planDescription: {
      en: "The day's meals at their times, each with Easy choices (fast) and Special ones (longer, tastier).",
      pt: "As refeições do dia às suas horas, cada uma com escolhas Fáceis (rápidas) e Especiais (mais demoradas, mais saborosas).",
    },
    recipesTitle: { en: "Recipes", pt: "Receitas" },
    recipesDescription: {
      en: "Every recipe of the plan, with its time and the nutrition of one serving.",
      pt: "Todas as receitas do plano, com o seu tempo e a nutrição de uma dose.",
    },
    minutesActive: { en: "{minutes} min of work", pt: "{minutes} min de trabalho" },
    minutesWaiting: { en: "+ {minutes} min waiting", pt: "+ {minutes} min de espera" },
    servings: { en: "{servings} servings", pt: "{servings} doses" },
    serving: { en: "1 serving", pt: "1 dose" },
    overviewTitle: { en: "At a Glance", pt: "Em Resumo" },
    overviewDescription: {
      en: "Easy or Special, its time, servings and how long it keeps.",
      pt: "Fácil ou Especial, o seu tempo, doses e quanto tempo se conserva.",
    },
    perServing: { en: "Per Serving", pt: "Por Dose" },
    easyRecipes: { en: "Easy Recipes", pt: "Receitas Fáceis" },
    easyRecipesDescription: { en: "Fast and simple, for every day.", pt: "Rápidas e simples, para todos os dias." },
    specialRecipes: { en: "Special Recipes", pt: "Receitas Especiais" },
    specialRecipesDescription: {
      en: "A little more time, for the days you want something you like more.",
      pt: "Um pouco mais de tempo, para os dias em que quer algo de que gosta mais.",
    },
    habitsPlanTitle: { en: "Every Day, Too", pt: "Também Todos os Dias" },
    habitsPlanDescription: {
      en: "The small habits that complete the plan.",
      pt: "Os pequenos hábitos que completam o plano.",
    },
    keepsDays: { en: "Keeps {days} days in the fridge", pt: "Dura {days} dias no frigorífico" },
    foodsTitle: { en: "Foods", pt: "Alimentos" },
    foodsDescription: {
      en: "What the plan is made of: the foods you buy, and the few it adds, each with why.",
      pt: "Do que é feito o plano: os alimentos que compra, e os poucos que acrescenta, cada um com o porquê.",
    },
    added: { en: "Added by the Plan", pt: "Acrescentado pelo Plano" },
    usual: { en: "Already in Your Shopping", pt: "Já nas Suas Compras" },
    shoppingTitle: { en: "Shopping List", pt: "Lista de Compras" },
    shoppingDescription: {
      en: "Seven days of the recipes chosen (the defaults until you choose), by aisle.",
      pt: "Sete dias das receitas escolhidas (as predefinidas até escolher), por secção.",
    },
    portions: { en: "{portions} × {words}", pt: "{portions} × {words}" },
    guidanceTitle: { en: "Guidance", pt: "Orientações" },
    guidanceDescription: {
      en: "How to eat this way well, honestly.",
      pt: "Como comer bem desta forma, com honestidade.",
    },
    sourcesTitle: { en: "Sources", pt: "Fontes" },
    sourcesDescription: {
      en: "The references behind the targets and the food numbers.",
      pt: "As referências por trás das metas e dos números dos alimentos.",
    },
    backToNutrition: { en: "Nutrition", pt: "Nutrição" },
    ingredientsTitle: { en: "Ingredients", pt: "Ingredientes" },
    ingredientsDescription: { en: "For the whole batch.", pt: "Para o lote inteiro." },
    optional: { en: "Optional", pt: "Opcional" },
    stepsTitle: { en: "Steps", pt: "Passos" },
    stepsDescription: { en: "In order, start to finish.", pt: "Por ordem, do início ao fim." },
    whyTitle: { en: "Why It Is in the Plan", pt: "Porque Está no Plano" },
    whyDescription: { en: "What it brings to the day.", pt: "O que traz ao dia." },
    tipsTitle: { en: "Tips", pt: "Dicas" },
    tipsDescription: { en: "Make ahead, keep and swap.", pt: "Preparar antes, guardar e trocar." },
    nutritionTitle: { en: "Nutrition", pt: "Nutrição" },
    nutritionDescription: {
      en: "One serving, from the foods' own numbers.",
      pt: "Uma dose, a partir dos números dos alimentos.",
    },
    photoTitle: { en: "Your Photo", pt: "A Sua Fotografia" },
    photoDescription: {
      en: "A picture of the dish as you make it, kept end-to-end encrypted with your records.",
      pt: "Uma fotografia do prato como o faz, guardada encriptada de ponta a ponta com os seus registos.",
    },
    photoAdd: { en: "Add Your Own Photo", pt: "Adicionar a Sua Fotografia" },
    photoReplace: { en: "Replace Photo", pt: "Substituir Fotografia" },
    photoDelete: { en: "Delete Photo", pt: "Apagar Fotografia" },
    photoAdded: { en: "Photo added.", pt: "Fotografia adicionada." },
    photoDeleted: { en: "Photo deleted.", pt: "Fotografia apagada." },
    photoRefused: {
      en: "Only JPEG, PNG or WebP pictures up to 5 MB.",
      pt: "Só fotografias JPEG, PNG ou WebP até 5 MB.",
    },
    photoEmpty: { en: "No photo yet.", pt: "Ainda sem fotografia." },
    photoAlternative: { en: "Your photo of {recipe}", pt: "A sua fotografia de {recipe}" },
    per100Grams: { en: "Per 100 g", pt: "Por 100 g" },
    per100GramsDescription: { en: "To compare foods with each other.", pt: "Para comparar alimentos entre si." },
    perPortionDescription: { en: "What one usual portion brings.", pt: "O que uma porção habitual traz." },
    aboutFoodTitle: { en: "About This Food", pt: "Sobre Este Alimento" },
    aboutFoodDescription: {
      en: "What it is, how it is weighed and how to keep it.",
      pt: "O que é, como é pesado e como guardá-lo.",
    },
    foodWhyDescription: { en: "What it brings to the plan.", pt: "O que traz ao plano." },
    foodNutritionDescription: {
      en: "Per 100 g and per usual portion, from the food tables.",
      pt: "Por 100 g e por porção habitual, das tabelas de alimentos.",
    },
    notUsed: {
      en: "Not in any recipe yet: eat it as a snack or a side.",
      pt: "Ainda em nenhuma receita: coma-o como lanche ou acompanhamento.",
    },
    perPortion: { en: "Per Portion ({words}, {grams} g)", pt: "Por Porção ({words}, {grams} g)" },
    storage: { en: "Storage", pt: "Conservação" },
    usedIn: { en: "Used In", pt: "Usado Em" },
    usedInDescription: { en: "The recipes this food goes into.", pt: "As receitas onde este alimento entra." },
    weighed: {
      raw: { en: "Weighed raw.", pt: "Pesado cru." },
      dry: { en: "Weighed dry.", pt: "Pesado seco." },
      cooked: { en: "Weighed cooked.", pt: "Pesado cozinhado." },
      drained: { en: "Weighed drained.", pt: "Pesado escorrido." },
      frozen: { en: "Weighed frozen.", pt: "Pesado congelado." },
      "as-sold": { en: "Weighed as sold.", pt: "Pesado como vendido." },
    },
    dataSource: { en: "Numbers from {source}.", pt: "Números de {source}." },
    photoCredit: { en: "Photo: {author}, {license}", pt: "Fotografia: {author}, {license}" },
  },
  progress: {
    streaksTitle: { en: "Streaks", pt: "Sequências" },
    streaksDescription: {
      en: "Days in a row with everything planned done; rest days don't break them.",
      pt: "Dias seguidos com tudo o que estava planeado feito; os dias de descanso não as quebram.",
    },
    trainingStreak: { en: "Training", pt: "Treino" },
    mealStreak: { en: "Meals", pt: "Refeições" },
    habitStreak: { en: "Habits", pt: "Hábitos" },
    days: { en: "{count} days", pt: "{count} dias" },
    completion: { en: "Sessions Done", pt: "Treinos Feitos" },
    sessionsTitle: { en: "Sessions per Week", pt: "Treinos por Semana" },
    sessionsDescription: {
      en: "Done against planned, week by week.",
      pt: "Feitos face aos planeados, semana a semana.",
    },
    done: { en: "Done", pt: "Feitos" },
    planned: { en: "Planned", pt: "Planeados" },
    runningTitle: { en: "Running", pt: "Corrida" },
    runningDescription: {
      en: "Distance per week and the average pace, from your run entries.",
      pt: "Distância por semana e o ritmo médio, a partir dos seus registos de corrida.",
    },
    kilometers: { en: "Kilometers", pt: "Quilómetros" },
    averagePace: { en: "Average Pace", pt: "Ritmo Médio" },
    rampTitle: { en: "Running Ramp", pt: "Progressão da Corrida" },
    rampDescription: {
      en: "The plan's running minutes week by week, checked against a cautious 10% rise.",
      pt: "Os minutos de corrida do plano semana a semana, verificados contra uma subida prudente de 10%.",
    },
    rampFine: { en: "Every week stays within 10% of the one before.", pt: "Todas as semanas ficam a 10% da anterior." },
    rampFlagged: { en: "Week {week} rises more than 10%.", pt: "A semana {week} sobe mais de 10%." },
    coverageTitle: { en: "Nutrients", pt: "Nutrientes" },
    coverageDescription: {
      en: "The average day over the last 7 and 30 days, against your targets.",
      pt: "O dia médio dos últimos 7 e 30 dias, face às suas metas.",
    },
    lastDays: { en: "Last {count} Days", pt: "Últimos {count} Dias" },
    bodyTitle: { en: "Body", pt: "Corpo" },
    bodyDescription: {
      en: "Weight and measurements over time. Weigh in the morning, after the toilet, before eating.",
      pt: "Peso e medidas ao longo do tempo. Pese-se de manhã, depois da casa de banho, antes de comer.",
    },
    weight: { en: "Weight", pt: "Peso" },
    waist: { en: "Waist", pt: "Cintura" },
    restingHeartRate: { en: "Resting Heart Rate", pt: "Frequência Cardíaca em Repouso" },
    addMeasurement: { en: "Add Measurement", pt: "Adicionar Medida" },
    measurementAdded: { en: "Measurement added.", pt: "Medida adicionada." },
    date: { en: "Date", pt: "Data" },
    dateWords: {
      chooseDate: { en: "Choose Date", pt: "Escolher Data" },
      previousMonth: { en: "Previous Month", pt: "Mês Anterior" },
      nextMonth: { en: "Next Month", pt: "Mês Seguinte" },
    },
    bodyEntryTitle: { en: "Add a Measurement", pt: "Adicionar uma Medida" },
    bodyEntryDescription: {
      en: "Any of the three is enough; a day measured again keeps the newest numbers.",
      pt: "Basta qualquer uma das três; um dia medido de novo guarda os números mais recentes.",
    },
    bodyListTitle: { en: "Measurements", pt: "Medidas" },
    bodyListDescription: {
      en: "Every day measured, newest first.",
      pt: "Todos os dias medidos, do mais recente para o mais antigo.",
    },
    beats: { en: "bpm", pt: "bpm" },
    progressionsTitle: { en: "Progressions", pt: "Progressões" },
    progressionsDescription: {
      en: "The best set of each exercise you have recorded, and when.",
      pt: "A melhor série de cada exercício que registou, e quando.",
    },
    painTitle: { en: "Pain Flags", pt: "Alertas de Dor" },
    painDescription: {
      en: "Sessions with pain of 4 or more. More than one in a row for the same place: see a physiotherapist.",
      pt: "Treinos com dor de 4 ou mais. Mais de um seguido no mesmo sítio: consulte um fisioterapeuta.",
    },
    noPain: {
      en: "No pain flags. Keep listening to your body.",
      pt: "Sem alertas de dor. Continue a ouvir o seu corpo.",
    },
    empty: { en: "Nothing recorded yet.", pt: "Ainda nada registado." },
    emptyDescription: { en: "Tick something in Today and it shows here.", pt: "Marque algo em Hoje e aparece aqui." },
    chart: { en: "Chart", pt: "Gráfico" },
    week: { en: "Week", pt: "Semana" },
    minutes: { en: "Minutes", pt: "Minutos" },
    completionDescription: { en: "Of the sessions planned so far.", pt: "Dos treinos planeados até agora." },
    streakDescription: {
      en: "Days in a row, today included once it's done.",
      pt: "Dias seguidos, hoje incluído quando estiver feito.",
    },
    habitStreakDescription: {
      en: "Days in a row with this habit ticked.",
      pt: "Dias seguidos com este hábito marcado.",
    },
    bestSet: { en: "Best Set", pt: "Melhor Série" },
    kilometersDescription: {
      en: "Distance run each week, the last 12 weeks.",
      pt: "Distância corrida em cada semana, nas últimas 12.",
    },
    measureDescription: {
      weightKilograms: { en: "Morning weight, day by day.", pt: "Peso da manhã, dia a dia." },
      waistCentimeters: { en: "Around the navel, relaxed.", pt: "À volta do umbigo, relaxado." },
      restingHeartRate: {
        en: "Beats per minute on waking, still in bed.",
        pt: "Batimentos por minuto ao acordar, ainda na cama.",
      },
    },
    pain: { en: "Pain {pain} of 10", pt: "Dor {pain} em 10" },
    noProfile: { en: "Add your profile in Data to see this.", pt: "Adicione o seu perfil em Dados para ver isto." },
  },
  data: {
    profileTitle: { en: "Profile", pt: "Perfil" },
    profileDescription: {
      en: "Your numbers for the targets and the program calendar. End-to-end encrypted: only you can read them.",
      pt: "Os seus números para as metas e o calendário do programa. Encriptados de ponta a ponta: só o próprio os lê.",
    },
    birthDate: { en: "Birth Date", pt: "Data de Nascimento" },
    birthDateHint: { en: "As yyyy-mm-dd: it gives your age.", pt: "Como aaaa-mm-dd: dá a sua idade." },
    sex: { en: "Sex", pt: "Sexo" },
    sexHint: { en: "The reference formulas differ by sex.", pt: "As fórmulas de referência diferem por sexo." },
    male: { en: "Male", pt: "Masculino" },
    female: { en: "Female", pt: "Feminino" },
    height: { en: "Height", pt: "Altura" },
    heightHint: { en: "In centimeters, without shoes.", pt: "Em centímetros, sem sapatos." },
    weight: { en: "Weight", pt: "Peso" },
    weightHint: { en: "In kilograms, in the morning.", pt: "Em quilogramas, de manhã." },
    activityFactor: { en: "Activity Factor", pt: "Fator de Atividade" },
    activityFactorHint: {
      en: "Daily life apart from training: 1.2 for desk work, 1.4 on your feet some of the day, 1.6 active work.",
      pt: "O dia a dia sem o treino: 1,2 para trabalho de secretária, 1,4 de pé parte do dia, 1,6 trabalho ativo.",
    },
    trainingKilocalories: { en: "Training Energy", pt: "Energia do Treino" },
    trainingKilocaloriesHint: {
      en: "Average kilocalories a day spent training; about 300 for this plan.",
      pt: "Média de quilocalorias por dia gastas a treinar; cerca de 300 para este plano.",
    },
    goal: { en: "Goal", pt: "Objetivo" },
    goalHint: {
      en: "Gaining slowly adds about 250 kcal a day.",
      pt: "Ganhar devagar acrescenta cerca de 250 kcal por dia.",
    },
    maintain: { en: "Keep My Weight", pt: "Manter o Meu Peso" },
    gainSlowly: { en: "Gain Slowly", pt: "Ganhar Devagar" },
    loseSlowly: { en: "Lose Slowly", pt: "Perder Devagar" },
    programStartDate: { en: "Program Start Date", pt: "Data de Início do Programa" },
    programStartDateHint: {
      en: "Week 1 holds this day; a Monday is best.",
      pt: "A semana 1 inclui este dia; uma segunda-feira é o ideal.",
    },
    profileEmpty: { en: "Not filled in yet.", pt: "Ainda por preencher." },
    profileSaved: { en: "Profile saved.", pt: "Perfil guardado." },
    edit: { en: "Edit", pt: "Editar" },
    save: { en: "Save", pt: "Guardar" },
    cancel: { en: "Cancel", pt: "Cancelar" },
    fillIn: { en: "Fill In", pt: "Preencher" },
    required: { en: "Required.", pt: "Obrigatório." },
    invalidDate: { en: "Use yyyy-mm-dd.", pt: "Use aaaa-mm-dd." },
    invalidNumber: { en: "Between {minimum} and {maximum}.", pt: "Entre {minimum} e {maximum}." },
    tooYoung: { en: "The targets are for adults (19 or older).", pt: "As metas são para adultos (19 ou mais anos)." },
    encryptionTitle: { en: "Encryption", pt: "Encriptação" },
    encryptionDescription: {
      en: "Your records are encrypted on this device with keys only your recovery phrase opens.",
      pt: "Os seus registos são encriptados neste dispositivo com chaves que só a sua frase de recuperação abre.",
    },
    browserWarning: {
      en: "Your records live in this browser. Clearing the browser's data without an export loses them for good.",
      pt: "Os seus registos vivem neste navegador. Limpar os dados do navegador sem uma exportação perde-os para sempre.",
    },
    lastExport: { en: "Last export: {date}.", pt: "Última exportação: {date}." },
    neverExported: { en: "Never exported yet.", pt: "Ainda nunca exportado." },
    exportReminder: {
      en: "It has been more than a week since your last export. Export now to keep a copy.",
      pt: "Passou mais de uma semana desde a última exportação. Exporte agora para guardar uma cópia.",
    },
    exportFirstReminder: {
      en: "Export now to keep a copy outside this browser, and again every week.",
      pt: "Exporte agora para guardar uma cópia fora deste navegador, e de novo todas as semanas.",
    },
    export: { en: "Export", pt: "Exportar" },
    exported: {
      en: "Export downloaded: keep the file with your recovery phrase.",
      pt: "Exportação descarregada: guarde o ficheiro com a sua frase de recuperação.",
    },
    exportFileName: { en: "micael-pires-health-{date}.json", pt: "micael-pires-saude-{date}.json" },
    import: { en: "Import", pt: "Importar" },
    importTitle: { en: "Import an Export", pt: "Importar uma Exportação" },
    importDescription: {
      en: "Replaces the records on this device with the file's. The file's recovery phrase opens it.",
      pt: "Substitui os registos deste dispositivo pelos do ficheiro. A frase de recuperação do ficheiro abre-o.",
    },
    importFile: { en: "Export File", pt: "Ficheiro de Exportação" },
    importDone: { en: "Records imported.", pt: "Registos importados." },
    importRefused: {
      en: "This file isn't an export this phrase opens, or it was changed.",
      pt: "Este ficheiro não é uma exportação que esta frase abra, ou foi alterado.",
    },
    keepDeviceOn: { en: "This device stays unlocked.", pt: "Este dispositivo fica desbloqueado." },
    keepDeviceOff: {
      en: "The recovery phrase is needed on this device.",
      pt: "A frase de recuperação é precisa neste dispositivo.",
    },
    deviceSaved: { en: "Device setting saved.", pt: "Definição do dispositivo guardada." },
    newPhrase: { en: "New Recovery Phrase", pt: "Nova Frase de Recuperação" },
    newPhraseDone: {
      en: "Your new recovery phrase is set; the old one no longer works.",
      pt: "A sua nova frase de recuperação está definida; a antiga deixou de funcionar.",
    },
    storeTitle: { en: "What We Store", pt: "O Que Guardamos" },
    storeDescription: {
      en: "Every piece of data in this application, field by field, and how it is kept.",
      pt: "Cada dado desta aplicação, campo a campo, e como é guardado.",
    },
    storeRecords: { en: "Your Records", pt: "Os Seus Registos" },
    storeRecordsDescription: {
      en: "Checklists, sets, runs, pain and effort, meals eaten, habits, body measurements, your profile and your photos.",
      pt: "Listas, séries, corridas, dor e esforço, refeições comidas, hábitos, medidas do corpo, o seu perfil e as suas fotografias.",
    },
    storeShape: { en: "That Records Exist", pt: "Que Existem Registos" },
    storeShapeDescription: {
      en: "How many there are, their kind (day, profile or photo) and size, so they can be found again.",
      pt: "Quantos são, o seu tipo (dia, perfil ou fotografia) e tamanho, para os encontrar de novo.",
    },
    storeShapeReason: {
      en: "Only that a record exists and its size, never what is in it.",
      pt: "Só que um registo existe e o seu tamanho, nunca o que contém.",
    },
    storePlan: { en: "The Plan", pt: "O Plano" },
    storePlanDescription: {
      en: "Exercises, the program, recipes, foods and sources.",
      pt: "Exercícios, o programa, receitas, alimentos e fontes.",
    },
    storePlanReason: {
      en: "The same for everyone, so nothing about you.",
      pt: "É igual para todos, por isso nada sobre si.",
    },
    aboutTitle: { en: "About This Plan", pt: "Sobre Este Plano" },
    aboutDescription: { en: "What it is, and what it isn't.", pt: "O que é, e o que não é." },
    about: [
      {
        en: "This plan is built from current evidence and the sources below, for a healthy adult returning to training. It isn't medical advice and doesn't replace a professional who knows you.",
        pt: "Este plano é feito a partir da evidência atual e das fontes abaixo, para um adulto saudável a regressar ao treino. Não é aconselhamento médico e não substitui um profissional que o conheça.",
      },
      {
        en: "If knee pain comes back and stays, or anything swells, clicks painfully or gives way, stop that exercise and see a physiotherapist.",
        pt: "Se a dor no joelho voltar e ficar, ou algo inchar, estalar com dor ou falhar, pare esse exercício e consulte um fisioterapeuta.",
      },
      {
        en: "For anything about health, blood tests or supplements, ask your doctor or a registered dietitian.",
        pt: "Para tudo o que é saúde, análises ao sangue ou suplementos, pergunte ao seu médico ou a um nutricionista.",
      },
    ],
    sourcesTitle: { en: "All Sources", pt: "Todas as Fontes" },
    sourcesDescription: {
      en: "Every study and guideline behind the plan.",
      pt: "Todos os estudos e orientações por trás do plano.",
    },
  },
  chart: {
    noData: { en: "No data yet.", pt: "Ainda sem dados." },
  },
} as const;
