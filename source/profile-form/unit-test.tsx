import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { ProfileFields, readProfileForm } from "@sharadox/micael-pires-web-library/profile-form";
import { PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
};
const FILLED = {
  birthDate: "1990-03-10",
  sex: "male",
  heightCentimeters: "178",
  weightKilograms: "72,5",
  activityFactor: "1.3",
  trainingKilocalories: "300",
  goal: "maintain",
  programStartDate: "2026-12-28",
};

test("a filled-in form gives the profile", () => {
  expect(readProfileForm(form(FILLED), "en")).toEqual({
    profile: { ...PROFILE, nutrition: { ...PROFILE.nutrition, weightKilograms: 72.5 } },
  });
});

test("the first wrong field and why", () => {
  const without = (field: string, value = "") => readProfileForm(form({ ...FILLED, [field]: value }), "en");
  expect(without("birthDate")).toEqual({ field: "birthDate", error: "Required." });
  expect(without("birthDate", "1990-02-30")).toEqual({ field: "birthDate", error: "Use yyyy-mm-dd." });
  expect(without("birthDate", "10/03/1990")).toEqual({ field: "birthDate", error: "Use yyyy-mm-dd." });
  expect(without("birthDate", "1990-13-45")).toEqual({ field: "birthDate", error: "Use yyyy-mm-dd." });
  expect(without("sex", "other")).toEqual({ field: "sex", error: "Required." });
  expect(without("heightCentimeters")).toEqual({ field: "heightCentimeters", error: "Required." });
  expect(without("heightCentimeters", "20")).toEqual({ field: "heightCentimeters", error: "Between 100 and 250." });
  expect(without("weightKilograms", "lots")).toEqual({ field: "weightKilograms", error: "Between 30 and 300." });
  expect(without("activityFactor", "9")).toMatchObject({ field: "activityFactor" });
  expect(without("trainingKilocalories", "-1")).toMatchObject({ field: "trainingKilocalories" });
  expect(without("goal", "bulk")).toEqual({ field: "goal", error: "Required." });
  expect(without("programStartDate")).toEqual({ field: "programStartDate", error: "Required." });
  expect(readProfileForm(new FormData(), "pt")).toEqual({ field: "birthDate", error: "Obrigatório." });
});

test("every field named, with its hint, and the errors where they are", () => {
  const { container, rerender } = render(
    <ProfileFields
      locale="en"
      today="2026-12-28"
      values={PROFILE}
      errorOn={(field) => (field === "sex" ? "Required." : null)}
    />,
  );
  const names = [...container.querySelectorAll("input[name]")].map((input) => input.getAttribute("name"));
  expect(names).toEqual(
    expect.arrayContaining([
      "birthDate",
      "sex",
      "heightCentimeters",
      "weightKilograms",
      "activityFactor",
      "trainingKilocalories",
      "goal",
      "programStartDate",
    ]),
  );
  expect(screen.getByRole("alert").textContent).toBe("Required.");
  expect(screen.getByText("In centimeters, without shoes.")).toBeTruthy();
  rerender(<ProfileFields locale="pt" today="2026-12-28" errorOn={() => null} />);
  expect(screen.queryByRole("alert")).toBeNull();
  expect((container.querySelector("input[name=goal]") as HTMLInputElement).value).toBe("maintain");
});
