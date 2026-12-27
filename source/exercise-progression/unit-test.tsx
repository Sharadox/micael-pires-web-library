import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import { setSetAmount, setSetDone } from "@sharadox/micael-pires-web-library/health-day-change";
import { ExerciseProgression } from "@sharadox/micael-pires-web-library/exercise-progression";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const progression = () => <ExerciseProgression locale="en" program={PLAN.program} exercise={PLAN.exercises[0]!} />;
const trained = (date: string, amount: number) =>
  setSetAmount(setSetDone(emptyHealthDay(date), "push-a", "push-up", 0, true), "push-a", "push-up", 0, amount);

test("the best set of each day trained, newest first, new bests marked", async () => {
  await renderWithRecords(progression(), {
    profile: PROFILE,
    days: [trained("2026-12-28", 9), trained("2027-01-04", 12)],
  });
  const items = within(screen.getByRole("list", { name: "Your Progression" })).getAllByRole("listitem");
  expect(items.map((item) => item.textContent)).toEqual(["Jan 4, 202712 reps Best", "Dec 28, 20269 reps Best"]);
});

test("nothing yet, no profile yet, and locked", async () => {
  await renderWithRecords(progression(), { profile: PROFILE });
  expect(screen.getByText("No sets recorded yet.")).toBeTruthy();
  cleanup();
  await renderWithRecords(progression());
  expect(screen.getByText("No sets recorded yet.")).toBeTruthy();
  cleanup();
  await renderWithRecords(progression(), { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
});
