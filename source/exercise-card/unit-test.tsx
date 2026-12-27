import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ExerciseCard } from "@sharadox/micael-pires-web-library/exercise-card";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

test("the drawing, title, description, qualities, muscles and a link to its page", () => {
  render(<ExerciseCard locale="pt" exercise={PLAN.exercises[0]!} />);
  expect(screen.getByRole("heading", { name: "Push Up (pt)" })).toBeTruthy();
  expect(screen.getByRole("img", { name: "Push Up (pt)" })).toBeTruthy();
  expect(screen.getByText("Força")).toBeTruthy();
  expect(screen.getByText("Músculos Principais: Peito")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Abrir: Push Up (pt)" }).getAttribute("href")).toBe("/pt/training/push-up");
});
