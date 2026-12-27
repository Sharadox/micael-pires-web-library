import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { ExercisePage } from "@sharadox/micael-pires-web-library/exercise-page";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("every field of an exercise, its place in the week and its variations linking each other", async () => {
  await renderWithRecords(<ExercisePage locale="en" plan={PLAN} identifier="push-up" />, { profile: PROFILE });
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Push Up");
  expect(screen.getAllByRole("link", { name: "Training" }).map((link) => link.getAttribute("href"))).toContain(
    "/en/training#exercises",
  );
  expect(screen.getByRole("img", { name: "Push Up" })).toBeTruthy();
  expect(screen.getByRole("img", { name: "Push Up: Key Positions" })).toBeTruthy();
  expect(screen.getByText("Second step.")).toBeTruthy();
  expect(screen.getByText("A mistake, and its fix.")).toBeTruthy();
  expect(screen.getByText("Keep the knees soft.")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Wall Push Up" }).getAttribute("href")).toBe("/en/training/wall-push-up");
  expect(screen.getByText("Hands on a table.")).toBeTruthy();
  expect(screen.getByText("missing-one")).toBeTruthy();
  expect(screen.getByText("Strength, Endurance")).toBeTruthy();
  const place = screen.getByRole("heading", { name: "Monday · Push A" }).closest("[data-card]") as HTMLElement;
  expect(within(place).getByText("2 × 8–12 reps · 90 s rest · 2 in reserve")).toBeTruthy();
  expect(within(place).getByText("1 × 8 reps · 90 s rest")).toBeTruthy();
  expect(screen.getByText("No sets recorded yet.")).toBeTruthy();
  expect(screen.getByRole("link", { name: "A Study" })).toBeTruthy();
});

test("an exercise outside the week, without secondary muscles or sources; an unknown one throws", async () => {
  const plan = {
    ...PLAN,
    exercises: PLAN.exercises.map((exercise) =>
      exercise.identifier === "wall-push-up"
        ? { ...exercise, muscles: { primary: exercise.muscles.primary, secondary: [] } }
        : exercise,
    ),
  };
  await renderWithRecords(<ExercisePage locale="pt" plan={plan} identifier="wall-push-up" />, { locale: "pt" });
  expect(screen.getByText("Não está no plano semanal: uma variação para onde mudar.")).toBeTruthy();
  expect(screen.queryByText("Também Trabalha")).toBeNull();
  expect(screen.getByText("Repetições · Cada lado")).toBeTruthy();
  expect(() => ExercisePage({ locale: "en", plan: PLAN, identifier: "nope" })).toThrow('Unknown exercise "nope".');
});

test("the moving figure holds still when the visitor asks for less motion", async () => {
  installBrowserEnvironment({ reducedMotion: true });
  await renderWithRecords(<ExercisePage locale="en" plan={PLAN} identifier="push-up" />, { profile: PROFILE });
  expect(screen.getByRole("img", { name: "Push Up" }).querySelector("animate")).toBeNull();
});
