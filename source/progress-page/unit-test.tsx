import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import {
  addRun,
  setBody,
  setHabit,
  setMeal,
  setSessionRating,
  setSetAmount,
  setSetDone,
} from "@sharadox/micael-pires-web-library/health-day-change";
import { ProgressPage } from "@sharadox/micael-pires-web-library/progress-page";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const progress = () => <ProgressPage locale="en" plan={PLAN} />;

function monday() {
  let day = emptyHealthDay("2026-12-28");
  for (const [exercise, sets] of [
    ["arm-circle", 1],
    ["push-up", 2],
  ] as const)
    for (let index = 0; index < sets; index += 1) day = setSetDone(day, "push-a", exercise, index, true);
  day = setSetAmount(day, "push-a", "push-up", 0, 11);
  day = setSessionRating(day, "push-a", "pain", 5);
  day = setMeal(day, "breakfast", { recipe: "porridge", servings: 1, done: true });
  day = setMeal(day, "lunch", { recipe: "rice-and-beans", servings: 1, done: true });
  day = setHabit(day, "water", true);
  return setBody(day, { weightKilograms: 70.4, restingHeartRate: 57 });
}
const tuesday = () =>
  setBody(addRun(emptyHealthDay("2026-12-29"), { meters: 4000, seconds: 1500 }), { weightKilograms: 70.1 });

test("every summary of the records: streaks, sessions, running, nutrients, body, progressions, pain", async () => {
  await renderWithRecords(progress(), { profile: PROFILE, today: "2026-12-29", days: [monday(), tuesday()] });
  const card = (title: string) =>
    screen.getAllByRole("heading", { name: title })[0]!.closest("[data-card]") as HTMLElement;
  expect(within(card("Meals")).getByText("1 days")).toBeTruthy();
  expect(within(card("Water")).getByText("1 days")).toBeTruthy();
  expect(within(card("Sessions Done")).getByText(/%$/)).toBeTruthy();
  expect(within(screen.getByRole("table", { name: "Sessions per Week" })).getAllByRole("row").length).toBeGreaterThan(
    1,
  );
  expect(within(card("Average Pace")).getByText("6:15")).toBeTruthy();
  expect(screen.getByRole("table", { name: "Kilometers" }).textContent).toContain("4");
  expect(screen.getByText("Every week stays within 10% of the one before.")).toBeTruthy();
  expect(within(card("Last 7 Days")).getByText("2 days")).toBeTruthy();
  expect(screen.getByRole("table", { name: "Weight" }).textContent).toContain("70.1 kg");
  expect(within(card("Waist")).getByText("Nothing recorded yet.")).toBeTruthy();
  expect(
    within(screen.getByRole("list", { name: "Progressions" })).getByRole("link", { name: "Push Up" }),
  ).toBeTruthy();
  expect(within(screen.getByRole("list", { name: "Pain Flags" })).getByText("Pain 5 of 10")).toBeTruthy();
});

test("nothing recorded yet; a strong pain; a ramp rising too fast", async () => {
  const plan = {
    ...PLAN,
    program: {
      ...PLAN.program,
      phases: PLAN.program.phases.map((phase) => ({ ...phase, deload: false })),
      week: PLAN.program.week.map((day) => ({
        ...day,
        sessions: day.sessions.map((session) =>
          session.kind === "run"
            ? {
                ...session,
                blocks: session.blocks.map((block) => ({
                  ...block,
                  items: block.items.map((item) => ({
                    ...item,
                    dose: {
                      base: { sets: 1, amount: 20, rest: 0, runShare: 0.5 },
                      deload: { sets: 1, amount: 60, rest: 0, runShare: 0.5 },
                    },
                  })),
                })),
              }
            : session,
        ),
      })),
    },
  };
  const hurt = setSessionRating(emptyHealthDay("2026-12-28"), "unknown-session", "pain", 7);
  await renderWithRecords(<ProgressPage locale="en" plan={plan} />, {
    profile: PROFILE,
    today: "2027-02-20",
    days: [hurt],
  });
  expect(screen.getByText(/^Week \d+ rises more than 10%\.$/)).toBeTruthy();
  expect(screen.getByText("unknown-session", { exact: false })).toBeTruthy();
  expect(screen.getByText("Pain 7 of 10")).toBeTruthy();
  expect(screen.getAllByText("Tick something in Today and it shows here.").length).toBe(3);
});

test("no records at all; no profile; too young; locked", async () => {
  await renderWithRecords(progress(), { profile: PROFILE, today: "2026-12-28" });
  expect(screen.getByText("No pain flags. Keep listening to your body.")).toBeTruthy();
  expect(screen.getAllByText("–").length).toBe(2);
  cleanup();
  await renderWithRecords(progress());
  expect(screen.getAllByText("Add your profile in Data to see this.").length).toBe(4);
  cleanup();
  await renderWithRecords(progress(), {
    profile: { ...PROFILE, nutrition: { ...PROFILE.nutrition, birthDate: "2015-01-01" } },
  });
  expect(screen.getByText("The targets are for adults (19 or older).")).toBeTruthy();
  cleanup();
  await renderWithRecords(progress(), { state: "locked" });
  expect(screen.getAllByRole("heading", { name: "Your Data Is Locked" }).length).toBe(7);
});
