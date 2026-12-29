# @sharadox/micael-pires-web-library

Micael Pires's sites and applications: the shared frame, and the content of application.micaelpires.com (the owner's training and nutrition plan).

Built from `template-web-library`: TypeScript in `source/`, one thing per folder, imports by package name, versions from 0.1.0, released by tagging `v<version>` on `index`.

## Training content

The owner's home training plan, typed with `@sharadox/training-web-library`'s contract (`Exercise`, `Program`,
`MovementFigure`), every text in American English and European Portuguese (`TrainingLocale`, `"en" | "pt"`). It is
written for a returning beginner whose knees hurt easily: zero equipment (floor, wall, table, chair, towel, door,
step, outdoors), knee-safe versions first, the pain rule everywhere.

### What is there

- `exercise/<identifier>` (74 exercises, one folder each): `PUSH_UP`, `TABLE_ROW`, `BOX_SQUAT`… Each is a
  `TrainingExercise`: title, description, category, qualities, muscles, equipment, measure, per side, at least four
  steps, three mistakes with their fixes, breathing, easier and harder versions, a knee note, the studies it leans on
  (`sources`) and its drawing (`figure`: key poses drawn by the training library's `MovementFigure`).
- `exercise/type`: `TrainingLocale`, `TrainingText`, `TrainingExercise` (the contract's `Exercise` plus `sources`).
- `exercise-list`: `EXERCISES`, every exercise; the groups are `warm-up-exercise-list`, `push-exercise-list`,
  `pull-exercise-list`, `leg-exercise-list`, `core-exercise-list`, `mobility-exercise-list`, `cardio-exercise-list`
  and `agility-exercise-list` (`PUSH_EXERCISES`…), each from the easiest to the hardest.
- `training-program`: `TRAINING_PROGRAM`, the week (push, pull and legs twice, each at 05:00 with a run, mobility or
  agility after it, brisk walks on Tuesday, Wednesday and Saturday, Sunday free) and its phases.
- `training-phase`: `TRAINING_PHASES`: Foundation (weeks 1–4), Build (6–9), Strength and Endurance (11–14), each
  followed by a deload week (5, 10, 15); then the program repeats one version harder.
- `training-session/<identifier>`: one `Session` each (`PUSH_A`, `MONDAY_RUN`, `SUNDAY_REST`…);
  `training-block/<identifier>` the shared warm-ups and cool-downs; `training-block-text` the main block's and the
  finisher's titles.
- `phase-dose`: `phaseDose({ foundation, build, strengthEndurance })` gives a prescription a dose for all six
  phases, each deload at about 60% of the volume with one more repetition in reserve; a phase left out gets
  `NOT_THIS_PHASE` (no sets), so one place of a session can name a different exercise version per phase. The
  interface leaves out a prescription whose dose has no sets.
- `training-guidance`: `TRAINING_GUIDANCE`, the short texts the application shows (how to use the plan, the pain
  rule, when to see a physiotherapist, progression, deloads, warm-up, breathing, running, pulling without a bar, rest,
  sleep, not medical advice).
- `training-source`: `TRAINING_SOURCES`, the studies and guidelines cited (identifier, title, authors, publication,
  year, DOI and its address, and what the plan takes from it), every DOI checked against Crossref.
- Drawing helpers: `pose-reach` (`poseReach`: give the hands and ankles as points, get the angles, so they stay
  planted between poses), `limb-reach` (`limbReach`, the two-segment solver behind it), `pose-ground` (`poseGround`:
  rest a pose's lowest point on the floor or a surface) and `figure-bound` (`figureBound`: the box around a posed
  figure).

### How to change it

- **An exercise:** edit its folder. Keep at least four steps, three mistakes, one to three easier and harder versions
  (another exercise's identifier, or a text), and both languages. Write poses with `poseReach`/`poseGround`; the
  tests check every pose rests on the floor (y 90) or its prop and stays inside the 100 × 100 frame.
- **A new exercise:** a new folder `exercise/<identifier>`, added to its group's list and to `EXPECTED` in
  `exercise-list/unit-test.ts`.
- **The program:** edit a session in `training-session/`. The tests check that every exercise exists, every phase has
  a sensible dose, deloads land near 60%, the sessions fit 04:30–19:00 outside work (14:00–18:00) with mornings under
  75 minutes, weekly running never rises more than 10% (`runningRamp` and `rampCheck` from the training library),
  and every week reaches the WHO 2020 guidelines (150+ aerobic minutes, strength on 2+ days).
- **A source:** add it to `TRAINING_SOURCES` with a verified DOI, then cite its identifier.

```ts
import { EXERCISES } from "@sharadox/micael-pires-web-library/exercise-list";
import { TRAINING_PROGRAM } from "@sharadox/micael-pires-web-library/training-program";
import { doseFor } from "@sharadox/training-web-library/dose-for";

const monday = TRAINING_PROGRAM.week[0];
const foundation = TRAINING_PROGRAM.phases[0];
for (const item of monday.sessions[0].blocks[1].items) {
  const dose = doseFor(item, foundation);
  if (dose.sets > 0) console.log(item.exercise, dose.sets, dose.amount);
}
```

## Nutrition content

The owner's vegan nutrition plan for application.micaelpires.com, typed with
[`@sharadox/nutrition-web-library`](https://github.com/Sharadox/nutrition-web-library) and written in English and
European Portuguese (`Translated<"en" | "pt">`). It is built on the foods the owner already buys, adds what a complete
vegan day needs, never uses onion or garlic, and offers an Easy or a Special choice at every meal.

### Install

```sh
pnpm add @sharadox/micael-pires-web-library @sharadox/nutrition-web-library
```

### What is in it

| Import (`@sharadox/micael-pires-web-library/…`) | Export                      | What it is                                                                                                                                 |
| ----------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `food/<identifier>`                             | `<IDENTIFIER>_FOOD`         | One food (`Food`): texts, category, nutrients per 100 g from USDA FoodData Central (its id in `source`), portion, why, storage, drawing.   |
| `food-list`                                     | `FOOD_LIST`                 | All 41 foods: the 20 the owner buys (`usual: true`), then the 21 the plan adds (`usual: false`, `why` says what each brings).              |
| `food-drawing/<identifier>`                     | `<Identifier>Drawing`       | The food's original monochrome drawing (props `title`, `className`; `role="img"`).                                                         |
| `food-drawing-list`                             | `foodDrawing(identifier)`   | The drawing component a food's `picture.source` names, or `undefined`.                                                                     |
| `food-drawing-frame`                            | `FoodDrawingFrame`          | The 100 × 100 `svg` every drawing draws in: round strokes in `currentColor`, named by its `<title>`.                                       |
| `food-drawing-soft`                             | `FOOD_DRAWING_SOFT`         | The style of a drawing's far side: `--middleground` when set (with `--middleground-opacity: 1`), else the foreground at 45%.               |
| `recipe/<identifier>`                           | `<IDENTIFIER>_RECIPE`       | One recipe (`Recipe`): Easy or Special, meal slots, servings, minutes, ingredients in grams and kitchen words, steps, why, tips, keeps.    |
| `recipe-list`                                   | `RECIPE_LIST`               | All 22 recipes.                                                                                                                            |
| `recipe-drawing/<identifier>`                   | `<Identifier>Drawing`       | The recipe's drawing: its dish with the food in it.                                                                                        |
| `recipe-drawing-list`                           | `recipeDrawing(identifier)` | The drawing component a recipe's `picture.source` names, or `undefined`.                                                                   |
| `recipe-drawing-vessel`                         | `RecipeDrawingVessel`       | A dish outline (`bowl`, `plate`, `jar`, `glass`, `box`, `tray`, `pot`) for recipe drawings.                                                |
| `meal-plan`                                     | `MEAL_PLAN`                 | The day (`MealPlan`): six meals fitted to waking at 04:00, training at 05:00, work 14:00–18:00 and sleep at 20:00, and five daily habits.  |
| `nutrition-guidance`                            | `NUTRITION_GUIDANCE`        | The short texts the application shows: Easy and Special, the Sunday batch, iron and vitamin C, tea and coffee, beans, flax, honest limits. |

### Example

```tsx
import { servingNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
import { recipeDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing-list";

const lunch = MEAL_PLAN.slots.find((slot) => slot.identifier === "lunch")!;
const recipe = RECIPE_LIST.find((item) => item.identifier === lunch.easy[0])!; // The Usual Bowl
const Drawing = recipeDrawing(recipe.identifier)!;
const nutrients = servingNutrients(recipe, FOOD_LIST); // about 820 kcal and 49 g of protein

export const Card = () => (
  <article>
    <Drawing title={recipe.title.en} className="picture" />
    <h2>{recipe.title.en}</h2>
    <p>{Math.round(nutrients.proteinGrams ?? 0)} g of protein</p>
  </article>
);
```

### The default day

The first Easy recipe of every meal makes the default day. It is tested against generic profiles bracketing a lean,
active young man (22–35 years, 175–190 cm, 62–78 kg, activity 1.4, 450 training kilocalories a day, gaining slowly;
`nutritionTargets` gives them 2950–3220 kcal): about 3040 kcal, 140 g of protein, 85 g of fiber, 8.5 g of plant
omega-3, 6.4 g of lysine, 39 mg of iron, 23.5 mg of zinc, 2040 mg of calcium and 150 µg of iodine, all from food, which
meets every profile's energy (±10%), protein and those minerals (`source/meal-plan/day-unit-test.ts`). Every all-Easy
and all-Special day stays within 15% of the middle profile's energy. Food alone leaves vitamin D (5.5 µg of 15), EPA and DHA
short, and B12 is never counted (the owner's prescription covers it). The iodine comes from 5 g of iodized salt (counted
at 30 mg/kg, the middle of the WHO's range), which puts the day's sodium near 3 g, above the WHO's 2 g: the guidance
says so plainly.

### Drawings

Every food and recipe has an original drawing: monochrome, round caps and joins, no text, no gradients, `currentColor`
for the near side and `FOOD_DRAWING_SOFT` for the far side, so they follow the page's color style. Set
`--middleground` (and `--middleground-opacity: 1`) to give the far side its own color.

## Application interface

The pages and pieces of application.micaelpires.com, the owner's private training, nutrition and finance application (Finance has its own section below). The
plan (exercises, program, recipes, foods, guidance, sources) is the same for everyone and renders on the server; the
owner's records are **end-to-end encrypted on the device** and stream in on the client once opened.

### Privacy

- One account key and its keypairs (`@sharadox/end-to-end-encryption-web-library`), wrapped by a 24-word recovery
  phrase; one folder key; every record an encrypted item: each day (`{ version: 1, date, training, nutrition, body? }`),
  the profile, and each recipe photo. Only ciphertext reaches storage (IndexedDB, database `micael-pires-health`).
- "Keep This Device Unlocked" keeps a device key in the browser, so the phrase isn't asked again there.
- Set-up can't be skipped: the warning that nobody (Sharadox included) can recover lost words, the words as a text
  file, "I Understand That Sharadox Can't Recover My Data", and three words typed back.
- Export (`micael-pires-health/v1`, still encrypted) and Import (the file and its phrase; a changed file is refused).
  The Data area shows the last export and reminds weekly, and warns that clearing the browser's data without an export
  loses the records.
- No key or plaintext is ever written anywhere but memory and the encrypted store; nothing about the owner is sent
  over the network; no analytics.

### A site using it

The layout wraps the pages in `InterfaceFrame` (the interface's style and notifications) and `HealthDataProvider`
(the records); each page is `Frame` (the bar, the footer, the language switch) around an area page:

```tsx
// src/app/[locale]/layout.tsx (inside <body>)
<InterfaceFrame locale={locale}>
  <HealthDataProvider locale={locale}>{children}</HealthDataProvider>
</InterfaceFrame>

// src/app/[locale]/training/page.tsx
<Frame locale={locale} path="/training">
  <TrainingPage locale={locale} plan={HEALTH_PLAN} />
</Frame>
```

### Areas (`@sharadox/micael-pires-web-library/…`)

| Import           | Export          | Address                               | What it shows                                                                                                                                                  |
| ---------------- | --------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `today-page`     | `TodayPage`     | `/<locale>`                           | The date, week and phase; the day's sessions set by set (pain and effort, stop guidance at pain 4), the run entry, meals (Easy or Special), habits, nutrients. |
| `training-page`  | `TrainingPage`  | `/<locale>/training`                  | The week, the phases (and where the owner is), the exercise library by category, guidance, sources.                                                            |
| `exercise-page`  | `ExercisePage`  | `/<locale>/training/<exercise>`       | The moving drawing and key positions, steps, mistakes, breathing and knees, easier and harder versions, details, the week's doses per phase, progression.      |
| `nutrition-page` | `NutritionPage` | `/<locale>/nutrition`                 | The daily targets (honest about what food alone rarely reaches), the meal plan, recipes, foods, a seven-day shopping list, guidance, sources.                  |
| `recipe-page`    | `RecipePage`    | `/<locale>/nutrition/recipe/<recipe>` | Ingredients, steps, why, tips, one serving's nutrition, and the owner's own photo (encrypted).                                                                 |
| `food-page`      | `FoodPage`      | `/<locale>/nutrition/food/<food>`     | The food, how it is weighed and kept, why, nutrition per 100 g and per portion, the recipes it goes into.                                                      |
| `progress-page`  | `ProgressPage`  | `/<locale>/progress`                  | Streaks, sessions per week, running and pace, the 10% ramp, nutrients over 7 and 30 days, body (with Add), progressions, pain flags.                           |
| `finance-page`   | `FinancePage`   | `/<locale>/finance`                   | The owner's investments: overview, holdings, history, taxes, open questions (see Finance below).                                                               |
| `data-page`      | `DataPage`      | `/<locale>/data`                      | The profile (Edit, Save, Cancel), encryption (export, import, new phrase, device, lock), What We Store, About This Plan, every source.                         |

Every area page takes `locale` (`"en" | "pt"`) and `plan` (`HEALTH_PLAN` from `health-plan-content`); the nutrition,
recipe and food pages also take `drawings` (`HEALTH_DRAWINGS`), and the exercise, recipe and food pages `identifier`
(they throw on an unknown one: the route sends it to its not-found page first).

### Records

| Import                 | Export                                                                                                                      | What it is                                                                                                                                    |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `health-data`          | `HealthDataProvider`, `useHealthData`                                                                                       | The records for the pages: status, days, profile, changes shown at once (and undone with a notification if not kept), export, import, photos. |
| `health-vault`         | `setUpVault`, `unlockVault`, `unlockVaultOnDevice`, `importVault`, `readVaultSummary`, `checkHealthExport`                  | The encryption: keys, items, device unlock, export and import.                                                                                |
| `health-vault-browser` | `browserVaultApi`                                                                                                           | The vault over IndexedDB and WebCrypto, as the provider uses it.                                                                              |
| `health-store`         | `createIndexedDatabaseHealthStore`, `createMemoryHealthStore`                                                               | Where the ciphertext is kept (`HealthStore`).                                                                                                 |
| `vault-error`          | `VaultLockedError`, `VaultReadError`, `VaultImportError`                                                                    | What the vault throws.                                                                                                                        |
| `health-day`           | `emptyHealthDay`                                                                                                            | A day with nothing recorded (`HealthDay`, `HealthProfile`, `HealthPhoto`, `BodyRecord` in its `type`).                                        |
| `health-day-change`    | `setSetDone`, `setSetAmount`, `setSessionDone`, `setSessionRating`, `addRun`, `removeRun`, `setMeal`, `setHabit`, `setBody` | Pure changes to a day.                                                                                                                        |
| `vault-dialog`         | `SetUpDialog`, `UnlockDialog`                                                                                               | Setting up (or replacing, `replacing`) the recovery phrase, and unlocking.                                                                    |
| `records-gate`         | `RecordsGate`                                                                                                               | Shows its children once the records are open, else a loader, the locked card, the set-up card or why it can't.                                |

### Pieces

`area-shell` (`AreaShell`: the area menu, the page's heading and sentence, the sticky side menu that glides to its
sections), `frame` (`Frame`; `storage` lists the site's own browser storage, its session cookies, in the cookie panel through PageFrame), `interface-frame` (`InterfaceFrame`), `logo` (`Logo`, the owner's plain logo),
`session-checklist`, `run-entry`, `meal-checklist`, `habit-checklist`, `coverage-list`, `nutrition-targets`
(`NutritionTargets`, `rangeText`), `shopping-card`, `exercise-card`, `exercise-progression`, `program-position`,
`recipe-card`, `food-card`, `recipe-photo`, `plan-drawing` (`PlanPicture`), `nutrient-table`, `guidance-list`,
`source-list`, `bar-chart`, `line-chart` (charts in the text's color with their numbers written and in a table;
`BarChart` sizes each slot to its longest label, and `orientation="horizontal"` puts each bar on its own row, label,
bar, value, for named categories like Finance's By Kind and By Place),
`body-entry`, `profile-form` (`ProfileFields`, `readProfileForm`), `profile-panel`, `encryption-panel`, `import-card`.

Helpers: `health-plan-content` (`HEALTH_PLAN`, `HEALTH_DRAWINGS`), `health-plan` (its types), `health-area`
(`HEALTH_AREAS`, `healthArea`), `health-words` (`HEALTH_WORDS` and the name words, English and European Portuguese),
`word-fill` (`fillWords`), `local-date` (`localDate`), `date-text` (`dateText`), `dose-text` (`amountText`,
`doseText`), `pace-text` (`durationText`, `paceText`), `exercise-place` (`exercisePlaces`), `image-type`
(`imageType`, from the bytes), `file-download` (`downloadFile`), `micael-pires-site` (`MICAEL_PIRES_SITE`).

Every titled card and section has a description under its title (`heading-description/unit-test.ts` runs the
interface's `checkHeadingDescriptions`). Drawings are monochrome `currentColor`.

## The Application in the account system

`application-declaration`: `MICAEL_PIRES_APPLICATION` (account-web-library's `SubApplicationSetUp`), the Micael
Pires Application (application.micaelpires.com) as a closed sub-Application of the Sharadox Account's
(`ACCOUNT_APPLICATION.identifier`, `sharadox-web-application`), modeled on Sharadox Calendar:

- identifier `micael-pires-application-web-application`, Role prefix `micael-pires-application` (Index Role
  `micael-pires-application-index`; the Ban Role `micael-pires-application-ban` and the entry Role
  `micael-pires-application-entry` come by themselves);
- Actions `finance` and `health` in every way, `account-key` (create, read) and encrypted-folder-web-library's
  `FOLDER_ACTIONS` in every way, all permitted by the Index Role, none asking for a recent Authentication;
- languages `["pt"]` besides English, `closed: true` (only the owner and the accounts holding the entry Role get in),
  ban exceptions for every `read` (a banned account still reads and exports its data);
- return addresses: `https://application.micaelpires.com/api/sign-in/complete`,
  `https://development.application.micaelpires.com/api/sign-in/complete` and the branch pattern
  `https://*.development.application.micaelpires.com/api/sign-in/complete` (honored only off production).

The account site's seed and the application's deploy step both pass it to `setUpSubApplication`, so the two match:

```ts
import { MICAEL_PIRES_APPLICATION } from "@sharadox/micael-pires-web-library/application-declaration";

await setUpSubApplication(server, MICAEL_PIRES_APPLICATION);
```

## Finance

The Finance area of application.micaelpires.com: the owner's investments dashboard, beside Health (the sixth area,
`/<locale>/finance`, between Progress and Data). Only the owner may open it. The figures are one FinanceSummary JSON
(`finance-summary/type`: decimals as strings, euros, no addresses), **end-to-end encrypted** as the one item of the
owner's "Finance" folder (`@sharadox/end-to-end-encryption-web-library`): the import writes it as an
artificial-intelligence Access, the folder's key wrapped to the owner's account too, and the browser decrypts it with
the unlocked account's keys. The server stores ciphertext only.

### The page

```tsx
"use client";
// src/app/[locale]/finance/finance-view.tsx in the site
import { FinancePage } from "@sharadox/micael-pires-web-library/finance-page";
import { folderFinanceSource } from "@sharadox/micael-pires-web-library/finance-folder-source";
import { sampleFinanceSource } from "@sharadox/micael-pires-web-library/finance-sample-source";

const source = development ? sampleFinanceSource : folderFinanceSource({ address: window.location.origin, identity });
<Frame locale={locale} path="/finance">
  <FinancePage locale={locale} source={source} unlock={<UnlockButton />} />
</Frame>;
```

`FinancePage` props: `locale` (`"en" | "pt"`), `source` (a `FinanceSource`), `unlock` (the site's unlock action,
shown when the source is locked), `prices` (a `FinancePriceSource`, `browserFinancePrices` by default). Keep `source`
the same object between renders (`useMemo`): a new one reads again.

Its sections, each with the sentence under its title: **Overview** (invested net, value now, all-time result = value
now + withdrawn − deposited, the realized part; the value by kind and by place as charts with their numbers in a
table; where the prices come from), **Holdings** (a sortable table: asset, place and its kind, network, quantity,
cost, value, result, share), **History** (a table of every transaction, twenty to a page, filtered by year, kind,
place and asset, sorted across every page), **Taxes** (Portugal year by year, category G: crypto held under 365 days
taxable at 28% or by aggregation, Annex G; 365 days or more exempt but declared, Annex G1; shares and dividends; an
estimate at 28%; anything not declared yet with a calm "Not Declared Yet" badge and a plain note to talk to an
accountant; not tax advice), **Open Questions** (one card each). Every card shows at once and its values stream in;
the owner's figures carry the End-to-End Encrypted badge, the sample's a Sample Data badge; locked ("Your Data Is
Locked" with the unlock action), empty ("Nothing Imported Yet", with what the import does) and unreadable each say so.

### Prices

`finance-price`: `createFinancePriceSource({ fetch?, now? })` and the browser's one `browserFinancePrices`, over
CoinGecko's free public simple-price endpoint (no key, no cookies, no referrer). Every request asks for
`PRICE_PADDING_IDS` (about fifty of the largest coins) together with the holdings' ids, sorted, so it never singles out
what the owner holds; at most one request a minute (`PRICE_WAIT_MILLISECONDS`); prices in memory only. A failed request
gives `status: "unavailable"` with the last known prices and their time (`at`), shown as "Prices Unavailable". Stocks
and ETFs show their last known price and its day from the summary. `finance-price-watch`'s `useFinancePrices(source,
ids)` reads at once and every minute.

### Sources

| Import                  | Export                                                       | What it is                                                                                                                                                                     |
| ----------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `finance-source/type`   | `FinanceSource`, `FinanceLoad`                               | `load(): Promise<{ state: "locked" } \| { state: "empty" } \| { state: "ready"; summary }>` (it throws when the figures can't be read), and `sample?: boolean`.                |
| `finance-sample-source` | `sampleFinanceSource`                                        | Made-up figures (`finance-sample-summary`'s `SAMPLE_FINANCE_SUMMARY`), marked `sample`: for development only.                                                                  |
| `finance-folder-source` | `folderFinanceSource({ address, identity, token?, fetch? })` | The Finance folder's one item through the folder client (`identity` null: locked), checked by `checkFinanceSummary`; an item failing its signature or encryption check throws. |
| `finance-folder`        | `FINANCE_FOLDER_METADATA`, `isFinanceFolder`                 | The folder's metadata, `{ name: "Finance" }`.                                                                                                                                  |

### Checks

- `finance-summary-check`: `checkFinanceSummary(value)` checks version 2 and every field (decimals, dates, kinds,
  identifiers; each tax year's status is the one its declaration lines give, and every line's `blockedBy` names an
  open question; declaration lines, source documents and open questions have exactly the fields their kind's shape
  gives, `DECLARATION_LINE_SHAPES` (`finance-declaration-shape`), `SOURCE_DOCUMENT_SHAPES`
  (`finance-source-document-shape`) and `OPEN_QUESTION_SHAPES` (`finance-open-question-shape`), so an unknown source
  kind, a missing place or a leftover sentence such as `description` is refused) and refuses anything that looks like
  a credential, throwing a `FinanceSummaryError` (`finance-summary-error`) whose message names only the JSON path and
  the reason (`$.openQuestions[0].asset: looks like an address, a key, an account number or a transaction id`).
- `sensitive-string-check`: `findSensitiveString(value)`: the path of the first string that looks like a wallet
  address (Bitcoin, bech32, Ethereum, Solana, Tron…), an extended key (xpub, zpub, xprv…), an IBAN or account number,
  or an exchange's transaction id, alone or inside a sentence; a key that looks like one is named by its parent
  (`$.wallets (a key)`). Decimal fields (`quantity`, `…Eur`) must hold a plain decimal; a long hexadecimal hash is
  allowed only as a record's own `id` (the export's hashed record ids).

### Logic

`finance-decimal` (`addDecimals`, `subtractDecimals`, `compareDecimals`, `centsOf`, `productCents`: exact, on
`@sharadox/money-web-library`'s decimals, never floats), `finance-valuation` (`valueHoldings`, `financeTotals`,
`splitByKind`, `splitByPlace`, in whole cents), `finance-tax-year` (`taxYearViews`: status, filing window, `late`, `inProgress`, nets and
the 28% estimate), `finance-question-anchor` (`openQuestionAnchor`), `finance-transaction-filter`
(`filterTransactions`, `sortTransactions`, `transactionChoices`), `finance-open-question` (`listOpenQuestions`),
`finance-text` (`euroText`, `priceText`, `quantityText`, `shareText`, `timeText`, `placeName`),
`finance-declaration-text` (`declarationLineText`), `finance-source-document-text` (`sourceDocumentText`),
`finance-open-question-text` (`openQuestionText`: title and detail), `finance-words`
(`FINANCE_WORDS` and the name words, English and European Portuguese). Pieces: `finance-overview`,
`finance-holding-table`, `finance-history`, `finance-tax-list`, `finance-declaration-table`, `finance-question-list`,
`finance-state-card`.

### Taxes: the declaration helper

Each tax year (`FinanceTaxYear`) carries its `status` (`ready`, `blocked`, `nothing-to-declare`) and its
`declaration`: one `FinanceDeclarationLine` per thing to declare on the IRS Modelo 3, with its `annex` (`G1`, `J`…),
`table` (quadro: `7`, `9.4A`, `9.2A`, `9.2B`, `8A`, `11`), `field` (code: `G01`, `G20`, `G30`, `E11`), the Table X
country codes (`sourceCountry`, `counterpartCountry`), each left out where it is still to confirm, the `figures` to
type in (realization, acquisition, expenses, net income, gross income, tax paid abroad), how many rows (`entries`),
the `sourceDocuments`, the open questions it waits on (`blockedBy`), and `confirm: true` (an accountant confirms
every line). The export sends data only, never a sentence: a line says what it is through its `kind`, its `place` (the
platform sold on, paid through, or the account; every kind but income paid in crypto and crypto sent somewhere
unknown) and, where a kind covers several things, its `subject` (`shares`, `funds`, `futures`,
`contracts-for-difference`, `contract-for-difference-payments`, `interest`, `staking`); a source document is
`{ kind, place?, year }` (`ledger`, `ledger-export`, `transaction-history`, `account-statement` with their platform;
`blockchain-history`, `manual-entries`, `tax-report` without); an open question is `{ identifier, kind, place?,
channel?, date?, asset?, quantity?, amountEur? }` (`unknown-origin`, `unknown-destination`, `price-unknown`,
`open-position-value`; channel `pay` or `merchant-pay`). The library writes every sentence and name from that data in
English and European Portuguese (`declarationLineText`, `sourceDocumentText`, `openQuestionText`). Every year a foreign
account (an exchange or a broker abroad) was open has that account's `foreign-account` line (Annex J, table 11), from
the first year with activity to the export's year. `FinanceDeclarationTable` lists a year's lines with a copy button per figure, giving
it as the Portal das Finanças takes it (`185,20`), and links each blocker to its Open Questions card
(`#open-question-<identifier>`). A past year whose filing window (1 April to 30 June of the next year) has closed gets
a calm note: it can still be declared, late, with an accountant.

### The import

`micael-pires-finance-import` (the package's `bin`; `finance-import`'s `runFinanceImport` in code) reads a
FinanceSummary JSON from STDIN (what micael-pires-investment's `finance-export` writes), checks it with
`checkFinanceSummary` (an address makes it exit 1 naming only the JSON path), and writes it as the Finance folder's
one item: the first run makes the folder (its key wrapped to the owner's account by the folder client, as for every
folder an Access makes), later runs replace the item. It prints only counts
(`{"folder":"created","holdings":8,"platforms":6,"transactions":35,"taxYears":6,"openQuestions":3}`). Its three
settings come from the environment only, through `sharadox with-credentials`, never arguments or files:
`MICAEL_PIRES_APPLICATION_ADDRESS`, `MICAEL_PIRES_FINANCE_IMPORT_TOKEN` (the artificial-intelligence Access token) and
`END_TO_END_ENCRYPTION_PRIVATE_KEY` (the agent's keys, handed to end-to-end-encryption-web-library's `readAgentKeys` from the environment, so no key file is ever read).

```sh
finance-export | sharadox with-credentials micael-pires-finance-import
```
